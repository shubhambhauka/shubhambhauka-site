// Travel badges on /travel (user chose these on 2026-12-18; left out on purpose: Chota Char Dham, Shakti Peeths). Each badge counts how many of a fixed set of places/states I've visited.
// Matching is by place id (see data/travel.ts) or by state name. Badges with 0 progress are hidden.
import type { Place } from './travel';

export const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];
export const UTS = [
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
const REGIONS: Record<string, string[]> = {
  North: ['Delhi', 'Haryana', 'Punjab', 'Chandigarh', 'Himachal Pradesh', 'Uttarakhand', 'Uttar Pradesh', 'Jammu and Kashmir', 'Ladakh'],
  South: ['Karnataka', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Puducherry', 'Lakshadweep', 'Andaman and Nicobar Islands'],
  East: ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand'],
  West: ['Maharashtra', 'Gujarat', 'Goa', 'Rajasthan', 'Dadra and Nagar Haveli and Daman and Diu'],
  Central: ['Madhya Pradesh', 'Chhattisgarh'],
  Northeast: ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'],
};

// [label shown when missing, place ids that count]
type Target = [string, string[]];
const CAPITALS: Target[] = [
  ['Amaravati', ['amaravati']], ['Itanagar', ['itanagar']], ['Dispur', ['guwahati', 'dispur']], ['Patna', ['patna']],
  ['Raipur', ['raipur']], ['Panaji', ['panaji']], ['Gandhinagar', ['gandhinagar']], ['Chandigarh', ['chandigarh']],
  ['Shimla', ['shimla']], ['Ranchi', ['ranchi']], ['Bengaluru', ['bengaluru']], ['Thiruvananthapuram', ['thiruvananthapuram']],
  ['Bhopal', ['bhopal']], ['Mumbai', ['mumbai']], ['Imphal', ['imphal']], ['Shillong', ['shillong']], ['Aizawl', ['aizawl']],
  ['Kohima', ['kohima']], ['Bhubaneswar', ['bhubaneswar']], ['Jaipur', ['jaipur']], ['Gangtok', ['gangtok']],
  ['Chennai', ['chennai']], ['Hyderabad', ['hyderabad']], ['Agartala', ['agartala']], ['Lucknow', ['lucknow']],
  ['Dehradun', ['dehradun']], ['Kolkata', ['kolkata']],
]; // 27 cities: Chandigarh is the capital of both Punjab and Haryana
const METROS: Target[] = [['Delhi', ['delhi']], ['Mumbai', ['mumbai']], ['Kolkata', ['kolkata']], ['Chennai', ['chennai']], ['Bengaluru', ['bengaluru']], ['Hyderabad', ['hyderabad']]];
const CHAR_DHAM: Target[] = [['Badrinath', ['badrinath']], ['Dwarka', ['dwarka']], ['Puri', ['puri']], ['Rameswaram', ['rameswaram']]];
const SAPTA_PURI: Target[] = [['Ayodhya', ['ayodhya']], ['Mathura', ['mathura']], ['Haridwar', ['haridwar']], ['Varanasi', ['varanasi']], ['Kanchipuram', ['kanchipuram']], ['Ujjain', ['ujjain']], ['Dwarka', ['dwarka']]];

// items = what's done (shown when the badge is tapped): label plus optional detail, e.g. state → cities.
export interface BadgeItem { label: string; detail?: string }
export interface Badge { id: string; icon: string; title: string; done: number; total: number; missing: string[]; items: BadgeItem[] }

export function travelBadges(places: Place[]): Badge[] {
  const been = places.filter((p) => p.status !== 'planned');
  const ids = new Set(been.map((p) => p.id));
  const states = new Set(been.map((p) => p.state).filter(Boolean) as string[]);
  const byIds = (id: string, icon: string, title: string, t: Target[]): Badge => {
    const hit = t.filter(([, alts]) => alts.some((a) => ids.has(a)));
    return { id, icon, title, done: hit.length, total: t.length, missing: t.filter((x) => !hit.includes(x)).map(([n]) => n), items: hit.map(([n]) => ({ label: n })) };
  };
  const citiesIn = (st: string) => been.filter((p) => p.state === st).map((p) => p.name).join(', ');
  const byList = (id: string, icon: string, title: string, list: string[]): Badge => {
    const hit = list.filter((s) => states.has(s));
    return { id, icon, title, done: hit.length, total: list.length, missing: list.filter((s) => !states.has(s)), items: hit.map((s) => ({ label: s, detail: citiesIn(s) })) };
  };
  const regions = Object.entries(REGIONS);
  const regionHit = regions.filter(([, l]) => l.some((s) => states.has(s))).map(([r]) => r);
  const jl = been.filter((p) => p.jyotirlinga);
  const jlItems = jl.map((p) => ({ label: (p.note ?? '').split(' Jyotirling')[0] || p.name, detail: p.name }));

  return [
    { id: 'jyotirlinga', icon: '🕉️', title: 'Jyotirlingas', done: jl.length, total: 12, missing: [], items: jlItems },
    byList('states', '🗺️', 'States', STATES),
    byList('uts', '🏛️', 'Union Territories', UTS),
    byIds('capitals', '⭐', 'State capitals', CAPITALS),
    byIds('metros', '🏙️', 'Metro cities', METROS),
    { id: 'regions', icon: '🧭', title: 'Regions of India', done: regionHit.length, total: regions.length, missing: regions.map(([r]) => r).filter((r) => !regionHit.includes(r)),
      items: regionHit.map((r) => ({ label: r, detail: REGIONS[r].filter((st) => states.has(st)).join(', ') })) },
    byIds('char-dham', '🛕', 'Char Dham', CHAR_DHAM),
    byIds('sapta-puri', '🪔', 'Sapta Puri (7 holy cities)', SAPTA_PURI),
  ].filter((b) => b.done > 0);
}
