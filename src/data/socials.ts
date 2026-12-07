// My handles and contact details — the single source of truth.
// Fill a URL and it appears everywhere (link-in-bio, social row, footer, vCard).
// Leave it '' and it is hidden automatically.
import type { IconName } from '../components/ui/icons';

export interface Social {
  id: string;
  label: string;
  icon: IconName;
  url: string;
}

export const socials: Social[] = [
  { id: 'instagram', label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/shubhambhauka/' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@shubhambhauka' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', url: '' }, // [FILL] https://www.linkedin.com/in/<handle>
  { id: 'x', label: 'X', icon: 'x', url: 'https://x.com/shubhambhauka' },
  { id: 'telegram', label: 'Telegram', icon: 'send', url: '' }, // [FILL] https://t.me/<handle>
];

// Used to pull my latest YouTube videos onto /content automatically (public RSS feed, at build time).
// Automatic YouTube feed is OFF (user doesn't want the old 2022 videos shown). To turn on later: put 'UC2pQYKMPjCl00F0eGW10hQQ' back here.
export const youtubeChannelId = '';

export const contact = {
  email: 'bhauka3@gmail.com', // switch to the domain address once email forwarding is set up
  // [FILL] digits only, with country code, no + or spaces, e.g. 919876543210
  whatsappNumber: '',
  whatsappMessage: 'Hi Shubham, I found you through your website.',
};

// Community & newsletter destinations.
export const community = {
  // WhatsApp Channel for updates (one-way broadcast).
  channelUrl: 'https://whatsapp.com/channel/0029Vb8rNSA2975HCLDl6J1q',
  // Shown on /content and Home. Name + description are the channel's own text; follower count is fetched at build.
  channelName: 'UPDATES by CA Shubham Bhauka',
  channelAbout:
    'Be it financial, business, political, legal or any other kind of update, new or old, viral or rare: anything that interests me, and might interest you too.',
  channelTopics: ['Financial', 'Business', 'Political', 'Legal'],
  // [FILL] later: WhatsApp Community / Telegram group invite link for two-way discussion
  joinUrl: '',
  platform: 'WhatsApp',
  // [FILL] Substack / Beehiiv / Buttondown link
  newsletterUrl: '',
};

export const whatsappUrl = contact.whatsappNumber
  ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`
  : '';

export const emailUrl = contact.email ? `mailto:${contact.email}` : '';

/** Socials that have a URL filled in. */
export const activeSocials = (): Social[] => socials.filter((s) => s.url);
