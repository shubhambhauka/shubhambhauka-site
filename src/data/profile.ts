// Everything about me: bio, credentials, interests, journey, "now".
// Update my bio here; pages pick it up automatically.
import type { IconName } from '../components/ui/icons';

export const profile = {
  name: 'Shubham Bhauka',
  firstName: 'Shubham',
  initials: 'SB',
  role: 'Chartered Accountant',
  city: 'Bengaluru',
  hometown: 'Jamshedpur, Jharkhand',
  age: 29,

  // Square photo at src/assets/images/profile.jpg (set false to show the "SB" monogram).
  // About page portrait: src/assets/images/about.jpg. Re-crop originals with scripts/import-photos.mjs.
  hasPhoto: true,

  // [FILL] optional — where I work / my practice. Leave '' to hide.
  employer: '',

  tagline: 'Chartered Accountant. Curious about money, markets and meaning.',

  shortBio:
    "I'm Shubham, a Chartered Accountant from Jamshedpur, now living in Bengaluru. I think and write about finance, tax, equity markets and economics, and I'm just as happy talking politics, travel, fitness or spirituality.",

  longBio: [
    "I'm Shubham Bhauka, a 29-year-old Chartered Accountant. I grew up in Jamshedpur and now call Bengaluru home.",
    "My work lives in numbers, finance and taxation, but my curiosity doesn't stop there. I follow the equity markets closely, and I read economics and politics to understand why the numbers move the way they do. I like connecting the dots between policy, markets and the everyday money decisions we all make.",
    "Outside of that, I travel whenever I can, take my fitness seriously, and spend a good amount of time on spirituality and the bigger questions. I'm happiest when I'm learning something new, or deep in a conversation that changes how I see things.",
    "This site is where I'm building that in public: writing down what I learn, sharing honest opinions, and slowly building a community of people who like to think things through. If that sounds like you, say hello.",
  ],

  // The strip under the hero. Keep each item short.
  credentials: [
    { label: 'Chartered Accountant', icon: 'receipt' as IconName },
    { label: 'Based in Bengaluru', icon: 'pin' as IconName },
    { label: 'From Jamshedpur', icon: 'home' as IconName },
    { label: 'Writing on money & markets', icon: 'pen' as IconName },
  ],

  // "What I think about" — shown on Home (first 4) and About (all).
  interests: [
    { title: 'Finance', icon: 'coins', blurb: 'How money really works, for people and for businesses.' },
    { title: 'Taxation', icon: 'receipt', blurb: 'Making sense of tax rules and what they mean in everyday life.' },
    { title: 'Equity markets', icon: 'trending', blurb: 'Following businesses, cycles and the psychology of investing.' },
    { title: 'Economics', icon: 'chart', blurb: 'The big forces behind prices, jobs, growth and policy.' },
    { title: 'Politics', icon: 'landmark', blurb: 'Policy, power and how decisions in Delhi reach our wallets.' },
    { title: 'Travelling', icon: 'plane', blurb: 'New places, new people, and coming back with a wider lens.' },
    { title: 'Spirituality', icon: 'sparkles', blurb: 'The inner work: stillness, meaning and the bigger questions.' },
    { title: 'Fitness', icon: 'dumbbell', blurb: 'Training the body as seriously as the mind.' },
    { title: 'Learning', icon: 'book', blurb: 'Always a beginner at something. Books, courses, rabbit holes.' },
    { title: 'Deep conversations', icon: 'chat', blurb: 'Long, honest talks that change how I see things.' },
  ] as { title: string; icon: IconName; blurb: string }[],

  // About page timeline. No dates on purpose; add them if you like.
  journey: [
    { title: 'Jamshedpur', text: 'Grew up in the steel city, where I first got curious about how businesses and money work.' },
    { title: 'Chartered Accountancy', text: 'Qualified as a Chartered Accountant. Years of discipline that taught me to read numbers and the stories behind them.' },
    { title: 'Bengaluru', text: 'Moved to Bengaluru, where I live and work today.' },
    { title: 'Building in public', text: 'Started this site to write, share what I learn and build a community of curious people.' },
  ],

  // [FILL] "Now" section — what I'm currently learning / reading / thinking about.
  // These are starters; replace them with your real ones.
  now: {
    updated: '2026-12',
    learning: 'Something new this month. [Replace me]',
    reading: 'The book on my bedside table. [Replace me]',
    thinking: 'A question I keep coming back to. [Replace me]',
  },
};

export type Profile = typeof profile;
