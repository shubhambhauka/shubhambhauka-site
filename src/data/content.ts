// Hand-picked posts for /content (Instagram, X, LinkedIn, WhatsApp channel, or a specific YouTube video).
// YouTube uploads appear on /content automatically; add them here only to pin a favourite.
// Newest first is not required: the page sorts by date.
//
// image (optional): put a picture in public/content/ and write '/content/<file>.jpg'.
// Without an image the card shows a clean text card in the platform's style.

export interface ContentItem {
  platform: 'instagram' | 'x' | 'youtube' | 'linkedin' | 'whatsapp';
  url: string;
  title: string; // one line: what the post is about
  date: string; // YYYY-MM-DD
  image?: string;
}

export const content: ContentItem[] = [
  // Example:
  // { platform: 'instagram', url: 'https://www.instagram.com/p/XXXXXXXX/', title: 'Old vs new tax regime in 60 seconds', date: '2026-12-01' },
];
