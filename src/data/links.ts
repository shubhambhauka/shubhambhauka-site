// Link-in-bio buttons for /links (/contact redirects there).
// One entry = one button. Reorder by moving entries. Hide with enabled: false.
// Schedule with startDate / endDate (YYYY-MM-DD, IST). The site rebuilds daily so
// scheduled links appear/disappear on their own.
// Special url values:
//   'auto:latest-post'  → newest article on /writing
//   ''                  → hidden until you fill it in (see socials.ts)
import type { IconName } from '../components/ui/icons';
import { socials, contact, whatsappUrl, emailUrl, community } from './socials';

export interface LinkItem {
  id: string;
  label: string;
  url: string;
  icon: IconName;
  subtitle?: string;
  featured?: boolean;
  enabled: boolean;
  group: 'featured' | 'content' | 'connect' | 'site';
  startDate?: string;
  endDate?: string;
}

const social = (id: string) => socials.find((s) => s.id === id)?.url ?? '';

export const links: LinkItem[] = [
  {
    id: 'latest-article',
    label: 'Read my latest article',
    url: 'auto:latest-post',
    icon: 'pen',
    subtitle: 'Fresh from the blog',
    featured: true,
    enabled: false, // Writing section is hidden for now (pages live in src/pages/_writing)
    group: 'featured',
  },
  {
    id: 'content',
    label: 'See my latest content',
    url: '/content/',
    icon: 'sparkles',
    subtitle: 'Updates from my WhatsApp channel, X & Instagram',
    featured: true,
    enabled: true,
    group: 'featured',
  },
  {
    id: 'whatsapp-channel',
    label: 'Join my WhatsApp channel',
    url: community.channelUrl,
    icon: 'whatsapp',
    subtitle: 'Updates, new posts & ideas, straight to WhatsApp',
    enabled: true,
    group: 'content',
  },
  {
    id: 'community',
    label: 'Join the community',
    url: '/community/',
    icon: 'users',
    subtitle: 'Thoughtful conversations on money, markets & ideas',
    enabled: false, // removed from the link page 2026-12-18 (user request)
    group: 'content',
  },
  {
    id: 'newsletter',
    label: 'Get the newsletter',
    url: community.newsletterUrl,
    icon: 'newspaper',
    subtitle: 'Occasional notes, straight to your inbox',
    enabled: true,
    group: 'content',
  },
  {
    id: 'youtube',
    label: 'Watch on YouTube',
    url: social('youtube'),
    icon: 'youtube',
    enabled: true,
    group: 'content',
  },
  {
    id: 'instagram',
    label: 'Follow on Instagram',
    url: social('instagram'),
    icon: 'instagram',
    enabled: true,
    group: 'connect',
  },
  {
    id: 'linkedin',
    label: 'Connect on LinkedIn',
    url: social('linkedin'),
    icon: 'linkedin',
    enabled: true,
    group: 'connect',
  },
  {
    id: 'x',
    label: 'Retweet my Tweets',
    url: social('x'),
    icon: 'x',
    enabled: true,
    group: 'connect',
  },
  {
    id: 'whatsapp',
    label: 'Message me on WhatsApp',
    url: whatsappUrl,
    icon: 'whatsapp',
    enabled: true,
    group: 'connect',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    url: social('telegram'),
    icon: 'send',
    enabled: true,
    group: 'connect',
  },
  {
    id: 'email',
    label: 'Email me',
    url: emailUrl,
    icon: 'mail',
    subtitle: contact.email,
    enabled: true,
    group: 'connect',
  },
  {
    id: 'website',
    label: 'Visit my website',
    url: '/',
    icon: 'globe',
    subtitle: 'About me, travel map & more',
    enabled: false, // replaced by the 'Explore my website' card under the name (LinkHub.astro), 2026-12-18
    group: 'site',
  },
];
