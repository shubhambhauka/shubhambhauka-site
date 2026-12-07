// Everything about me: bio, credentials, interests, journey, "now".
// Update my bio here; pages pick it up automatically.
import type { IconName } from '../components/ui/icons';

export const profile = {
  name: 'Shubham Bhauka',
  firstName: 'Shubham',
  initials: 'SB',
  role: 'Chartered Accountant',
  city: 'Bengaluru, India',
  hometown: 'Jamshedpur, Jharkhand',
  age: 29,

  // Square photo at src/assets/images/profile.jpg (set false to show the "SB" monogram).
  // About page portrait: src/assets/images/about.jpg. Re-crop originals with scripts/import-photos.mjs.
  hasPhoto: true,

  // [FILL] optional — where I work / my practice. Leave '' to hide.
  employer: '',

  tagline: 'Chartered Accountant. Curious about money, markets and meaning.',

  shortBio:
    "I'm Shubham, a Chartered Accountant from Jamshedpur, now living in Bengaluru. I think and talk about finance, tax, equity markets and economics, and I'm just as happy talking politics, travel, fitness or spirituality.",

  longBio: [
    "I'm Shubham Bhauka, a 29-year-old Chartered Accountant. I grew up in Jamshedpur and now call Bengaluru home.",
    "My work has taken me across a wide range: implementation and project management, financial markets and investing, taxation (GST and tax planning), corporate and MCA work such as setting up companies and LLPs, management consulting, and helping people through IEPF share refunds. Each one taught me something different about how money, businesses and rules really work.",
    "My curiosity doesn't stop at work. I follow the equity markets closely, and I read economics and politics to understand why the numbers move the way they do. I like connecting the dots between policy, markets and the everyday money decisions we all make.",
    "Outside of that, I train at the gym and practise calisthenics, and I travel whenever I can. I'm slowly mapping every place I've been on this site. Spirituality, for me, is a practice: a way of thinking and a mindset more than a ritual. People are often surprised by how broad my interests are, and by my slightly unusual taste in things. These days I'm learning, honestly, a bit of everything, and I'm happiest deep in a conversation that changes how I see things.",
    "This site is where I'm building that in public: sharing what I learn, giving honest opinions, and slowly building a community of people who like to think things through. If that sounds like you, say hello.",
  ],

  // The strip under the hero. Keep each item short.
  credentials: [
    { label: 'Chartered Accountant', icon: 'receipt' as IconName },
    { label: 'Based in Bengaluru, India', icon: 'pin' as IconName },
    { label: 'From Jamshedpur', icon: 'home' as IconName },
    { label: 'Talking money & markets', icon: 'chat' as IconName },
  ],

  // Areas of work experience (About page). Describes experience; not an offer of services.
  expertise: [
    'Implementation & project management',
    'Financial markets & investing',
    'GST',
    'Tax planning',
    'Company & LLP incorporation (MCA)',
    'Management consulting',
    'IEPF share refunds',
  ],

  // "What I think about" — shown on Home (first 4) and About (all).
  interests: [
    { title: 'Finance', icon: 'coins', blurb: 'How money really works, for people and for businesses.' },
    { title: 'Taxation', icon: 'receipt', blurb: 'Making sense of tax rules and what they mean in everyday life.' },
    { title: 'Equity markets', icon: 'trending', blurb: 'Following businesses, cycles and the psychology of investing.' },
    { title: 'Economics', icon: 'chart', blurb: 'The big forces behind prices, jobs, growth and policy.' },
    { title: 'Politics', icon: 'landmark', blurb: 'Policy, power and how decisions in Delhi reach our wallets.' },
    { title: 'Travelling', icon: 'plane', blurb: 'New places, new people, and a growing map of where I have been.' },
    { title: 'Spirituality', icon: 'sparkles', blurb: 'A practice of thinking, reflection and mindset.' },
    { title: 'Fitness', icon: 'dumbbell', blurb: 'Gym and calisthenics. Training the body as seriously as the mind.' },
    { title: 'Learning', icon: 'book', blurb: 'Learning a bit of everything, always a beginner at something.' },
    { title: 'Deep conversations', icon: 'chat', blurb: 'Long, honest talks that change how I see things.' },
  ] as { title: string; icon: IconName; blurb: string }[],

  // About page timeline. No dates on purpose; add them if you like.
  journey: [
    { title: 'Jamshedpur', text: 'Grew up in the steel city, where I first got curious about how businesses and money work.' },
    { title: 'Chartered Accountancy', text: 'Qualified as a Chartered Accountant, then built experience across implementation, markets, taxation and corporate law.' },
    { title: 'Bengaluru', text: 'Moved to Bengaluru, where I live and work today.' },
    { title: 'Building in public', text: 'Started this site to write, share what I learn and build a community of curious people.' },
  ],
};

export type Profile = typeof profile;
