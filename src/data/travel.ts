// My travel map. One entry = one pin on /travel.
// status: 'home' (lived), 'visited', or 'planned' (upcoming / dream trip).
// country must match the map's English name (e.g. 'India', 'Thailand', 'United States of America').
// lat/lon: right-click a place in Google Maps → the first numbers shown are lat, lon.

export interface Place {
  id: string; // unique, kebab-case
  name: string;
  country: string;
  state?: string; // Indian state / UT, full name (used for the state badges on /travel)
  lat: number;
  lon: number;
  status: 'home' | 'visited' | 'planned';
  when?: string; // free text, e.g. '2023' or 'Dec 2026'
  note?: string; // one line
  shaktiPeeth?: string; // name of a Maha Shakti Peeth visited here (must match badges.ts), only once Shubham confirms the temple visit
  jyotirlinga?: boolean; // counts toward the '12 of 12 Jyotirlingas' badge on /travel
}

export const places: Place[] = [
  { id: 'jamshedpur', name: 'Jamshedpur', country: 'India', state: 'Jharkhand', lat: 22.8046, lon: 86.2029, status: 'home', note: 'Where I grew up' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', state: 'Karnataka', lat: 12.9716, lon: 77.5946, status: 'home', note: 'Home today' },
  { id: 'kolkata', name: "Kolkata", country: 'India', state: 'West Bengal', lat: 22.5726, lon: 88.3639, status: 'home', note: "5 long years, this place has my heart!" },
  // Jyotirlingas (all 12)
  { id: 'varanasi', name: 'Varanasi', country: 'India', state: 'Uttar Pradesh', lat: 25.3109, lon: 83.0107, status: 'visited', when: 'Jan 2024, Jul 2024, Jan 2025, Nov 2025, Feb 2026', note: 'Kashi Vishwanath Jyotirling. My favourite ❤️', jyotirlinga: true },
  { id: 'deoghar', name: 'Deoghar', country: 'India', state: 'Jharkhand', lat: 24.4924, lon: 86.7003, status: 'visited', when: '10+ times', note: 'Baidyanath Jyotirling', jyotirlinga: true },
  { id: 'srisailam', name: 'Srisailam', country: 'India', state: 'Andhra Pradesh', lat: 16.074, lon: 78.868, status: 'visited', when: 'Apr 2026', note: 'Mallikarjuna Jyotirling', jyotirlinga: true },
  { id: 'kedarnath', name: 'Kedarnath', country: 'India', state: 'Uttarakhand', lat: 30.7352, lon: 79.0669, status: 'visited', when: 'May 2026', note: 'Kedarnath Jyotirling', jyotirlinga: true },
  { id: 'ujjain', name: 'Ujjain', country: 'India', state: 'Madhya Pradesh', lat: 23.1828, lon: 75.7682, status: 'visited', when: '2023', note: 'Mahakaleshwar Jyotirling', jyotirlinga: true },
  { id: 'omkareshwar', name: 'Omkareshwar', country: 'India', state: 'Madhya Pradesh', lat: 22.2456, lon: 76.151, status: 'visited', when: '2023', note: 'Omkareshwar Jyotirling', jyotirlinga: true },
  { id: 'bhimashankar', name: 'Bhimashankar', country: 'India', state: 'Maharashtra', lat: 19.0718, lon: 73.5357, status: 'visited', when: '2012', note: 'Bhimashankar Jyotirling', jyotirlinga: true },
  { id: 'trimbak', name: 'Trimbak', country: 'India', state: 'Maharashtra', lat: 19.9322, lon: 73.5309, status: 'visited', when: '2012', note: 'Trimbakeshwar Jyotirling', jyotirlinga: true },
  { id: 'verul', name: 'Verul', country: 'India', state: 'Maharashtra', lat: 20.0247, lon: 75.17, status: 'visited', when: '2012', note: 'Grishneshwar Jyotirling', jyotirlinga: true },
  { id: 'prabhas-patan', name: 'Prabhas Patan', country: 'India', state: 'Gujarat', lat: 20.888, lon: 70.4012, status: 'visited', when: '2010', note: 'Somnath Jyotirling', jyotirlinga: true },
  { id: 'dwarka', name: 'Dwarka', country: 'India', state: 'Gujarat', lat: 22.2394, lon: 68.9678, status: 'visited', when: '2010', note: 'Nageshwar Jyotirling', jyotirlinga: true },
  { id: 'rameswaram', name: 'Rameswaram', country: 'India', state: 'Tamil Nadu', lat: 9.2881, lon: 79.3174, status: 'visited', when: '2009', note: 'Rameshwaram Jyotirling', jyotirlinga: true },
  // Other trips
  { id: 'goa', name: "Goa", country: 'India', state: 'Goa', lat: 15.2993, lon: 74.124, status: 'visited', when: "Nov 2025, May 2026, Jun 2026, Oct 2026", note: "Shourya, of course!" },
  { id: 'rishikesh', name: "Rishikesh", country: 'India', state: 'Uttarakhand', lat: 30.0869, lon: 78.2676, status: 'visited', when: "May 2025, May 2026", note: "Spent two summer vacations here as a kid!" },
  { id: 'ahmedabad', name: "Ahmedabad", country: 'India', state: 'Gujarat', lat: 23.0225, lon: 72.5714, status: 'visited', when: "Dec 2026" },
  { id: 'ranchi', name: "Ranchi", country: 'India', state: 'Jharkhand', lat: 23.3441, lon: 85.3096, status: 'visited' },
  { id: 'mumbai', name: "Mumbai", country: 'India', state: 'Maharashtra', lat: 19.076, lon: 72.8777, status: 'visited' },
  { id: 'pune', name: "Pune", country: 'India', state: 'Maharashtra', lat: 18.5204, lon: 73.8567, status: 'visited' },
  { id: 'hyderabad', name: "Hyderabad", country: 'India', state: 'Telangana', lat: 17.385, lon: 78.4867, status: 'visited' },
  { id: 'coimbatore', name: "Coimbatore", country: 'India', state: 'Tamil Nadu', lat: 11.0168, lon: 76.9558, status: 'visited' },
  { id: 'chennai', name: "Chennai", country: 'India', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707, status: 'visited' },
  { id: 'siliguri', name: "Siliguri", country: 'India', state: 'West Bengal', lat: 26.7271, lon: 88.3953, status: 'visited' },
  { id: 'bhubaneswar', name: "Bhubaneswar", country: 'India', state: 'Odisha', lat: 20.2961, lon: 85.8245, status: 'visited' },
  { id: 'dhanbad', name: "Dhanbad", country: 'India', state: 'Jharkhand', lat: 23.7957, lon: 86.4304, status: 'visited' },
  { id: 'indore', name: "Indore", country: 'India', state: 'Madhya Pradesh', lat: 22.7196, lon: 75.8577, status: 'visited' },
  { id: 'ayodhya', name: "Ayodhya", country: 'India', state: 'Uttar Pradesh', lat: 26.7922, lon: 82.1998, status: 'visited' },
  { id: 'prayagraj', name: "Prayagraj", country: 'India', state: 'Uttar Pradesh', lat: 25.4358, lon: 81.8463, status: 'visited' },
  { id: 'mirzapur', name: "Mirzapur", country: 'India', state: 'Uttar Pradesh', lat: 25.146, lon: 82.569, status: 'visited' },
  { id: 'chikmagalur', name: "Chikmagalur", country: 'India', state: 'Karnataka', lat: 13.3153, lon: 75.7754, status: 'visited' },
  { id: 'ooty', name: "Ooty", country: 'India', state: 'Tamil Nadu', lat: 11.4102, lon: 76.695, status: 'visited' },
  { id: 'kanyakumari', name: "Kanyakumari", country: 'India', state: 'Tamil Nadu', lat: 8.0883, lon: 77.5385, status: 'visited' },
  { id: 'manali', name: "Manali", country: 'India', state: 'Himachal Pradesh', lat: 32.2432, lon: 77.1892, status: 'visited' },
  { id: 'jaipur', name: "Jaipur", country: 'India', state: 'Rajasthan', lat: 26.9124, lon: 75.7873, status: 'visited' },
  { id: 'khatu', name: "Khatu", country: 'India', state: 'Rajasthan', lat: 27.36, lon: 75.3999, status: 'visited' },
  { id: 'jhunjhunu', name: "Jhunjhunu", country: 'India', state: 'Rajasthan', lat: 28.1289, lon: 75.3995, status: 'visited' },
  { id: 'patna', name: "Patna", country: 'India', state: 'Bihar', lat: 25.5941, lon: 85.1376, status: 'visited' },
  { id: 'digha', name: "Digha", country: 'India', state: 'West Bengal', lat: 21.6266, lon: 87.5074, status: 'visited' },
  { id: 'mandarmani', name: "Mandarmani", country: 'India', state: 'West Bengal', lat: 21.66, lon: 87.7, status: 'visited' },
  { id: 'jharsuguda', name: "Jharsuguda", country: 'India', state: 'Odisha', lat: 21.8554, lon: 84.0062, status: 'visited' },
  { id: 'delhi', name: "Delhi", country: 'India', state: 'Delhi', lat: 28.6139, lon: 77.209, status: 'visited' },
  { id: 'gurgaon', name: "Gurgaon", country: 'India', state: 'Haryana', lat: 28.4595, lon: 77.0266, status: 'visited' },
  { id: 'lucknow', name: "Lucknow", country: 'India', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462, status: 'visited' },
  { id: 'kodaikanal', name: "Kodaikanal", country: 'India', state: 'Tamil Nadu', lat: 10.2381, lon: 77.4892, status: 'visited' },
  { id: 'badrinath', name: 'Badrinath', country: 'India', state: 'Uttarakhand', lat: 30.7433, lon: 79.4938, status: 'visited' },
  { id: 'haridwar', name: 'Haridwar', country: 'India', state: 'Uttarakhand', lat: 29.9457, lon: 78.1642, status: 'visited' },
  { id: 'tarapith', name: 'Tarapith', country: 'India', state: 'West Bengal', lat: 24.1147, lon: 87.7979, status: 'visited' },
  { id: 'dakshineswar', name: 'Dakshineswar & Belur Math', country: 'India', state: 'West Bengal', lat: 22.655, lon: 88.357, status: 'visited' },
  { id: 'mathura', name: 'Mathura', country: 'India', state: 'Uttar Pradesh', lat: 27.4924, lon: 77.6737, status: 'visited' },
  { id: 'vrindavan', name: 'Vrindavan', country: 'India', state: 'Uttar Pradesh', lat: 27.565, lon: 77.6593, status: 'visited' },
  { id: 'shirdi', name: 'Shirdi', country: 'India', state: 'Maharashtra', lat: 19.7645, lon: 74.4769, status: 'visited' },
  { id: 'tirupati', name: 'Tirupati', country: 'India', state: 'Andhra Pradesh', lat: 13.6288, lon: 79.4192, status: 'visited' },
  { id: 'mahabalipuram', name: 'Mahabalipuram', country: 'India', state: 'Tamil Nadu', lat: 12.6208, lon: 80.1945, status: 'visited' },
  { id: 'agra', name: 'Agra', country: 'India', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081, status: 'visited' },
  { id: 'andaman', name: 'Andaman Islands', country: 'India', state: 'Andaman and Nicobar Islands', lat: 11.6234, lon: 92.7265, status: 'visited' },
  { id: 'lonavala', name: 'Lonavala', country: 'India', state: 'Maharashtra', lat: 18.7546, lon: 73.4062, status: 'visited' },
  { id: 'mahabaleshwar', name: 'Mahabaleshwar', country: 'India', state: 'Maharashtra', lat: 17.9237, lon: 73.6586, status: 'visited' },
  { id: 'gandhinagar', name: 'Gandhinagar', country: 'India', state: 'Gujarat', lat: 23.2156, lon: 72.6369, status: 'visited' },
  { id: 'korba', name: 'Korba', country: 'India', state: 'Chhattisgarh', lat: 22.3595, lon: 82.7501, status: 'visited' },
  { id: 'rairangpur', name: 'Rairangpur', country: 'India', state: 'Odisha', lat: 22.2667, lon: 86.1667, status: 'visited', note: 'Maa Tarini Devi temple' },
];
