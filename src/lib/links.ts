// Turns data/links.ts into the buttons to show right now (build time).
import { links, type LinkItem } from '../data/links';
import { getPosts, postUrl } from './posts';

const todayIST = () =>
  new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export async function getActiveLinks(): Promise<LinkItem[]> {
  const today = todayIST();
  const posts = await getPosts();
  const latest = posts[0];

  return links
    .filter((l) => l.enabled)
    .filter((l) => !l.startDate || l.startDate <= today)
    .filter((l) => !l.endDate || l.endDate >= today)
    .map((l) => {
      if (l.url === 'auto:latest-post') {
        return latest
          ? { ...l, url: postUrl(latest), subtitle: latest.data.title }
          : { ...l, url: '' };
      }
      return l;
    })
    .filter((l) => l.url); // unfilled links stay hidden
}

/** Entries in links.ts that are switched on but still missing a URL (printed in build log). */
export const missingLinks = () => links.filter((l) => l.enabled && !l.url).map((l) => l.id);
