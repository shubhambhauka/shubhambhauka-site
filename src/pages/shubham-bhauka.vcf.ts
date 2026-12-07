// Generates the vCard downloaded by "Save my contact". Built from profile + socials data.
import type { APIRoute } from 'astro';
import { profile } from '../data/profile';
import { site } from '../data/site.config';
import { contact, activeSocials } from '../data/socials';

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');

export const GET: APIRoute = () => {
  const [first, ...lastParts] = profile.name.split(' ');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(lastParts.join(' '))};${esc(first)};;;`,
    `FN:${esc(profile.name)}`,
    `TITLE:${esc(profile.role)}`,
    profile.employer ? `ORG:${esc(profile.employer)}` : '',
    `ADR;TYPE=HOME:;;;${esc(profile.city.split(',')[0])};Karnataka;;India`,
    contact.email ? `EMAIL;TYPE=INTERNET:${contact.email}` : '',
    contact.whatsappNumber ? `TEL;TYPE=CELL:+${contact.whatsappNumber}` : '',
    `URL:${site.url}`,
    ...activeSocials().map((s) => `X-SOCIALPROFILE;TYPE=${s.id}:${s.url}`),
    `NOTE:${esc(profile.tagline)}`,
    'END:VCARD',
  ].filter(Boolean);

  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
