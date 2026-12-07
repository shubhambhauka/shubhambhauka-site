// Fetches my latest YouTube uploads from the channel's public RSS feed at build time.
// No API key needed. If the fetch fails (offline build), the page simply shows no videos.
import { youtubeChannelId } from '../data/socials';

export interface Video {
  id: string;
  title: string;
  date: string; // ISO
  url: string;
  thumb: string; // 320×180
}

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

let cache: Promise<Video[]> | null = null;

export function getLatestVideos(limit = 9): Promise<Video[]> {
  if (!youtubeChannelId) return Promise.resolve([]);
  cache ??= (async () => {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
        const id = e.match(/<yt:videoId>([^<]+)/)?.[1] ?? '';
        return {
          id,
          title: decode(e.match(/<title>([^<]*)/)?.[1] ?? ''),
          date: e.match(/<published>([^<]+)/)?.[1] ?? '',
          url: `https://www.youtube.com/watch?v=${id}`,
          thumb: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
        };
      }).filter((v) => v.id);
    } catch (err) {
      console.warn(`[youtube] Could not load videos: ${(err as Error).message}`);
      return [];
    }
  })();
  return cache.then((v) => v.slice(0, limit));
}
