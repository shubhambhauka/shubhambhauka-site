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
  { id: 'instagram', label: 'Instagram', icon: 'instagram', url: '' }, // [FILL] https://instagram.com/<handle>
  { id: 'youtube', label: 'YouTube', icon: 'youtube', url: '' }, // [FILL] https://youtube.com/@<handle>
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', url: '' }, // [FILL] https://www.linkedin.com/in/<handle>
  { id: 'x', label: 'X', icon: 'x', url: '' }, // [FILL] https://x.com/<handle>
  { id: 'telegram', label: 'Telegram', icon: 'send', url: '' }, // [FILL] https://t.me/<handle>
];

export const contact = {
  email: '', // [FILL] e.g. hello@shubhambhauka.com
  // [FILL] digits only, with country code, no + or spaces, e.g. 919876543210
  whatsappNumber: '',
  whatsappMessage: 'Hi Shubham, I found you through your website.',
};

// Community & newsletter destinations.
export const community = {
  // [FILL] WhatsApp Community / Telegram group invite link
  joinUrl: '',
  platform: 'WhatsApp / Telegram',
  // [FILL] Substack / Beehiiv / Buttondown link
  newsletterUrl: '',
};

export const whatsappUrl = contact.whatsappNumber
  ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`
  : '';

export const emailUrl = contact.email ? `mailto:${contact.email}` : '';

/** Socials that have a URL filled in. */
export const activeSocials = (): Social[] => socials.filter((s) => s.url);
