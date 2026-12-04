// My travel map. One entry = one pin on /travel.
// status: 'home' (lived), 'visited', or 'planned' (upcoming / dream trip).
// country must match the map's English name (e.g. 'India', 'Thailand', 'United States of America').
// lat/lon: right-click a place in Google Maps → the first numbers shown are lat, lon.

export interface Place {
  id: string; // unique, kebab-case
  name: string;
  country: string;
  lat: number;
  lon: number;
  status: 'home' | 'visited' | 'planned';
  when?: string; // free text, e.g. '2023' or 'Dec 2026'
  note?: string; // one line
}

export const places: Place[] = [
  { id: 'jamshedpur', name: 'Jamshedpur', country: 'India', lat: 22.8046, lon: 86.2029, status: 'home', note: 'Where I grew up' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', lat: 12.9716, lon: 77.5946, status: 'home', note: 'Home today' },
  // Add more here, e.g.:
  // { id: 'goa', name: 'Goa', country: 'India', lat: 15.2993, lon: 74.124, status: 'visited', when: '2022', note: 'First solo trip' },
];
