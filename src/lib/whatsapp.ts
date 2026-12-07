// Reads the public follower count of my WhatsApp channel at build time (from the channel's share page).
// Posts themselves are not public on the web, so only the count is fetched. Fails quietly → null.
import { community } from '../data/socials';

let cache: Promise<number | null> | null = null;

export function getChannelFollowers(): Promise<number | null> {
  if (!community.channelUrl) return Promise.resolve(null);
  cache ??= (async () => {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(community.channelUrl, {
        signal: ctrl.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-build)' },
      });
      clearTimeout(timer);
      const html = await res.text();
      const m = html.match(/([\d,.]+\s*[KkMm]?)\s+followers/);
      if (!m) return null;
      const raw = m[1].replace(/,/g, '').trim();
      const mult = /k$/i.test(raw) ? 1000 : /m$/i.test(raw) ? 1e6 : 1;
      return Math.round(parseFloat(raw) * mult);
    } catch (err) {
      console.warn(`[whatsapp] Could not read follower count: ${(err as Error).message}`);
      return null;
    }
  })();
  return cache;
}
