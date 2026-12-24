export type Lang = 'en' | 'es' | 'ja';

export const PLAY_STORE_BASE =
  'https://play.google.com/store/apps/details?id=app.epaperjournal.mobile';

export function playStoreUrl(medium: 'header' | 'hero' | 'pricing' | 'footer'): string {
  return `${PLAY_STORE_BASE}&utm_source=landing&utm_medium=${medium}`;
}

export interface ModuleItem {
  id: string;
  name: string;
  oneLiner: string;
  tier: 'paid';
  targetId: string;
  premiumTab?: string;
  icon:
  | 'layout-grid'
  | 'calendar-days'
  | 'sun'
  | 'bell'
  | 'notebook-pen'
  | 'package'
  | 'users'
  | 'mic'
  | 'plane'
  | 'wallet'
  | 'heart-pulse'
  | 'gift';
}

export interface PaperStyle {
  id: string;
  name: string;
  bg: string;
  ink: string;
  line: string;
  pattern: 'cornell' | 'college' | 'dot' | 'grid' | 'legal' | 'blueprint' | 'chalk' | 'kraft' | 'parchment';
  sampleTitle: string;
  sampleLine: string;
}

export const PAPER_STYLES: PaperStyle[] = [
  {
    id: 'cornell',
    name: 'Cornell',
    bg: '#FFFBF2',
    ink: '#1A3530',
    line: 'rgba(14, 107, 94, 0.22)',
    pattern: 'cornell',
    sampleTitle: 'Morning reflection',
    sampleLine: 'Quiet hour before opening the laptop.',
  },
  {
    id: 'college',
    name: 'College Ruled',
    bg: '#FFFFFF',
    ink: '#1B2F4A',
    line: 'rgba(70, 120, 180, 0.22)',
    pattern: 'college',
    sampleTitle: 'Reading notes',
    sampleLine: 'Simplicity keeps attention intact.',
  },
  {
    id: 'dot',
    name: 'Dot Journal',
    bg: '#FCF8F0',
    ink: '#12332E',
    line: 'rgba(18, 51, 46, 0.28)',
    pattern: 'dot',
    sampleTitle: 'Weekly layout',
    sampleLine: 'Mon · Walk at dusk   Tue · Tea with Ana',
  },
  {
    id: 'grid',
    name: 'Grid',
    bg: '#F7FAF9',
    ink: '#12332E',
    line: 'rgba(14, 107, 94, 0.16)',
    pattern: 'grid',
    sampleTitle: 'Garden bed sketch',
    sampleLine: 'Rosemary on the sunny edge, mint in shade.',
  },
  {
    id: 'legal',
    name: 'Legal Pad',
    bg: '#FDF3C2',
    ink: '#1F2933',
    line: 'rgba(65, 118, 178, 0.25)',
    pattern: 'legal',
    sampleTitle: 'Checklist',
    sampleLine: 'Renew passport · Book train tickets',
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    bg: '#16426B',
    ink: '#EDF6FF',
    line: 'rgba(205, 232, 255, 0.22)',
    pattern: 'blueprint',
    sampleTitle: 'Desk shelf dimensions',
    sampleLine: 'Width 92 cm · Depth 24 cm · Oak finish',
  },
  {
    id: 'chalk',
    name: 'Chalkboard',
    bg: '#23302E',
    ink: '#F2F5F1',
    line: 'rgba(255, 255, 255, 0.12)',
    pattern: 'chalk',
    sampleTitle: 'Weekend menu',
    sampleLine: 'Sourdough toast · Miso soup · Citrus salad',
  },
  {
    id: 'kraft',
    name: 'Kraft',
    bg: '#D9BC96',
    ink: '#2D2115',
    line: 'rgba(65, 45, 25, 0.18)',
    pattern: 'kraft',
    sampleTitle: 'Field note',
    sampleLine: 'Cedar scent after the afternoon rain.',
  },
  {
    id: 'parchment',
    name: 'Parchment',
    bg: '#F4E8CF',
    ink: '#3A2B1D',
    line: 'rgba(110, 82, 48, 0.18)',
    pattern: 'parchment',
    sampleTitle: 'Letter draft',
    sampleLine: 'Thank you for sending the old photographs.',
  },
];

export interface AppThemePreview {
  id: string;
  name: string;
  swatch: string;
  bg: string;
  card: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  border: string;
  isPremium?: boolean;
  isAccessible?: boolean;
}

export const APP_THEMES: AppThemePreview[] = [
  {
    id: 'light',
    name: 'Light',
    swatch: '#FFF6EA',
    bg: '#FFF6EA',
    card: '#FFFFFF',
    text: '#12332E',
    muted: '#53706B',
    accent: '#0E6B5E',
    accentText: '#FFFFFF',
    border: 'rgba(18, 51, 46, 0.1)',
  },
  {
    id: 'dark',
    name: 'Dark',
    swatch: '#0C2925',
    bg: '#0C2925',
    card: '#133833',
    text: '#FFF6EA',
    muted: '#9EC3BA',
    accent: '#8FE0C0',
    accentText: '#0B3F38',
    border: 'rgba(143, 224, 192, 0.18)',
  },
  {
    id: 'sepia',
    name: 'Sepia',
    swatch: '#EFE0C6',
    bg: '#F3E7D2',
    card: '#FBF4E8',
    text: '#3B2C1E',
    muted: '#735C44',
    accent: '#8A5A36',
    accentText: '#FFF8EE',
    border: 'rgba(59, 44, 30, 0.12)',
  },
  {
    id: 'high-contrast',
    name: 'High Contrast',
    swatch: '#111111',
    bg: '#FFFFFF',
    card: '#FFFFFF',
    text: '#000000',
    muted: '#222222',
    accent: '#003D33',
    accentText: '#FFFFFF',
    border: '#000000',
    isAccessible: true,
  },
  {
    id: 'slate-blue',
    name: 'Slate Blue',
    swatch: '#3D5A73',
    bg: '#EFF3F7',
    card: '#FFFFFF',
    text: '#1A2D3D',
    muted: '#4E677D',
    accent: '#2D5270',
    accentText: '#FFFFFF',
    border: 'rgba(26, 45, 61, 0.12)',
  },
  {
    id: 'forest',
    name: 'Forest',
    swatch: '#0E6B5E',
    bg: '#0E4C43',
    card: '#146256',
    text: '#F7FAF7',
    muted: '#BCE2D6',
    accent: '#8FE0C0',
    accentText: '#0B3F38',
    border: 'rgba(143, 224, 192, 0.24)',
  },
  {
    id: 'glassmorphic',
    name: 'Glassmorphic',
    swatch: '#C9E5DF',
    bg: '#E2EFEA',
    card: 'rgba(255, 255, 255, 0.78)',
    text: '#13332E',
    muted: '#4B6B65',
    accent: '#157467',
    accentText: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.75)',
  },
  {
    id: 'surface',
    name: 'Surface',
    swatch: '#E4E7E4',
    bg: '#EDF0ED',
    card: '#FFFFFF',
    text: '#1F2927',
    muted: '#596663',
    accent: '#2B5B53',
    accentText: '#FFFFFF',
    border: 'rgba(31, 41, 39, 0.1)',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    swatch: '#335E69',
    bg: '#102A33',
    card: '#183C47',
    text: '#EFF9FA',
    muted: '#A6CFD6',
    accent: '#7ADCC2',
    accentText: '#0C2B2C',
    border: 'rgba(122, 220, 194, 0.22)',
  },
  {
    id: 'ember',
    name: 'Ember',
    swatch: '#D47252',
    bg: '#2A1E1B',
    card: '#3A2A26',
    text: '#FDF2EB',
    muted: '#D4B6A8',
    accent: '#F2845C',
    accentText: '#2A1610',
    border: 'rgba(242, 132, 92, 0.22)',
  },
  {
    id: 'custom',
    name: 'Custom',
    swatch: '#4C7263',
    bg: '#F2EFE9',
    card: '#FCFBF8',
    text: '#23312B',
    muted: '#5F6E67',
    accent: '#3E6B59',
    accentText: '#FFFFFF',
    border: 'rgba(35, 49, 43, 0.14)',
    isPremium: true,
  },
];

export interface LocalizedStrings {
  nav: {
    home: string;
    features: string;
    premium: string;
    privacy: string;
    pricing: string;
    faq: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    secondaryCta: string;
    micro: string;
    playTop: string;
    playMain: string;
  };
  trust: string[];
  overview: {
    h2: string;
    intro: string;
    freeLabel: string;
    premiumLabel: string;
    modules: ModuleItem[];
  };
  freeCore: {
    badge: string;
    sectionKicker: string;
    planner: { title: string; bullets: string[] };
    mood: { title: string; bullets: string[] };
    reminders: { title: string; bullets: string[] };
    paperNotes: { title: string; bullets: string[]; swatchHint: string };
    dashboard: { title: string; bullets: string[] };
  };
  premium: {
    h2: string;
    sub: string;
    customThemeTitle: string;
    customThemeSub: string;
    tabs: {
      id: string;
      label: string;
      headline: string;
      highlights: string[];
    }[];
  };
  privacy: {
    h2: string;
    sub: string;
    diagramPhone: string;
    diagramVault: string;
    diagramNoCloud: string;
    diagramServerSub: string;
    cards: { title: string; body: string }[];
    honesty: string;
    policyLink: string;
  };
  delight: {
    h2: string;
    streakTitle: string;
    streakSub: string;
    showerTitle: string;
    showerSub: string;
    showerBtn: string;
    soundsTitle: string;
    soundsSub: string;
  };
  customize: {
    h2: string;
    sub: string;
    themesLabel: string;
    details: { title: string; body: string }[];
  };
  steps: {
    h2: string;
    items: { num: string; title: string; body: string }[];
  };
  extras: {
    h2: string;
    sub: string;
    items: { title: string; body: string }[];
  };
  pricing: {
    h2: string;
    monthly: { name: string; price: string; period: string; features: string[]; cta: string };
    yearly: { badge?: string; name: string; price: string; period: string; features: string[]; cta: string };
    lifetime: { badge: string; name: string; price: string; period: string; features: string[]; cta: string };
    note: string;
  };
  faq: {
    h2: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    h2: string;
    sub: string;
    qrCaption: string;
  };
  footer: {
    tagline: string;
    product: string;
    legal: string;
    support: string;
    privacyPolicy: string;
    terms: string;
    cookiePolicy: string;
    accountDeletion: string;
    help: string;
    madeWith: string;
  };
}

export const CONTENT: Record<Lang, LocalizedStrings> = {
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      premium: 'Highlights',
      privacy: 'Security',
      pricing: 'Pricing',
      faq: 'FAQ',
      cta: 'Get it on Google Play',
    },
    hero: {
      eyebrow: 'Planner · Journal · Life organiser',
      h1: 'Your Life, Beautifully Organized.',
      sub: 'Plan your day, log your mood, keep notes and never miss a reminder. Everything stays encrypted on your phone. No cloud. No ads. No tracking.',
      secondaryCta: 'See all features',
      micro: 'All tools included · 7-day free trial, no card needed',
      playTop: 'GET IT ON',
      playMain: 'Google Play',
    },
    trust: [
      'Encrypted on your phone',
      'No cloud, no account server',
      'No ads, no trackers',
      'English · Español · 日本語',
      '7-day free trial, no card',
    ],
    overview: {
      h2: 'Eleven calm tools, one tap apart.',
      intro:
        "Your Dashboard shows every module at a glance: what's due, what needs attention and how your streak is growing. Tap any card to jump straight in.",
      freeLabel: '7-day trial',
      premiumLabel: 'Included',
      modules: [
        {
          id: 'dashboard',
          name: 'Dashboard',
          oneLiner: 'Every module at a glance, with search and a growing streak tree',
          tier: 'paid',
          targetId: 'deep-dashboard',
          icon: 'layout-grid',
        },
        {
          id: 'planner',
          name: 'Planner',
          oneLiner: 'Day, week, month and year on one page: tasks, goals, meals, water, reflection',
          tier: 'paid',
          targetId: 'deep-planner',
          icon: 'calendar-days',
        },
        {
          id: 'mood',
          name: 'Mood',
          oneLiner: 'Your inner weather: 53 moods, morning & evening pages, even haiku',
          tier: 'paid',
          targetId: 'deep-mood',
          icon: 'sun',
        },
        {
          id: 'reminder',
          name: 'Reminder',
          oneLiner: 'By time or by place, with snooze, priorities and a 30-day bin',
          tier: 'paid',
          targetId: 'deep-reminders',
          icon: 'bell',
        },
        {
          id: 'paper-notes',
          name: 'Paper Notes',
          oneLiner: '22 paper styles, inks, fonts and sticker packs',
          tier: 'paid',
          targetId: 'deep-paper-notes',
          icon: 'notebook-pen',
        },
        {
          id: 'inventory',
          name: 'Inventory',
          oneLiner: 'Everything you own, where it is and when it expires',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'inventory',
          icon: 'package',
        },
        {
          id: 'meetings',
          name: 'Meetings',
          oneLiner: 'Agendas, notes, decisions and action items',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'meetings',
          icon: 'users',
        },
        {
          id: 'conferences',
          name: 'Conferences',
          oneLiner: 'Sessions, your plan, people met and follow-ups',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'meetings',
          icon: 'mic',
        },
        {
          id: 'trip',
          name: 'Trip',
          oneLiner: 'Day plans, packing lists, budgets and bookings',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'trip',
          icon: 'plane',
        },
        {
          id: 'envelopes',
          name: 'Envelopes',
          oneLiner: 'Budget envelopes for every part of the month',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'envelopes',
          icon: 'wallet',
        },
        {
          id: 'wellness',
          name: 'Wellness',
          oneLiner: 'Breathing, sleep, movement and calm sounds',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'wellness',
          icon: 'heart-pulse',
        },
        {
          id: 'greetings',
          name: 'Greetings',
          oneLiner: 'Birthdays, cards and gift ideas, never forgotten',
          tier: 'paid',
          targetId: 'premium',
          premiumTab: 'greetings',
          icon: 'gift',
        },
      ],
    },
    freeCore: {
      badge: '7-day free trial',
      sectionKicker: 'All tools included',
      planner: {
        title: 'Day, week, month, year — one page.',
        bullets: [
          'Tasks, goals, meals with calories and a water tracker (8 glasses)',
          'Notes, a daily reflection and Highlights',
          'Rate your day from Rough to Great. Good days get a flower shower, and rough ones get "Tomorrow is a fresh page."',
          'Categories, priorities and tags',
          'One floating + button to add anything',
        ],
      },
      mood: {
        title: 'Track your inner weather.',
        bullets: [
          'Choose from 53 moods and set the strength on an ensō ring',
          'Morning and evening pages, in prose or as a haiku',
          'Calendar, Reflection wave chart, Tree and World views',
          'Optional weather soundscape',
          'Log a mood straight from a reminder or the home-screen widget',
        ],
      },
      reminders: {
        title: 'Reminders that know where you are.',
        bullets: [
          'Time-based, place-based (Home, Work, Gym, Supermarket) or no alert',
          'Alert strength from a quiet banner to full screen until you act',
          'Snooze for 5, 10, 15 or 30 minutes, and mark items as important',
          'Deleted reminders wait 30 days in the bin',
        ],
      },
      paperNotes: {
        title: 'Write on the paper you love.',
        bullets: [
          '22 paper styles: College Ruled, Cornell, Dot Journal, Grid, Legal Pad, Blueprint, Chalkboard, Kraft, Parchment and more',
          'Fonts, 21 sizes, ink colours and rich formatting with undo/redo',
          'Sticker and emoji packs (Cute, Flowers, Animals, Food, Aesthetic and more)',
          'Autosave. Share text from any app straight into a new note.',
        ],
        swatchHint: 'Tap a swatch to preview the paper',
      },
      dashboard: {
        title: 'Your day, at a glance.',
        bullets: [
          'A live status line and attention count on every card',
          'Search across every module and section',
          'Today’s checklist finishes with "All tasks done today"',
        ],
      },
    },
    premium: {
      h2: 'Every tool you need for an organised life.',
      sub: 'All eleven modules for planning, mood journaling, notes, home, work, travel, money and wellbeing — explore the entire app free for 7 days, no card needed.',
      customThemeTitle: 'Custom theme',
      customThemeSub: 'Your own colours, fonts and textures — included with every paid plan and 7-day trial.',
      tabs: [
        {
          id: 'inventory',
          label: 'Inventory',
          headline: 'Know what you own, and where.',
          highlights: [
            '12 sections including warranty & documents, maintenance, borrowed & lent, and valuables',
            'Expiry and warranty alerts before anything lapses',
            'Stock counts that refill your shopping list automatically',
            'Place-by-place home map so nothing gets misplaced',
          ],
        },
        {
          id: 'meetings',
          label: 'Meetings & Conferences',
          headline: 'Run meetings that end in action.',
          highlights: [
            'Agenda, notes, decisions, action items and people in one workspace',
            'Full-screen meeting mode and reusable templates',
            'Conferences: sessions, your personal plan, people met and takeaways',
          ],
        },
        {
          id: 'trip',
          label: 'Trip',
          headline: 'Pack light. Plan right.',
          highlights: [
            'Day-by-day itinerary keeping times and addresses together',
            'Packwise packing list grouped by bag and weather',
            'Trip budget, bookings and memories photos offline on your phone',
          ],
        },
        {
          id: 'envelopes',
          label: 'Envelopes',
          headline: 'Mindful money, the Japanese way.',
          highlights: [
            'Split income into 8 envelopes (4 spend, 4 save & grow)',
            'Guided by Kakeibo, Arigato, Kaizen, Mottainai and Dan-sha-ri pillars',
            'Allocation bloom charts for calm visual clarity',
            'Freedom calculator built on the 4% rule',
          ],
        },
        {
          id: 'wellness',
          label: 'Wellness',
          headline: 'A calmer day, one breath at a time.',
          highlights: [
            'Seven pillars, including ADHD-friendly yoga and sleep & recovery',
            'Breathing patterns: Calm 4·6, Box, and 4·7·8',
            'Birdsong, river and night sound blends',
            'Gentle weekly report reflecting your rest and rhythm',
          ],
        },
        {
          id: 'greetings',
          label: 'Greetings',
          headline: 'Never miss a birthday again.',
          highlights: [
            'Designed cards: Confetti, Bloom, Starry, Lights, Ribbon and more',
            'Message ideas in warm, funny, short or formal tone',
            'Share via WhatsApp, email, SMS or Telegram, or schedule with time zones',
          ],
        },
      ],
    },
    privacy: {
      h2: 'Your journal never leaves your phone.',
      sub: "There's no ePaper Journal server holding your life. Your entries are encrypted on your device, and only you hold the keys.",
      diagramPhone: 'Your phone',
      diagramVault: 'Encrypted local database · Hardware-protected key',
      diagramNoCloud: 'No server connection',
      diagramServerSub: 'No cloud vault holding your entries',
      cards: [
        {
          title: 'Encrypted database',
          body: "Your entries live in an encrypted database. The key stays in your phone's secure hardware storage.",
        },
        {
          title: 'App lock',
          body: '4-digit PIN, fingerprint, face or phone lock, with auto-lock from immediately up to 15 minutes.',
        },
        {
          title: 'Recovery key',
          body: 'A personal recovery key opens your journal on a new phone. Nobody else has it, including us.',
        },
        {
          title: 'Daily encrypted backups',
          body: 'Seven days of automatic encrypted backups on your phone, plus export and restore whenever you want.',
        },
        {
          title: 'Hidden in app switcher',
          body: 'Your journal is blurred when you switch apps. With a PIN, the widget shows only counts.',
        },
        {
          title: 'No tracking',
          body: 'No cookies, no analytics, no ad trackers. Crash reports never include your content, email or IP.',
        },
      ],
      honesty:
        "Because there's no server, we can't recover a lost journal without your recovery key, so keep it safe.",
      policyLink: 'Read the Privacy Policy',
    },
    delight: {
      h2: 'Small joys that keep you coming back.',
      streakTitle: 'Streak tree',
      streakSub: 'A seed becomes a sprout, then a young tree, then a full tree as your streak grows (1, 3 and 7 days).',
      showerTitle: 'Flower shower',
      showerSub: 'Petals fall softly when you record a joyful day. Rough days receive a gentle fresh-page note.',
      showerBtn: 'Celebrate a good day',
      soundsTitle: 'Sounds of calm',
      soundsSub: 'Paper-turn sounds, Mood’s weather soundscape, and Wellness bells, birds and rivers. Tap to listen — never autoplays.',
    },
    customize: {
      h2: 'Made to fit you.',
      sub: 'Ten built-in themes plus Custom theme creator — all included in your 7-day free trial and paid plans. Select any colourway to watch the journal adapt.',
      themesLabel: 'Choose a theme',
      details: [
        {
          title: 'Languages',
          body: 'English, Español and 日本語. The whole app follows your choice.',
        },
        {
          title: '47 currencies',
          body: 'Your default comes from your region, and changing it can convert or relabel your amounts.',
        },
        {
          title: 'Accessibility',
          body: 'High Contrast theme with the Atkinson Hyperlegible font, adjustable text size, and Reduce Motion support.',
        },
        {
          title: 'Your menu, your way',
          body: "Hide the modules you don't use from the menu and bottom bar.",
        },
      ],
    },
    steps: {
      h2: 'From install to your first page.',
      items: [
        {
          num: '1',
          title: 'Install & create your account',
          body: 'Set your password and PIN. It takes a minute.',
        },
        {
          num: '2',
          title: 'Save your recovery key',
          body: "It's the only way to open your journal on a new phone.",
        },
        {
          num: '3',
          title: 'Start your first page',
          body: 'Sample data shows how each module works, and you can clear it any time.',
        },
      ],
    },
    extras: {
      h2: 'Thoughtful everyday extras.',
      sub: 'Quiet shortcuts woven naturally into your phone.',
      items: [
        {
          title: '"Today" home-screen widget',
          body: "Today's tasks and one-tap mood buttons. With a PIN enabled, it shows only counts.",
        },
        {
          title: 'App-icon shortcuts',
          body: '"Write a note" and quick actions straight from your launcher.',
        },
        {
          title: 'Share to ePaper Journal',
          body: 'Send text from any app straight into a new Paper Note.',
        },
        {
          title: 'Smart notifications',
          body: 'Task due reminders, a daily planner nudge and an evening mood check-in.',
        },
      ],
    },
    pricing: {
      h2: 'Simple paid plans. 7-day free trial.',
      monthly: {
        name: 'Monthly Access',
        price: '$4.99',
        period: '/ month · on Google Play',
        features: [
          '7-day free trial of the full app — no card needed',
          'All 11 modules unlocked (Planner, Mood, Notes, Inventory, Trips & more)',
          '22 paper styles, 10 built-in themes & Custom theme creator',
          'Local encrypted backups & JSON export',
          'Flexible month-to-month · cancel anytime',
        ],
        cta: 'Start 7-day free trial',
      },
      yearly: {
        badge: 'Popular',
        name: 'Yearly Access',
        price: '$29.99',
        period: '/ year · save 50%',
        features: [
          '7-day free trial of the full app — no card needed',
          'All 11 modules unlocked (Planner, Mood, Notes, Inventory, Trips & more)',
          '22 paper styles, 10 built-in themes & Custom theme creator',
          'Local encrypted backups & JSON export',
          'Cancel anytime in Google Play',
        ],
        cta: 'Start 7-day free trial',
      },
      lifetime: {
        badge: 'Best value',
        name: 'Lifetime Access',
        price: '$59.99',
        period: 'one-time · paid once forever',
        features: [
          '7-day free trial of the full app — no card needed',
          'All 11 modules unlocked (Planner, Mood, Notes, Inventory, Trips & more)',
          '22 paper styles, 10 built-in themes & Custom theme creator',
          'Local encrypted backups & JSON export',
          'Paid once, never renews',
        ],
        cta: 'Start 7-day free trial',
      },
      note: 'All tools and modules in ePaper Journal are paid features. Every new user gets a 7-day free trial with no card required and nothing renewing automatically. Monthly, Yearly, or Lifetime access on Google Play covers every local account on your phone.',
    },
    faq: {
      h2: 'Frequently asked questions',
      items: [
        {
          q: 'What is ePaper Journal?',
          a: 'A daily journaling app that keeps your whole day in one private place: Planner, Meeting and Conference notes, Trip plans, Mood tracking, an Expense Tracker with Japanese-style 5-pillar envelopes, 7 Wellness Pillars, and Paper Notes decorated with stickers, emoji and themes.',
        },
        {
          q: 'Which devices are supported?',
          a: 'Android [8.0] and above on phones and tablets. Check the Google Play listing for compatibility.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes. Your journal is stored on your device, so you can write, plan and log without internet. You need a connection only for sign-in, purchase checks and optional backup.',
        },
        {
          q: 'Which languages are supported?',
          a: 'English –EN, Spanish-ES, Japan -JP',
        },
        {
          q: 'What can I do in Planner, Meeting, Conference and Trip?',
          a: 'Plan your day and tasks, capture agendas, notes and action items for meetings and conferences, and organise trips with itineraries, packing lists and travel notes.',
        },
        {
          q: 'How does Mood tracking work?',
          a: 'Log how you feel with a quick mood, optional tags and a short note, then review patterns over days, weeks and months. It is for self-reflection, not diagnosis.',
        },
        {
          q: 'What are the 5-pillar envelopes in the Expense Tracker?',
          a: 'A Japanese-inspired budgeting style where your money is divided into five envelopes, or pillars, and each expense is recorded against one of them so you can see what is left. The five pillars are Kakeibo, Arigato, Kaizen, Mottainai, and Dan-sha-ri. You enter expenses yourself; the app never connects to your bank.',
        },
        {
          q: 'What are the 7 Wellness Pillars?',
          a: 'Seven areas of everyday well-being that you check in on daily or weekly. The seven pillars are Mindful Breathing, Mindful Walking, Physical Exercise, ADHD-Friendly Yoga, Mindfulness & Journaling, Sleep & Recovery, and Meditation.',
        },
        {
          q: 'What can I do with Paper Notes?',
          a: 'Write free-form notes and decorate them with stickers, emoji and themes to make your journal feel like real paper.',
        },
        {
          q: 'How does the 7-day free trial work?',
          a: 'You get full Premium access for 7 days at no charge. Cancel at least 24 hours before it ends to avoid being billed. If you do nothing, the Yearly plan starts automatically.',
        },
        {
          q: 'Will I be charged during the trial?',
          a: 'No. Your first charge happens only when the trial ends, and Google Play sends you a receipt.',
        },
        {
          q: 'How do I cancel the trial or subscription?',
          a: 'Google Play Store > Payments & subscriptions > Subscriptions > ePaper Journal > Cancel. Uninstalling the app does not cancel it.',
        },
        {
          q: 'What is the difference between Yearly and Lifetime?',
          a: 'Yearly renews every 12 months until you cancel. Lifetime is a single payment with no renewals and includes all Premium features and future Premium updates.',
        },
        {
          q: 'What happens to my journal if my subscription ends?',
          a: 'Nothing is deleted. You keep access to your entries and can export everything at any time. [Confirm which Premium modules become view-only.]',
        },
        {
          q: 'Can I get a refund?',
          a: 'Refunds are handled by Google Play under its policy. If you were charged by mistake, contact us promptly at support@[yourdomain].com and we will help.',
        },
        {
          q: 'I paid but Premium is not unlocked. What do I do?',
          a: 'Open Settings > Restore Purchases while signed in with the Google account that paid. If it persists, email support with your Google order ID.',
        },
        {
          q: 'How do I export my journal?',
          a: 'Settings > Export. Choose a Summary (an overview of a period, such as a week or month, with highlights, mood trends and expense totals) or History (your full entries with dates), select the modules and date range, then pick a format [PDF, CSV, TXT]. Save the file or send it with the Android share sheet.',
        },
        {
          q: 'Can I protect my exported file?',
          a: 'Yes, you can add a password. Exports are created on your device and we never receive a copy.',
        },
        {
          q: 'How do I back up and restore my journal?',
          a: 'Turn on Backup in Settings > Backup. To restore, sign in on your new device and tap Restore. [Adjust to your real backup method.]',
        },
        {
          q: 'Do you sell my data?',
          a: 'Never.',
        },
        {
          q: 'Can you read my journal?',
          a: 'Your entries are stored on your device and we do not read them. [Keep only if true.]',
        },
        {
          q: 'Is my mood, wellness and expense data private?',
          a: 'Yes. It is never sold, never used for advertising and never included in analytics. See Part 1.',
        },
        {
          q: 'Do you store my card details?',
          a: 'No. Google Play handles all payments.',
        },
        {
          q: 'Can I lock the app?',
          a: 'Yes. Use a PIN or your fingerprint or face unlock in Settings > Security.',
        },
        {
          q: 'Do you show ads or track me across other apps?',
          a: 'No third-party ads and no cross-app tracking.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Settings > Account > Delete Account, or use our web form at [https://epaperjournal.com/delete-account]. Details in Part 5.',
        },
        {
          q: 'Is the app safe for kids?',
          a: 'The app is intended for people aged 13 and over.',
        },
        {
          q: 'Is ePaper Journal medical or financial advice?',
          a: 'No. It is a personal journaling tool. It does not diagnose, treat or replace professional care, and it does not give financial advice. See Part 8.',
        },
        {
          q: 'What if I am struggling?',
          a: 'If you feel unsafe or in crisis, contact your local emergency number or a crisis line right away. The app shows [country-specific helplines] in Settings > Help.',
        },
        {
          q: 'My entries are missing after changing phones.',
          a: 'Restore from your backup, or import an export file. If you had no backup, local data cannot be recovered after uninstalling.',
        },
        {
          q: 'The app crashed.',
          a: 'Update to the latest version. You can send a crash report from Settings > Help. Reports contain no journal content.',
        },
        {
          q: 'How do I contact support?',
          a: 'admin@entrust-us.com, typically answered within [24–48 hours].',
        },
      ],
    },
    finalCta: {
      h2: 'Start your first page today.',
      sub: 'All tools included. Explore free for 7 days — no card needed.',
      qrCaption: 'Scan with your phone to open Google Play',
    },
    footer: {
      tagline: 'Private by design.',
      product: 'Product',
      legal: 'Legal',
      support: 'Support',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms',
      cookiePolicy: 'Cookie Policy',
      accountDeletion: 'Account deletion',
      help: 'Help',
      madeWith: 'Made for calm days',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      features: 'Funciones',
      premium: 'Detalles',
      privacy: 'Seguridad',
      pricing: 'Precios',
      faq: 'Preguntas',
      cta: 'Descargar en Google Play',
    },
    hero: {
      eyebrow: 'Agenda · Diario · Organizador personal',
      h1: 'Toda tu vida, en papel — privada por diseño.',
      sub: 'Planifica tu día, registra tu ánimo, escribe notas y no olvides ningún recordatorio. Todo permanece cifrado en tu teléfono. Sin nube. Sin anuncios. Sin rastreo.',
      secondaryCta: 'Ver todas las funciones',
      micro: 'Todos los módulos incluidos · Prueba gratis 7 días, sin tarjeta',
      playTop: 'DISPONIBLE EN',
      playMain: 'Google Play',
    },
    trust: [
      'Cifrado en tu teléfono',
      'Sin nube ni servidor',
      'Sin anuncios ni rastreadores',
      'English · Español · 日本語',
      'Prueba gratis de 7 días sin tarjeta',
    ],
    overview: {
      h2: 'Once herramientas tranquilas, a un toque.',
      intro:
        'Tu Panel muestra cada módulo de un vistazo: lo pendiente, lo que requiere atención y cómo crece tu racha. Toca cualquier tarjeta para entrar.',
      freeLabel: 'Prueba 7 días',
      premiumLabel: 'Incluido',
      modules: [
        { id: 'dashboard', name: 'Panel', oneLiner: 'Cada módulo de un vistazo, con búsqueda y árbol de racha', tier: 'paid', targetId: 'deep-dashboard', icon: 'layout-grid' },
        { id: 'planner', name: 'Agenda', oneLiner: 'Día, semana, mes y año en una página: tareas, metas, comidas y agua', tier: 'paid', targetId: 'deep-planner', icon: 'calendar-days' },
        { id: 'mood', name: 'Mood', oneLiner: 'Tu clima interior: 53 ánimos, páginas de mañana y noche, incluso haiku', tier: 'paid', targetId: 'deep-mood', icon: 'sun' },
        { id: 'reminder', name: 'Recordatorios', oneLiner: 'Por hora o por lugar, con posponer, prioridades y papelera de 30 días', tier: 'paid', targetId: 'deep-reminders', icon: 'bell' },
        { id: 'paper-notes', name: 'Notas en papel', oneLiner: '22 estilos de papel, tintas, fuentes y stickers', tier: 'paid', targetId: 'deep-paper-notes', icon: 'notebook-pen' },
        { id: 'inventory', name: 'Inventario', oneLiner: 'Todo lo que tienes, dónde está y cuándo caduca', tier: 'paid', targetId: 'premium', premiumTab: 'inventory', icon: 'package' },
        { id: 'meetings', name: 'Reuniones', oneLiner: 'Agendas, notas, decisiones y acciones pendientes', tier: 'paid', targetId: 'premium', premiumTab: 'meetings', icon: 'users' },
        { id: 'conferences', name: 'Conferencias', oneLiner: 'Sesiones, tu plan, personas conocidas y seguimientos', tier: 'paid', targetId: 'premium', premiumTab: 'meetings', icon: 'mic' },
        { id: 'trip', name: 'Viaje', oneLiner: 'Planes diarios, maleta, presupuesto y reservas', tier: 'paid', targetId: 'premium', premiumTab: 'trip', icon: 'plane' },
        { id: 'envelopes', name: 'Sobres', oneLiner: 'Sobres de presupuesto para cada parte del mes', tier: 'paid', targetId: 'premium', premiumTab: 'envelopes', icon: 'wallet' },
        { id: 'wellness', name: 'Bienestar', oneLiner: 'Respiración, sueño, movimiento y sonidos tranquilos', tier: 'paid', targetId: 'premium', premiumTab: 'wellness', icon: 'heart-pulse' },
        { id: 'greetings', name: 'Saludos', oneLiner: 'Cumpleaños, tarjetas e ideas de regalo, siempre a tiempo', tier: 'paid', targetId: 'premium', premiumTab: 'greetings', icon: 'gift' },
      ],
    },
    freeCore: {
      badge: 'Prueba de 7 días',
      sectionKicker: 'Todo incluido',
      planner: {
        title: 'Día, semana, mes, año — una página.',
        bullets: [
          'Tareas, metas, comidas con calorías y registro de agua (8 vasos)',
          'Notas, reflexión diaria y momentos destacados',
          'Evalúa tu día de Difícil a Genial: lluvia de flores en los buenos días',
          'Categorías, prioridades y etiquetas',
          'Un botón + flotante para añadir cualquier cosa',
        ],
      },
      mood: {
        title: 'Registra tu clima interior.',
        bullets: [
          '53 estados de ánimo y fuerza ajustable en un anillo ensō',
          'Páginas de mañana y noche en prosa o haiku',
          'Vistas de calendario, onda de reflexión, árbol y mundo',
          'Paisaje sonoro del clima opcional',
          'Registra tu ánimo desde un recordatorio o el widget',
        ],
      },
      reminders: {
        title: 'Recordatorios que saben dónde estás.',
        bullets: [
          'Por hora, por lugar (Casa, Trabajo, Gimnasio, Supermercado) o sin alerta',
          'Intensidad desde aviso discreto hasta pantalla completa',
          'Posponer 5, 10, 15 o 30 minutos y marcar como importante',
          'Los recordatorios borrados esperan 30 días en la papelera',
        ],
      },
      paperNotes: {
        title: 'Escribe en el papel que amas.',
        bullets: [
          '22 estilos: rayado, Cornell, puntos, cuadrícula, bloque legal, plano, pizarra, kraft y pergamino',
          'Fuentes, 21 tamaños, tintas y formato con deshacer/rehacer',
          'Paquetes de stickers y emojis',
          'Autoguardado y compartir texto desde cualquier app',
        ],
        swatchHint: 'Toca una muestra para cambiar el papel',
      },
      dashboard: {
        title: 'Tu día, de un vistazo.',
        bullets: [
          'Estado en vivo y contador de atención en cada tarjeta',
          'Búsqueda entre todos los módulos y secciones',
          'Tu lista diaria termina con "Todas las tareas completadas hoy"',
        ],
      },
    },
    premium: {
      h2: 'Todas tus herramientas en un solo lugar.',
      sub: 'Todos los módulos para planificar, escribir, viajar, organizar tu hogar, dinero y bienestar. Pruébalo todo gratis 7 días, sin tarjeta.',
      customThemeTitle: 'Tema personalizado',
      customThemeSub: 'Tus propios colores, fuentes y texturas — incluidos en tu prueba y plan.',
      tabs: [
        {
          id: 'inventory',
          label: 'Inventario',
          headline: 'Sabe qué tienes y dónde está.',
          highlights: [
            '12 secciones: garantías, mantenimiento, prestados y objetos de valor',
            'Alertas de caducidad y garantía antes de que venzan',
            'Stock que rellena tu lista de la compra',
            'Mapa por ubicación en casa',
          ],
        },
        {
          id: 'meetings',
          label: 'Reuniones y Conferencias',
          headline: 'Reuniones que terminan en acción.',
          highlights: [
            'Agenda, notas, decisiones, acciones y participantes',
            'Modo de reunión a pantalla completa y plantillas',
            'Conferencias: sesiones, tu plan, contactos e ideas',
          ],
        },
        {
          id: 'trip',
          label: 'Viaje',
          headline: 'Empaca ligero. Planifica bien.',
          highlights: [
            'Itinerario día a día con horarios y direcciones',
            'Lista de equipaje Packwise por maleta y clima',
            'Presupuesto, reservas y fotos sin conexión',
          ],
        },
        {
          id: 'envelopes',
          label: 'Sobres',
          headline: 'Dinero consciente al estilo japonés.',
          highlights: [
            'Divide ingresos en 8 sobres (4 gasto, 4 ahorro e inversión)',
            'Pilares Kakeibo, Arigato, Kaizen, Mottainai y Dan-sha-ri',
            'Gráficos de floración de asignación',
            'Calculadora de libertad basada en la regla del 4%',
          ],
        },
        {
          id: 'wellness',
          label: 'Bienestar',
          headline: 'Un día en calma, respiración a respiración.',
          highlights: [
            'Siete pilares, incluyendo yoga amigable con TDAH y sueño',
            'Respiraciones Calm 4·6, Box y 4·7·8',
            'Mezclas de aves, río y noche',
            'Informe semanal sereno',
          ],
        },
        {
          id: 'greetings',
          label: 'Saludos',
          headline: 'No vuelvas a olvidar un cumpleaños.',
          highlights: [
            'Tarjetas diseñadas: Confetti, Bloom, Starry, Lights y Ribbon',
            'Ideas de mensaje: cálido, divertido, corto o formal',
            'Comparte por WhatsApp, correo, SMS o Telegram',
          ],
        },
      ],
    },
    privacy: {
      h2: 'Tu diario nunca sale de tu teléfono.',
      sub: 'No existe un servidor de ePaper Journal guardando tu vida. Tus entradas están cifradas en tu dispositivo y solo tú tienes las llaves.',
      diagramPhone: 'Tu teléfono',
      diagramVault: 'Base de datos cifrada local · Llave en hardware seguro',
      diagramNoCloud: 'Sin conexión a servidor',
      diagramServerSub: 'Sin nube guardando tus entradas',
      cards: [
        { title: 'Base cifrada', body: 'Tus entradas viven en una base cifrada. La llave permanece en el hardware seguro del teléfono.' },
        { title: 'Bloqueo de app', body: 'PIN de 4 dígitos, huella, rostro o bloqueo del teléfono, con autobloqueo inmediato hasta 15 minutos.' },
        { title: 'Clave de recuperación', body: 'Una clave personal abre tu diario en un teléfono nuevo. Nadie más la tiene, ni siquiera nosotros.' },
        { title: 'Copias cifradas diarias', body: 'Siete días de copias automáticas cifradas en tu teléfono, además de exportación y restauración.' },
        { title: 'Oculto en recientes', body: 'Tu diario se difumina al cambiar de app. Con PIN, el widget muestra solo contadores.' },
        { title: 'Sin rastreo', body: 'Sin cookies, sin analíticas, sin rastreadores de anuncios. Los reportes de fallos no incluyen tu contenido, correo ni IP.' },
      ],
      honesty: 'Como no hay servidor, no podemos recuperar un diario perdido sin tu clave de recuperación. Guárdala en un lugar seguro.',
      policyLink: 'Leer la Política de Privacidad',
    },
    delight: {
      h2: 'Pequeñas alegrías que te acompañan.',
      streakTitle: 'Árbol de racha',
      streakSub: 'Una semilla se vuelve brote, árbol joven y árbol completo según crece tu racha (1, 3 y 7 días).',
      showerTitle: 'Lluvia de flores',
      showerSub: 'Caen pétalos cuando registras un día alegre. En días difíciles recibes una nota amable.',
      showerBtn: 'Celebrar un buen día',
      soundsTitle: 'Sonidos de calma',
      soundsSub: 'Paso de página, campana de bienestar y brisa de río. Toca para escuchar — nunca suena solo.',
    },
    customize: {
      h2: 'Hecho a tu medida.',
      sub: 'Diez temas integrados más el creador de temas — incluidos en la prueba de 7 días y en cada plan. Toca un tema para ver el diario adaptarse.',
      themesLabel: 'Elige un tema',
      details: [
        { title: 'Idiomas', body: 'English, Español y 日本語. Toda la app sigue tu elección.' },
        { title: '47 divisas', body: 'La moneda inicial viene de tu región y puedes convertir o cambiar etiquetas.' },
        { title: 'Accesibilidad', body: 'Tema Alto Contraste con la fuente Atkinson Hyperlegible, tamaño ajustable y Reducir Movimiento.' },
        { title: 'Tu menú, a tu manera', body: 'Oculta los módulos que no uses del menú y barra inferior.' },
      ],
    },
    steps: {
      h2: 'De la instalación a tu primera página.',
      items: [
        { num: '1', title: 'Instala y crea tu cuenta', body: 'Define tu contraseña y PIN en un minuto.' },
        { num: '2', title: 'Guarda tu clave de recuperación', body: 'Es la única forma de abrir tu diario en un teléfono nuevo.' },
        { num: '3', title: 'Empieza tu primera página', body: 'Los datos de ejemplo muestran cada módulo y puedes borrarlos cuando quieras.' },
      ],
    },
    extras: {
      h2: 'Detalles pensados para tu día.',
      sub: 'Atajos discretos integrados en tu teléfono.',
      items: [
        { title: 'Widget "Hoy"', body: 'Tareas de hoy y botones rápidos de ánimo. Con PIN muestra solo contadores.' },
        { title: 'Atajos en el icono', body: '"Escribir una nota" y acciones rápidas desde el inicio.' },
        { title: 'Compartir a ePaper Journal', body: 'Envía texto desde cualquier app directo a una Nota en papel.' },
        { title: 'Notificaciones tranquilas', body: 'Avisos de tareas, recordatorio diario y pausa nocturna de ánimo.' },
      ],
    },
    pricing: {
      h2: 'Planes de pago simples. Prueba gratis 7 días.',
      monthly: {
        name: 'Plan Mensual',
        price: '$4.99',
        period: '/ mes · en Google Play',
        features: [
          'Prueba gratuita completa de 7 días sin tarjeta',
          'Los 11 módulos desbloqueados (Agenda, Ánimo, Notas, Inventario, Viajes y más)',
          '22 estilos de papel y creador de tema personalizado',
          'Copias cifradas locales y exportación JSON',
          'Flexible mes a mes · cancela cuando quieras',
        ],
        cta: 'Probar 7 días gratis',
      },
      yearly: {
        badge: 'Popular',
        name: 'Plan Anual',
        price: '$29.99',
        period: '/ año · ahorra 50%',
        features: [
          'Prueba gratuita completa de 7 días sin tarjeta',
          'Los 11 módulos desbloqueados (Agenda, Ánimo, Notas, Inventario, Viajes y más)',
          '22 estilos de papel y creador de tema personalizado',
          'Copias cifradas locales y exportación JSON',
          'Cancela cuando quieras en Google Play',
        ],
        cta: 'Probar 7 días gratis',
      },
      lifetime: {
        badge: 'Mejor valor',
        name: 'Acceso de por vida',
        price: '$59.99',
        period: 'pago único · para siempre',
        features: [
          'Prueba gratuita completa de 7 días sin tarjeta',
          'Los 11 módulos desbloqueados (Agenda, Ánimo, Notas, Inventario, Viajes y más)',
          '22 estilos de papel y creador de tema personalizado',
          'Copias cifradas locales y exportación JSON',
          'Pago único, nunca se renueva',
        ],
        cta: 'Probar 7 días gratis',
      },
      note: 'Todas las herramientas y módulos son funciones de pago. Cada usuario nuevo tiene 7 días de prueba gratis sin tarjeta y sin renovación automática. Una compra Mensual, Anual o De por vida en Google Play cubre cada cuenta en tu teléfono.',
    },
    faq: {
      h2: 'Preguntas frecuentes',
      items: [
        {
          q: 'What is ePaper Journal?',
          a: 'A daily journaling app that keeps your whole day in one private place: Planner, Meeting and Conference notes, Trip plans, Mood tracking, an Expense Tracker with Japanese-style 5-pillar envelopes, 7 Wellness Pillars, and Paper Notes decorated with stickers, emoji and themes.',
        },
        {
          q: 'Which devices are supported?',
          a: 'Android [8.0] and above on phones and tablets. Check the Google Play listing for compatibility.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes. Your journal is stored on your device, so you can write, plan and log without internet. You need a connection only for sign-in, purchase checks and optional backup.',
        },
        {
          q: 'Which languages are supported?',
          a: 'English –EN, Spanish-ES, Japan -JP',
        },
        {
          q: 'What can I do in Planner, Meeting, Conference and Trip?',
          a: 'Plan your day and tasks, capture agendas, notes and action items for meetings and conferences, and organise trips with itineraries, packing lists and travel notes.',
        },
        {
          q: 'How does Mood tracking work?',
          a: 'Log how you feel with a quick mood, optional tags and a short note, then review patterns over days, weeks and months. It is for self-reflection, not diagnosis.',
        },
        {
          q: 'What are the 5-pillar envelopes in the Expense Tracker?',
          a: 'A Japanese-inspired budgeting style where your money is divided into five envelopes, or pillars, and each expense is recorded against one of them so you can see what is left. The five pillars are Kakeibo, Arigato, Kaizen, Mottainai, and Dan-sha-ri. You enter expenses yourself; the app never connects to your bank.',
        },
        {
          q: 'What are the 7 Wellness Pillars?',
          a: 'Seven areas of everyday well-being that you check in on daily or weekly. The seven pillars are Mindful Breathing, Mindful Walking, Physical Exercise, ADHD-Friendly Yoga, Mindfulness & Journaling, Sleep & Recovery, and Meditation.',
        },
        {
          q: 'What can I do with Paper Notes?',
          a: 'Write free-form notes and decorate them with stickers, emoji and themes to make your journal feel like real paper.',
        },
        {
          q: 'How does the 7-day free trial work?',
          a: 'You get full Premium access for 7 days at no charge. Cancel at least 24 hours before it ends to avoid being billed. If you do nothing, the Yearly plan starts automatically.',
        },
        {
          q: 'Will I be charged during the trial?',
          a: 'No. Your first charge happens only when the trial ends, and Google Play sends you a receipt.',
        },
        {
          q: 'How do I cancel the trial or subscription?',
          a: 'Google Play Store > Payments & subscriptions > Subscriptions > ePaper Journal > Cancel. Uninstalling the app does not cancel it.',
        },
        {
          q: 'What is the difference between Yearly and Lifetime?',
          a: 'Yearly renews every 12 months until you cancel. Lifetime is a single payment with no renewals and includes all Premium features and future Premium updates.',
        },
        {
          q: 'What happens to my journal if my subscription ends?',
          a: 'Nothing is deleted. You keep access to your entries and can export everything at any time. [Confirm which Premium modules become view-only.]',
        },
        {
          q: 'Can I get a refund?',
          a: 'Refunds are handled by Google Play under its policy. If you were charged by mistake, contact us promptly at support@[yourdomain].com and we will help.',
        },
        {
          q: 'I paid but Premium is not unlocked. What do I do?',
          a: 'Open Settings > Restore Purchases while signed in with the Google account that paid. If it persists, email support with your Google order ID.',
        },
        {
          q: 'How do I export my journal?',
          a: 'Settings > Export. Choose a Summary (an overview of a period, such as a week or month, with highlights, mood trends and expense totals) or History (your full entries with dates), select the modules and date range, then pick a format [PDF, CSV, TXT]. Save the file or send it with the Android share sheet.',
        },
        {
          q: 'Can I protect my exported file?',
          a: 'Yes, you can add a password. Exports are created on your device and we never receive a copy.',
        },
        {
          q: 'How do I back up and restore my journal?',
          a: 'Turn on Backup in Settings > Backup. To restore, sign in on your new device and tap Restore. [Adjust to your real backup method.]',
        },
        {
          q: 'Do you sell my data?',
          a: 'Never.',
        },
        {
          q: 'Can you read my journal?',
          a: 'Your entries are stored on your device and we do not read them. [Keep only if true.]',
        },
        {
          q: 'Is my mood, wellness and expense data private?',
          a: 'Yes. It is never sold, never used for advertising and never included in analytics. See Part 1.',
        },
        {
          q: 'Do you store my card details?',
          a: 'No. Google Play handles all payments.',
        },
        {
          q: 'Can I lock the app?',
          a: 'Yes. Use a PIN or your fingerprint or face unlock in Settings > Security.',
        },
        {
          q: 'Do you show ads or track me across other apps?',
          a: 'No third-party ads and no cross-app tracking.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Settings > Account > Delete Account, or use our web form at [https://epaperjournal.com/delete-account]. Details in Part 5.',
        },
        {
          q: 'Is the app safe for kids?',
          a: 'The app is intended for people aged 13 and over.',
        },
        {
          q: 'Is ePaper Journal medical or financial advice?',
          a: 'No. It is a personal journaling tool. It does not diagnose, treat or replace professional care, and it does not give financial advice. See Part 8.',
        },
        {
          q: 'What if I am struggling?',
          a: 'If you feel unsafe or in crisis, contact your local emergency number or a crisis line right away. The app shows [country-specific helplines] in Settings > Help.',
        },
        {
          q: 'My entries are missing after changing phones.',
          a: 'Restore from your backup, or import an export file. If you had no backup, local data cannot be recovered after uninstalling.',
        },
        {
          q: 'The app crashed.',
          a: 'Update to the latest version. You can send a crash report from Settings > Help. Reports contain no journal content.',
        },
        {
          q: 'How do I contact support?',
          a: 'admin@entrust-us.com, typically answered within [24–48 hours].',
        },
      ],
    },
    finalCta: {
      h2: 'Empieza tu primera página hoy.',
      sub: 'Todos los módulos incluidos · Prueba gratis 7 días, sin tarjeta.',
      qrCaption: 'Escanea con tu teléfono para abrir Google Play',
    },
    footer: {
      tagline: 'Privada por diseño.',
      product: 'Producto',
      legal: 'Legal',
      support: 'Soporte',
      privacyPolicy: 'Política de Privacidad',
      terms: 'Términos',
      cookiePolicy: 'Política de Cookies',
      accountDeletion: 'Eliminación de cuenta',
      help: 'Ayuda',
      madeWith: 'Hecho para días en calma',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      features: '機能',
      premium: '特長',
      privacy: 'セキュリティ',
      pricing: '料金',
      faq: 'よくある質問',
      cta: 'Google Playで入手',
    },
    hero: {
      eyebrow: 'プランナー · 日記 · ライフオーガナイザー',
      h1: '暮らしのすべてを紙のように、設計からプライベートに。',
      sub: '予定、気分、ノート、リマインダーをひとつに。すべてのデータは端末内で暗号化されて保存されます。クラウドなし、広告なし、追跡なし。',
      secondaryCta: 'すべての機能を見る',
      micro: '全機能を収録 · カード不要で7日間無料お試し',
      playTop: '手に入れよう',
      playMain: 'Google Play',
    },
    trust: [
      '端末内で暗号化',
      'クラウド・アカウントサーバーなし',
      '広告・トラッカーなし',
      'English · Español · 日本語',
      '7日間無料・カード不要',
    ],
    overview: {
      h2: '11の穏やかな道具を、ワンタップで。',
      intro: 'ダッシュボードからすべてのモジュールを一目で確認できます。期限や注目項目、継続ツリーを見ながらすぐに開けます。',
      freeLabel: '7日間無料',
      premiumLabel: '収録',
      modules: [
        { id: 'dashboard', name: 'ダッシュボード', oneLiner: '全体像、横断検索、育つ継続ツリー', tier: 'paid', targetId: 'deep-dashboard', icon: 'layout-grid' },
        { id: 'planner', name: 'プランナー', oneLiner: '日・週・月・年を1ページで管理', tier: 'paid', targetId: 'deep-planner', icon: 'calendar-days' },
        { id: 'mood', name: 'Mood', oneLiner: '53の気分、朝晩のページ、俳句記録', tier: 'paid', targetId: 'deep-mood', icon: 'sun' },
        { id: 'reminder', name: 'リマインダー', oneLiner: '時間や場所で通知、スヌーズ、30日ゴミ箱', tier: 'paid', targetId: 'deep-reminders', icon: 'bell' },
        { id: 'paper-notes', name: 'ペーパーノート', oneLiner: '22種類の紙、インク、フォント、ステッカー', tier: 'paid', targetId: 'deep-paper-notes', icon: 'notebook-pen' },
        { id: 'inventory', name: '持ち物管理', oneLiner: '所有物、場所、期限や保証を一元管理', tier: 'paid', targetId: 'premium', premiumTab: 'inventory', icon: 'package' },
        { id: 'meetings', name: '会議', oneLiner: '議題、メモ、決定事項、アクション項目', tier: 'paid', targetId: 'premium', premiumTab: 'meetings', icon: 'users' },
        { id: 'conferences', name: 'カンファレンス', oneLiner: 'セッション、計画、出会い、フォローアップ', tier: 'paid', targetId: 'premium', premiumTab: 'meetings', icon: 'mic' },
        { id: 'trip', name: '旅行', oneLiner: '日程表、持ち物リスト、予算、予約管理', tier: 'paid', targetId: 'premium', premiumTab: 'trip', icon: 'plane' },
        { id: 'envelopes', name: '封筒家計簿', oneLiner: '家計簿の知恵を活かした8つの封筒予算', tier: 'paid', targetId: 'premium', premiumTab: 'envelopes', icon: 'wallet' },
        { id: 'wellness', name: 'ウェルネス', oneLiner: '呼吸、睡眠、ヨガ、静かな環境音', tier: 'paid', targetId: 'premium', premiumTab: 'wellness', icon: 'heart-pulse' },
        { id: 'greetings', name: 'お祝い・挨拶', oneLiner: '誕生日、カード、贈り物アイデアを記録', tier: 'paid', targetId: 'premium', premiumTab: 'greetings', icon: 'gift' },
      ],
    },
    freeCore: {
      badge: '7日間無料お試し',
      sectionKicker: '全機能収録',
      planner: {
        title: '日・週・月・年を、ひとつのページに。',
        bullets: [
          'タスク、目標、食事とカロリー、水分記録（8杯）',
          'メモ、一日のふりかえり、ハイライト',
          '気分評価：良い日には花びら、つらい日には優しい一言',
          'カテゴリ、優先度、タグ',
          '何でも追加できる + ボタン',
        ],
      },
      mood: {
        title: '心の天気を見つめる。',
        bullets: [
          '53種類の気分と円相（ensō）リングで強さを記録',
          '朝と夜のページを文章または俳句で',
          'カレンダー、振り返り波形、ツリー、ワールド表示',
          '穏やかな天気サウンドスケープ',
          '通知やホームウィジェットからすぐ記録',
        ],
      },
      reminders: {
        title: '場所も知っているリマインダー。',
        bullets: [
          '時間、場所（自宅・職場・ジム・スーパー）、通知なし',
          '静かなバナーから全画面まで選べる通知強度',
          '5・10・15・30分のスヌーズと重要マーク',
          '削除後も30日間はゴミ箱に保管',
        ],
      },
      paperNotes: {
        title: '好きな紙に、好きなインクで書く。',
        bullets: [
          '22種類の紙：コーネル、罫線、ドット、方眼、設計図、黒板、クラフト、羊皮紙など',
          'フォント、21サイズ、インク色、取り消し・やり直し',
          'ステッカーと絵文字パック',
          '自動保存と他アプリからのテキスト共有',
        ],
        swatchHint: '見本をタップして紙を切り替え',
      },
      dashboard: {
        title: '今日をひと目で。',
        bullets: [
          '各カードに現在の状況と件数を表示',
          'すべてのモジュールと項目を横断検索',
          '完了時には穏やかな達成メッセージ',
        ],
      },
    },
    premium: {
      h2: '暮らしの道具を、すべてひとつに。',
      sub: '住まい・仕事・旅・お金・健やかさの6モジュールもすべて収録。カード不要で全機能を7日間無料でお試しいただけます。',
      customThemeTitle: 'カスタムテーマ',
      customThemeSub: '色・フォント・質感を自由に調整できます（7日間お試し・有料プランに含まれます）。',
      tabs: [
        { id: 'inventory', label: '持ち物管理', headline: '何を持ち、どこにあるかを把握。', highlights: ['保証書・メンテナンス・貸し借りなど12項目', '期限切れ・保証期限のアラート', '在庫不足を買い物リストへ反映', '場所ごとの整理マップ'] },
        { id: 'meetings', label: '会議・カンファレンス', headline: '次の一歩が決まる会議に。', highlights: ['議題・メモ・決定事項・タスクを一元管理', '集中モードとテンプレート', 'カンファレンスのセッションと人脈記録'] },
        { id: 'trip', label: '旅行', headline: '身軽に荷造り、丁寧に計画。', highlights: ['日ごとの行程表', 'Packwise持ち物リスト', '予算・予約・写真をオフラインで管理'] },
        { id: 'envelopes', label: '封筒家計簿', headline: '日本の知恵で、穏やかなお金管理。', highlights: ['収入を8つの封筒へ配分（使う4・育てる4）', '家計簿・ありがとう・改善・もったいない・断捨離', 'アロケーションブルーム図', '4%ルールに基づく自由計算ツール'] },
        { id: 'wellness', label: 'ウェルネス', headline: 'ひと呼吸ずつ、穏やかな一日へ。', highlights: ['ADHDに配慮したヨガや睡眠を含む7つの柱', '呼吸法：Calm 4·6、Box、4·7·8', '鳥の声・川・夜の環境音ブレンド', '週次レポート'] },
        { id: 'greetings', label: 'お祝い・挨拶', headline: '大切な日を忘れない。', highlights: ['デザインカード（花、星空、リボンなど）', '温かい・楽しい・簡潔・丁寧な文例', 'メールやメッセージ共有、時差予約'] },
      ],
    },
    privacy: {
      h2: 'あなたの日記は、端末の外へ出ません。',
      sub: 'ePaper Journalにあなたの記録を預かるサーバーはありません。鍵を持つのはあなただけです。',
      diagramPhone: 'お使いのスマートフォン',
      diagramVault: '端末内暗号化データベース · ハードウェア鍵保護',
      diagramNoCloud: 'サーバー接続なし',
      diagramServerSub: 'クラウド保存はありません',
      cards: [
        { title: '暗号化データベース', body: '記録は暗号化データベースに保存され、鍵は端末の安全な領域に保管されます。' },
        { title: 'アプリロック', body: '4桁PIN、指紋、顔認証、即時〜15分の自動ロック。' },
        { title: 'リカバリーキー', body: '新しい端末への復元はあなたのキーのみで行えます。開発者も閲覧できません。' },
        { title: '毎日の暗号化バックアップ', body: '端末内に7日間の自動バックアップを保存。いつでも書き出し・復元できます。' },
        { title: 'タスク切り替えで非表示', body: 'アプリ切替時はぼかし表示。PIN設定時はウィジェットも件数のみ表示。' },
        { title: '追跡なし', body: 'Cookie・解析・広告トラッカーはありません。クラッシュ報告にも内容・メール・IPは含みません。' },
      ],
      honesty: 'サーバーがないため、リカバリーキーがない場合は復元できません。大切に保管してください。',
      policyLink: 'プライバシーポリシーを読む',
    },
    delight: {
      h2: '続けることが楽しみになる小さな工夫。',
      streakTitle: '継続ツリー',
      streakSub: '継続日数に合わせて、種から芽、若木、大きな木へと育ちます（1日・3日・7日）。',
      showerTitle: '花びらのシャワー',
      showerSub: '嬉しい日を記録すると花びらが舞い降ります。',
      showerBtn: '良い日をお祝いする',
      soundsTitle: '穏やかな音',
      soundsSub: '紙をめくる音、ベル、川のせせらぎ。自動再生はされません。',
    },
    customize: {
      h2: 'あなたらしく整える。',
      sub: '10種類のテーマとカスタムテーマ作成機能を7日間無料トライアルおよび有料プランで利用できます。タップして着せ替えてみてください。',
      themesLabel: 'テーマを選ぶ',
      details: [
        { title: '言語', body: '英語・スペイン語・日本語に対応。' },
        { title: '47の通貨', body: '地域に合わせて初期設定され、換算や表示変更が可能です。' },
        { title: 'アクセシビリティ', body: 'Atkinson Hyperlegible採用のハイコントラスト、文字サイズ調整、視差軽減。' },
        { title: 'メニューを自在に', body: '使わないモジュールを非表示にできます。' },
      ],
    },
    steps: {
      h2: '最初の1ページまでの3ステップ。',
      items: [
        { num: '1', title: 'インストールして作成', body: 'パスワードとPINを1分で設定します。' },
        { num: '2', title: 'リカバリーキーを保管', body: '機種変更時に日記を開くための唯一の鍵です。' },
        { num: '3', title: '最初のページを書く', body: 'サンプルデータで体験でき、いつでも消去できます。' },
      ],
    },
    extras: {
      h2: '毎日を支える便利な機能。',
      sub: '毎日に寄り添う小さなショートカット。',
      items: [
        { title: '「今日」ウィジェット', body: '今日のタスクとワンタップ気分記録。PIN時は件数のみ。' },
        { title: 'アプリアイコンのショートカット', body: '「メモを書く」などへ素早く移動。' },
        { title: '他アプリから共有', body: '選んだテキストを新しいペーパーノートへ直接送信。' },
        { title: 'やさしい通知', body: '期限通知、朝の予定確認、夜の気分チェックイン。' },
      ],
    },
    pricing: {
      h2: 'わかりやすい有料プラン。まずは7日間無料お試しから。',
      monthly: {
        name: '月額プラン',
        price: '¥680',
        period: '/ 月 · Google Play',
        features: [
          'カード不要で全機能を7日間無料お試し',
          '全11モジュール収録（プランナー・気分・ノート・持ち物・旅行など）',
          '22種類の紙質感とカスタムテーマ作成',
          '暗号化バックアップとJSON書き出し',
          'いつでもGoogle Playで解約可能',
        ],
        cta: '7日間無料で試す',
      },
      yearly: {
        badge: '人気',
        name: '年額プラン',
        price: '¥3,800',
        period: '/ 年 · 約53%お得',
        features: [
          'カード不要で全機能を7日間無料お試し',
          '全11モジュール収録（プランナー・気分・ノート・持ち物・旅行など）',
          '22種類の紙質感とカスタムテーマ作成',
          '暗号化バックアップとJSON書き出し',
          'いつでもGoogle Playで解約可能',
        ],
        cta: '7日間無料で試す',
      },
      lifetime: {
        badge: 'おすすめ',
        name: '買い切りプラン',
        price: '¥7,800',
        period: '一度きり · 永久アクセス',
        features: [
          'カード不要で全機能を7日間無料お試し',
          '全11モジュール収録（プランナー・気分・ノート・持ち物・旅行など）',
          '22種類の紙質感とカスタムテーマ作成',
          '暗号化バックアップとJSON書き出し',
          '一度の支払いで更新なし',
        ],
        cta: '7日間無料で試す',
      },
      note: 'すべてのツールとモジュールは有料機能です。7日間無料お試しはカード不要・自動更新なし。月額・年額・買い切りプランのGoogle Playでのご購入は端末内のすべてのアカウントに適用されます。',
    },
    faq: {
      h2: 'よくある質問',
      items: [
        {
          q: 'What is ePaper Journal?',
          a: 'A daily journaling app that keeps your whole day in one private place: Planner, Meeting and Conference notes, Trip plans, Mood tracking, an Expense Tracker with Japanese-style 5-pillar envelopes, 7 Wellness Pillars, and Paper Notes decorated with stickers, emoji and themes.',
        },
        {
          q: 'Which devices are supported?',
          a: 'Android [8.0] and above on phones and tablets. Check the Google Play listing for compatibility.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes. Your journal is stored on your device, so you can write, plan and log without internet. You need a connection only for sign-in, purchase checks and optional backup.',
        },
        {
          q: 'Which languages are supported?',
          a: 'English –EN, Spanish-ES, Japan -JP',
        },
        {
          q: 'What can I do in Planner, Meeting, Conference and Trip?',
          a: 'Plan your day and tasks, capture agendas, notes and action items for meetings and conferences, and organise trips with itineraries, packing lists and travel notes.',
        },
        {
          q: 'How does Mood tracking work?',
          a: 'Log how you feel with a quick mood, optional tags and a short note, then review patterns over days, weeks and months. It is for self-reflection, not diagnosis.',
        },
        {
          q: 'What are the 5-pillar envelopes in the Expense Tracker?',
          a: 'A Japanese-inspired budgeting style where your money is divided into five envelopes, or pillars, and each expense is recorded against one of them so you can see what is left. The five pillars are Kakeibo, Arigato, Kaizen, Mottainai, and Dan-sha-ri. You enter expenses yourself; the app never connects to your bank.',
        },
        {
          q: 'What are the 7 Wellness Pillars?',
          a: 'Seven areas of everyday well-being that you check in on daily or weekly. The seven pillars are Mindful Breathing, Mindful Walking, Physical Exercise, ADHD-Friendly Yoga, Mindfulness & Journaling, Sleep & Recovery, and Meditation.',
        },
        {
          q: 'What can I do with Paper Notes?',
          a: 'Write free-form notes and decorate them with stickers, emoji and themes to make your journal feel like real paper.',
        },
        {
          q: 'How does the 7-day free trial work?',
          a: 'You get full Premium access for 7 days at no charge. Cancel at least 24 hours before it ends to avoid being billed. If you do nothing, the Yearly plan starts automatically.',
        },
        {
          q: 'Will I be charged during the trial?',
          a: 'No. Your first charge happens only when the trial ends, and Google Play sends you a receipt.',
        },
        {
          q: 'How do I cancel the trial or subscription?',
          a: 'Google Play Store > Payments & subscriptions > Subscriptions > ePaper Journal > Cancel. Uninstalling the app does not cancel it.',
        },
        {
          q: 'What is the difference between Yearly and Lifetime?',
          a: 'Yearly renews every 12 months until you cancel. Lifetime is a single payment with no renewals and includes all Premium features and future Premium updates.',
        },
        {
          q: 'What happens to my journal if my subscription ends?',
          a: 'Nothing is deleted. You keep access to your entries and can export everything at any time. [Confirm which Premium modules become view-only.]',
        },
        {
          q: 'Can I get a refund?',
          a: 'Refunds are handled by Google Play under its policy. If you were charged by mistake, contact us promptly at support@[yourdomain].com and we will help.',
        },
        {
          q: 'I paid but Premium is not unlocked. What do I do?',
          a: 'Open Settings > Restore Purchases while signed in with the Google account that paid. If it persists, email support with your Google order ID.',
        },
        {
          q: 'How do I export my journal?',
          a: 'Settings > Export. Choose a Summary (an overview of a period, such as a week or month, with highlights, mood trends and expense totals) or History (your full entries with dates), select the modules and date range, then pick a format [PDF, CSV, TXT]. Save the file or send it with the Android share sheet.',
        },
        {
          q: 'Can I protect my exported file?',
          a: 'Yes, you can add a password. Exports are created on your device and we never receive a copy.',
        },
        {
          q: 'How do I back up and restore my journal?',
          a: 'Turn on Backup in Settings > Backup. To restore, sign in on your new device and tap Restore. [Adjust to your real backup method.]',
        },
        {
          q: 'Do you sell my data?',
          a: 'Never.',
        },
        {
          q: 'Can you read my journal?',
          a: 'Your entries are stored on your device and we do not read them. [Keep only if true.]',
        },
        {
          q: 'Is my mood, wellness and expense data private?',
          a: 'Yes. It is never sold, never used for advertising and never included in analytics. See Part 1.',
        },
        {
          q: 'Do you store my card details?',
          a: 'No. Google Play handles all payments.',
        },
        {
          q: 'Can I lock the app?',
          a: 'Yes. Use a PIN or your fingerprint or face unlock in Settings > Security.',
        },
        {
          q: 'Do you show ads or track me across other apps?',
          a: 'No third-party ads and no cross-app tracking.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Settings > Account > Delete Account, or use our web form at [https://epaperjournal.com/delete-account]. Details in Part 5.',
        },
        {
          q: 'Is the app safe for kids?',
          a: 'The app is intended for people aged 13 and over.',
        },
        {
          q: 'Is ePaper Journal medical or financial advice?',
          a: 'No. It is a personal journaling tool. It does not diagnose, treat or replace professional care, and it does not give financial advice. See Part 8.',
        },
        {
          q: 'What if I am struggling?',
          a: 'If you feel unsafe or in crisis, contact your local emergency number or a crisis line right away. The app shows [country-specific helplines] in Settings > Help.',
        },
        {
          q: 'My entries are missing after changing phones.',
          a: 'Restore from your backup, or import an export file. If you had no backup, local data cannot be recovered after uninstalling.',
        },
        {
          q: 'The app crashed.',
          a: 'Update to the latest version. You can send a crash report from Settings > Help. Reports contain no journal content.',
        },
        {
          q: 'How do I contact support?',
          a: 'admin@entrust-us.com, typically answered within [24–48 hours].',
        },
      ],
    },
    finalCta: {
      h2: '今日から、最初の1ページを。',
      sub: '全機能収録。カード不要で7日間無料お試し。',
      qrCaption: 'スマートフォンで読み取ってGoogle Playを開く',
    },
    footer: {
      tagline: '設計からプライベート。',
      product: '製品',
      legal: '法務',
      support: 'サポート',
      privacyPolicy: 'プライバシーポリシー',
      terms: '利用規約',
      cookiePolicy: 'Cookieポリシー',
      accountDeletion: 'アカウント削除',
      help: 'ヘルプ',
      madeWith: '穏やかな日々のために',
    },
  },
};

export interface LegalDoc {
  title: string;
  body: string[];
}

export type LegalDocId =
  | 'privacy'
  | 'deletion'
  | 'subscription-terms'
  | 'data-security'
  | 'data-safety';

export const LOCALIZED_LEGAL_DOCS: Record<Lang, Record<LegalDocId, LegalDoc>> = {
  en: {
    privacy: {
      title: 'Privacy Policy',
      body: [

        '**Effective date:** 24 December 2026 | **Version:** 1.0',
        '**Who we are.** ePaper Journal (“we”, “us”, “our”) is operated by Entrust Software Development India (A division of ESDI Software Development LLP), A506, One World Capital, Rajpath Rangoli Road, Ahmedabad, India, 380054. For privacy questions contact our Privacy Contact: admin@entrust-us.com. Data Protection Officer: dpo@entrust-us.com',
        '**Our privacy promise.** Your journal belongs to you and always. Every entry you write stays on your device. We don\'t read it, we don\'t access it, and we never will. We will never sell your personal data. Period. We collect only the minimum information needed to keep the daily journaling app running — nothing more, nothing less.',
        '### 1. Information we collect',
        '**a) Information you give us**',
        '• Account details: email address, display name and sign-in method (email or Google Sign-In). We never see your Google password.',
        '• Journal content you create: Planner tasks, Meeting and Conference notes, Trip plans, Mood logs, Expense Tracker and envelope entries, 7 Wellness Pillars check-ins, Paper Notes, and your choice of stickers, emoji and themes.',
        '• Attachments you add, such as photos or files.',
        '• Support messages and feedback you send us.',
        '**Your journal content stays on your device — unless you choose to turn on backup or sync.**',
        '• If you do enable backup or sync, your entries are uploaded in encrypted form. They are encrypted with a key that only you hold, so even we cannot read them. And on our servers, your data remains encrypted at rest — protected whether it\'s stored, transferred, or waiting to sync back to your device.',
        '• You stay in control: backup and sync are off by default, and you can turn them off at any time.',
        '**b) Information collected automatically**',
        '• Device and app information: device model, Android version, app version, language, and a random app-instance identifier used for crash reports and fraud prevention.',
        '• Usage information at feature level, for example “opened Mood” or “created an export”. We never collect the text of your entries for analytics.',
        '• Approximate location (country level) from your network address, used for regional pricing, tax and compliance. We do not track your movements.',
        '• Crash and performance logs.',
        '**c) Information from optional permissions you grant**',
        '• Calendar: only if you choose to import meetings and conferences into the Planner.',
        '• Photos and camera: only for the attachments you select (we use the Android photo picker where possible).',
        '• Location: only if you choose to tag a place on a Trip entry. [Remove if not offered.]',
        '• Notifications: only for reminders you set.',
        '**d) Purchase information**',
        '• Payments are processed entirely by Google Play. We do not receive or store your card number, bank details or Google payment credentials. We receive a purchase token, product ID (Yearly, Lifetime), trial status, purchase and expiry dates and renewal state, so we can unlock premium features.',
        '**e) Exports**',
        '• When you export your journal by summary or history, the file is created on your device and goes only where you send it. We do not receive a copy.',
        '**Sensitive information. **',
        '• Mood logs, wellness check-ins and expense entries can be sensitive. We use them only to provide the features to you. We do not use them for advertising, do not sell or share them, and do not use them to make decisions about you, such as for credit, insurance or employment. Where the law requires explicit consent for health-related data, we ask for it before you first use Mood or the 7 Wellness Pillars, and you can withdraw it at any time by turning the feature off and deleting the data.',
        '**What we do not collect: **',
        'Bank logins or card numbers (the app does not connect to bank accounts), contacts, SMS, call logs, microphone recordings, precise GPS tracking, or advertising ID.',
        '### 2. How we use your information',
        '• To provide the app and its modules, and to store and display your journal.',
        '• To manage your free trial, subscription or lifetime access and restore purchases on new devices.',
        '• To back up and restore your journal, if you turn backup on.',
        '• To keep the app secure, detect fraud and abuse, and fix bugs.',
        '• To improve features and performance using aggregated usage data.',
        '• To respond to support requests.',
        '• To send service messages (receipts, security notices, policy changes). Marketing messages are sent only if you opt in, and you can opt out at any time.',
        '• To comply with legal obligations.',
        '### 3. Legal bases (GDPR / UK GDPR)',
        '**Legal bases for processing (GDPR / UK GDPR)**',
        'We only process your data when we have a valid legal reason to do so. Here\'s what those reasons are, and when we rely on each:',
        '• **Contract** : when we need to process data to provide the service you\'ve asked for, such as running your journal and syncing your entries if you\'ve enabled it.',
        '• **Legitimate interests** : when we have a genuine reason that doesn\'t override your rights, such as keeping the app secure, reviewing aggregated analytics, and improving how it works. We\'ve balanced these interests against your privacy, and you can object at any time.',
        '• **Consent** : when you\'ve given us clear permission, such as for health-related data like mood and wellness, optional permissions, notifications, and marketing. You can withdraw consent at any time, and it\'s as easy to say no as yes.',
        '• **Legal obligation** : when the law requires us to process data, such as for tax and accounting records.',
        '### 4. Sharing of information',
        'We do not sell your personal data and do not share it for advertising. We share data only with:',
        '• **Google Play / Google services**: billing, sign-in, app distribution and, if you choose, authorized Google Drive backup.',
        '• **Service providers** acting on our instructions: cloud hosting ([provider]), analytics ([e.g., Firebase Analytics]), crash reporting ([e.g., Firebase Crashlytics]) and customer-support tools ([provider]). They are bound by data-processing agreements and never receive your journal text.',
        '• **Legal and safety: **authorities when legally required, or to protect rights, safety and security.',
        '• **Business transfers:** in a merger or acquisition, with notice to you and the same privacy protections.',
        'We never share your data with advertisers, data brokers, employers or insurers. Anything you export or share through the Android share PDF/Image is your choice and goes to the app or person you select.',
        '### 5. Data retention',
        '• Journal content on your device: until you delete it or uninstall the app.',
        '• Account data and encrypted backups: kept while your account is active, then deleted within 30 days of your deletion request (see Part 5).',
        '• Purchase and tax records: kept as long as the law requires (commonly up to [7] years).',
        '• Analytics data: [14–26] months, then deleted or anonymised.',
        '• Crash logs: up to [90] days.',
        '• Support emails: up to [24] months after resolution.',
        '• Encrypted backup copies: overwritten within [45] days.',
        '### 6. International transfers',
        '• Your data may be processed in countries other than your own, including [India, United States, EU]. Where required, we use safeguards such as Standard Contractual Clauses and equivalent mechanisms.',
        '### 7. Your rights',
        '• Depending on where you live you may have the right to access, correct, delete, restrict or object to processing, port your data, withdraw consent, and complain to your regulator. Use the in-app tools (Settings > Privacy, including Export and Erase) or email admin@entrust-us.com. We respond within 30 days (or sooner where law requires). We never discriminate against you for exercising your rights.',
        '**Your rights by region**',
        '• Wherever you live, you have meaningful control over your data. Here\'s how your rights work in each region, and how to exercise them.',
        '• **EU / UK / EEA (GDPR / UK GDPR):** You have the right to access, correct, delete, and port your data, and to object to or restrict certain processing. If you believe we\'ve handled your data improperly, you may complain to your local data protection authority and to us first, if you\'d prefer.',
        '• **California (CCPA / CPRA):** We do not sell or share your personal information as defined by California law. You can request to know what we hold, ask us to delete it, or ask us to correct it.',
        '• **Washington and other US states with consumer health data laws**: We collect mood and wellness data only with your consent, we never sell it, and you can access or delete it at any time.',
        '• **India (DPDP Act, 2023):** You may access, correct, and erase your data, nominate a representative to act on your behalf, and raise a grievance with our Grievance Officer at dpo@entrust-us.com. We process your data on the basis of your consent and the legitimate uses permitted by the Act.',
        '• **Brazil (LGPD), Canada (PIPEDA), Australia (Privacy Act), Singapore (PDPA), South Africa (POPIA):** Equivalent rights are honoured through the same channels, the same requests, the same process, the same commitments.',
        '### 8. Children’s privacy',
        '• ePaper Journal is not directed at children under 13 (or under 16 where local law requires). We do not knowingly collect their data. If you believe a child has given us data, contact us and we will delete it promptly.',
        '### 9. Permissions the app requests',
        '• **Internet / network state**: for sign-in, purchase checks and optional backup.',
        '• Notifications (Android 13+): optional, for the reminders you set.',
        '• **Calendar, photos or camera, location**: optional and requested only when you use the matching feature. The app works without them.',
        '• **Biometrics**: optional app lock using your device fingerprint or face unlock. We never receive your biometric data; the Android system handles it. [Adjust to your real permissions list.]',
        '### 10. Cookies and similar technologies',
        'The app uses local storage and device identifiers needed for sign-in, settings and security. Our website uses [essential cookies and, with consent, analytics cookies].',
        '### 11. Security',
        'We use the safeguards described in Part 3. No system is perfectly secure, but we work continuously to protect your data and will notify you and regulators of a breach as the law requires.',
        '### 12. Changes to this policy',
        'We will post updates here and notify you in-app or by email for material changes, at least [14] days before they take effect.',
        '### 13. Contact us',
        'ePaper Journal, Entrust Software Development India, A506,One World Capital, Rajpath Rangoli Road,Ahmedabad-380054,India. Email: admin@entrust-us.com. Support: support@entrust-us.com.',
      ],
    },
    deletion: {
      title: 'Account and Data Deletion',
      body: [

        'Google Play requires an in-app deletion path and a public web link. Provide both.',
        '**In the app:** Settings > Account > Delete Account > confirm.',
        '**On the web:** [https://epaperjournal.com/delete-account] or email dpo@entrust-us.com from your registered address.',
        '### What happens',
        '• Your profile, email, preferences and any encrypted cloud backup are permanently deleted within 30 days. Journal data stored only on your device is removed when you tap Settings > Privacy > Erase all journal data, or when you uninstall the app. Export first if you want to keep a copy.',
        '• Data we must keep by law (purchase and tax records) is retained for the required period and then deleted.',
        '• **Deleting your account does not cancel your Google Play subscription.** Cancel it separately in Google Play. A Lifetime purchase is tied to your Google account and can be restored if you return, unless you ask us to remove its record.',
        '• Entries and attachments stored on your device are removed when you uninstall the app. Files you already exported or shared stay where you saved them, so delete those yourself if you no longer want them.',
        'You may also request deletion of **specific data** without closing your account (for example, mood logs, expense entries or wellness check-ins) via Settings > Privacy.',
      ],
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms',
      body: [

        '### Plans',
        '• **7-Day Free Trial** – full premium access for 7 days, available to new users on eligible plans.',
        '• **Yearly Plan** – auto-renewing subscription billed once every 12 months at [price/year, local currency shown in Google Play].',
        '• **Lifetime Plan** – a one-time purchase giving premium access to the current ePaper Journal app for the lifetime of the app (see below). No renewals.',
        'Prices are shown in your local currency at checkout and include applicable taxes where required.',
        '**Free and Premium.** [Free version includes basic Planner and Mood; Premium unlocks every module (Meeting, Conference, Trip, Paper Notes, Expense Tracker with 5-pillar envelopes, 7 Wellness Pillars), all themes, stickers and emoji packs, backup and full export.] The free trial, Yearly plan and Lifetime plan unlock the same Premium features.',
        '### How the free trial works',
        '• Choose a plan and start your 7-day free trial in Google Play. Google may ask for a payment method; you are **not charged during the trial**.',
        '• If you do not cancel **at least 24 hours before the trial ends**, the Yearly subscription starts automatically and your Google Play payment method is charged [price].',
        '• Cancel any time during the trial in Google Play and you will not be charged. You keep premium access until the trial ends.',
        '• The free trial is available once per Google account (or as Google Play allows). Unused trial time is forfeited when you purchase a plan.',
        '### Yearly renewal and cancellation',
        '• Renews automatically each year at the then-current price unless cancelled at least 24 hours before the renewal date.',
        '• We will notify you of any price change in advance; Google Play will ask you to approve increases where required.',
        '• **To cancel:** Google Play Store > profile icon > Payments & subscriptions > Subscriptions > ePaper Journal > Cancel subscription. Uninstalling the app does **not** cancel your subscription.',
        '• After cancelling you keep premium access until the end of the paid period.',
        '**Your journal stays yours.** If your trial or subscription ends, your entries are not deleted. You keep read access and can export your complete journal at any time. [Confirm: Premium modules become view-only until you renew.]',
        '### Lifetime plan',
        'Lifetime means for as long as ePaper Journal is offered and supported on Google Play for your account, not the lifetime of the purchaser. It includes all Premium features available at purchase and future Premium updates, including new themes, sticker packs and modules [confirm, or list exceptions such as optional paid sticker packs]. Cloud backup, if offered, is included within [fair-use storage of X GB]. If we ever discontinue the app, we will give at least [90] days’ notice, keep Export available throughout that period so you can save your entire journal.',
        '### Switching plans',
        'You can upgrade from a trial or Yearly plan to Lifetime at any time. Google Play handles proration of any remaining subscription time where available. Lifetime purchases do not require cancellation of Yearly separately; please cancel the Yearly plan in Google Play to avoid a future renewal charge.',
        '### Refunds',
        'All payments are handled by Google Play. Refund requests are subject to Google Play’s refund policy; generally you can request a refund through Google Play within the period Google allows. If you contact us within [48 hours] of a charge you did not intend (for example a forgotten trial), email admin@entrust-us.com with your order ID (starts with GPA.) and we will help you request a refund. Statutory consumer rights in your country are never limited by these terms.',
        '### Restore purchases',
        'Sign in with the same Google account and tap Settings > Restore Purchases. Premium access is verified securely with Google Play.',
        '### Acceptable use',
        'Premium access is for personal, non-commercial use. You may not copy, redistribute or resell our themes, sticker packs or templates, or circumvent the app’s protections. We may suspend accounts for fraud, chargeback abuse or violations.',
        '### Your content and our content',
        'You own everything you write and attach in your journal. We claim no rights to it and do not use it for advertising or to train AI models. You give us only the limited permission needed to store, back up and display it to you. The app, its design, themes, sticker packs and templates belong to Entrust Software Development India or its licensors and are licensed to you for personal use.',
        '### Governing law',
        'These terms are governed by the laws of [country/state], without affecting mandatory consumer protections where you live. Disputes: [courts/arbitration]. [Have counsel finalise.]',
      ],
    },
    'data-security': {
      title: 'Data Security Statement',
      body: [

        'We treat your journal as private. Here is how we protect it. Published safeguards that actually implemented.',
        '**Encryption.** All data moves over TLS 1.2+ (HTTPS only; cleartext traffic is disabled in the app). Data stored on our servers, such as account records and encrypted backups, is encrypted at rest with AES-256. Encryption keys and sensitive tokens on your device are kept in the Android Keystore.',
        '**Local-first journal.** Your entries, expenses, moods and notes are stored on your device in an encrypted database. Backup and sync are optional and off by default. [Confirm both statements. If backups are end-to-end encrypted with a key only the user holds, say so and warn that a lost key cannot be recovered.]',
        '**App lock.** Protect your journal with a PIN or your device’s fingerprint or face unlock. The app can hide its preview in the Android recent-apps screen and block screenshots in sensitive modules such as Mood and Wellness.',
        '**Safe exports.** Exports are created only when you ask. You can password-protect summary and history exports. Once a file leaves the app, its safety depends on where you save or send it, so we recommend private storage and deleting exports you no longer need.',
        '**Sensitive data care.** Mood, wellness and expense data is never used for advertising, never sold, and never included in analytics events.',
        '**Secure payments.** We never see or store your card details. All billing goes through Google Play Billing, and every purchase is verified server-side with the Google Play Developer API before premium is unlocked.',
        '**Access control.** Production data is accessible only to authorised staff on a least-privilege basis, with multi-factor authentication and audit logging.',
        '**Minimal data.** We collect only what is necessary, avoid precise location and advertising IDs, and delete data when it is no longer needed.',
        '**App and infrastructure security.** Code is signed with Play App Signing, dependencies are monitored for vulnerabilities, APIs are rate-limited and protected against abuse, and we run regular security reviews and penetration tests [annually, by an independent firm].',
        '**Incident response.** We maintain a documented breach-response plan. If a breach affects your personal data, we will notify affected users and regulators without undue delay and within legal deadlines (for example 72 hours under GDPR).',
        '**Responsible disclosure.** Found a vulnerability? Email security@entrust-us.com with details. We acknowledge reports within 72 hours, will not take legal action against good-faith researchers, and credit contributors who wish it.',
        '### Our commitments to you',
        '• We never sell your personal data.',
        '• No third-party advertising or ad tracking in the app.',
        '• We do not read your journal and do not use it to train AI models.',
        '• You can export everything and delete your account and data at any time.',
        '• We publish clear notice of any policy change.',
      ],
    },
    'data-safety': {
      title: 'Google Play Data Safety',
      body: [

        'Answer according to what your app and SDKs truly do, and review each SDK’s own data disclosure. Under Google’s definitions, data that stays only on the device is not “collected”, data sent to a service provider processing it on your behalf is not “shared”, and data uploaded in end-to-end encrypted form that you cannot read is not “collected”. Confirm these rules in the current Play Console help before submitting.',
        '### Data collection and security',
        '• Does your app collect or share required user data types? Yes.',
        '• Is all data encrypted in transit? Yes.',
        '• Do you provide a way for users to request data deletion? Yes (in-app and web link).',
        '• Committed to the Google Play Families Policy? Not applicable (not a children’s app).',
        '### Data types (starting point for the assumptions in this pack)',
        '**Data type** | **What it covers** | **Collected?** | **Shared?** | **Purpose**',
        'Email address | Account sign-in | Yes, required | No | Account management, app functionality',
        'Name | Optional display name | Yes, optional | No | Personalisation',
        'Purchase history | Trial, Yearly, Lifetime status | Yes | No | App functionality',
        'Health info | Mood logs, 7 Wellness Pillars check-ins | Only if backup or sync sends them to your servers | No | App functionality',
        'Other financial info | Expense and 5-pillar envelope entries | Only if backup or sync sends them to your servers | No | App functionality',
        'Photos and videos | Attachments on notes and trips | Only if backed up to your servers | No | App functionality',
        'Calendar events | Meetings imported into Planner | No, if processed on device only | No | App functionality',
        'Approximate location | Country-level, from network address | Yes | No | Analytics, compliance',
        'App interactions | Feature-level usage events | Yes | No | Analytics',
        'Crash logs and diagnostics | Performance data | Yes | No | App functionality, analytics',
        'Device or other IDs | App-instance ID | Yes | No | Analytics, fraud prevention',
        'Not collected: precise location, contacts, messages, audio, bank or card data. If you add place tags to Trips with precise location, add Precise location here.',
        '### Other Play Console items to complete',
        '• Privacy policy URL: [https://epaperjournal.com/privacy]',
        '• Health apps declaration (App content): complete it because the app has Mood and Wellness features, and state clearly that it is not a medical device or diagnostic tool',
        '• Financial features declaration: review the form; an app that only records expenses typed in by the user and moves no money usually has no regulated financial features, but confirm',
        '• Account deletion: add the in-app path and the web link from Part 5',
        '• App access instructions with test login (for reviewers)',
        '• Permissions: use the Android photo picker instead of broad media permissions; request calendar and location only when a feature needs them, and explain why in the app',
        '• Content rating questionnaire, answered honestly',
        '• Target audience: 13+ / 18+, not children',
        '• Ads declaration: “No ads” if true',
        '• Subscription listing: declare the free trial and base plan clearly, use Google Play Billing, and show the trial and renewal terms in the description and on the paywall',
        '• In-app products: create Yearly (subscription with a 7-day free-trial offer) and Lifetime (one-time, non-consumable managed product)',
      ],
    },
  },
  es: {
    privacy: {
      title: 'Política de Privacidad',
      body: [
        'ePaper Journal está diseñado para funcionar primero en tu dispositivo. Tu agenda, estados de ánimo, notas, recordatorios, inventario, viajes, presupuestos, registros de bienestar y saludos se guardan únicamente en tu teléfono dentro de una base de datos local cifrada.',
        'Tu clave de cifrado permanece dentro del almacenamiento seguro de hardware de tu dispositivo. No existe ningún servidor de cuentas de ePaper Journal con el contenido de tu diario, y no podemos leer ni recuperar tus datos sin tu clave de recuperación.',
        'No usamos cookies publicitarias, analíticas ni rastreadores. Para mantener la estabilidad de la app, se envían informes mínimos de fallos a Sentry sin contenido del diario, correo electrónico ni dirección IP. Se guarda un marcador local no personal para gestionar la prueba gratuita de 7 días de forma justa sin recopilar datos personales.',
        'Las exportaciones opcionales en JSON son archivos sin cifrar bajo tu control directo. Guarda tus copias con cuidado.',
      ],
    },
    deletion: {
      title: 'Eliminación de cuenta',
      body: [
        'Como ePaper Journal almacena las cuentas exclusivamente en tu dispositivo sin un servidor central, eliminar una cuenta es inmediato y local.',
        'Dentro de la aplicación, elimina tu cuenta local en Ajustes o desinstala la app para borrar permanentemente la base de datos cifrada de tu dispositivo. Si creaste copias locales o exportaciones JSON, elimina esos archivos de la carpeta elegida.',
      ],
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms',
      body: [
        'Marcador de posición: El contenido de Subscription and Purchase Terms se agregará aquí.',
      ],
    },
    'data-security': {
      title: 'Data Security Statement',
      body: [
        'Marcador de posición: El contenido de Data Security Statement se agregará aquí.',
      ],
    },
    'data-safety': {
      title: 'Google Play Data Safety',
      body: [
        'Marcador de posición: El contenido de Google Play Data Safety se agregará aquí.',
      ],
    },
  },
  ja: {
    privacy: {
      title: 'プライバシーポリシー',
      body: [
        'ePaper Journalはローカルファーストで設計されています。予定、気分ログ、ノート、リマインダー、持ち物管理、旅行、家計簿、ウェルネス記録、お祝いの記録はすべて、お使いの端末内の暗号化データベースにのみ保存されます。',
        '暗号化キーは端末の安全なハードウェア領域（キーストア）に保管されます。日記の内容を保持する中央アカウントサーバーは存在せず、リカバリーキーなしに開発者が内容を読んだり復元したりすることはできません。',
        '広告用Cookie、アクセス解析、トラッカーは一切使用していません。アプリの安定性向上のため、日記内容・メールアドレス・IPアドレスを含まない最小限のクラッシュレポートのみをSentryへ送信します。7日間無料トライアルの公平な運用のため、個人を特定しないローカル判定フラグを端末内に保持します。',
        '任意のJSON書き出しファイルは暗号化されていないため、お客様ご自身の管理のもと大切に保管してください。',
      ],
    },
    deletion: {
      title: 'アカウント削除',
      body: [
        'ePaper Journalは中央サーバーを持たず端末内にのみアカウントを保存するため、アカウント削除は即座にローカルで完結します。',
        'アプリ内の「設定」からローカルアカウントを削除するか、アプリをアンインストールすることで、端末内の暗号化データベースが完全に消去されます。ローカルバックアップやJSON書き出しファイルを作成した場合は、保存先フォルダから手動で削除してください。',
      ],
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms',
      body: [
        'プレースホルダー：Subscription and Purchase Terms の内容は後ほど追加されます。',
      ],
    },
    'data-security': {
      title: 'Data Security Statement',
      body: [
        'プレースホルダー：Data Security Statement の内容は後ほど追加されます。',
      ],
    },
    'data-safety': {
      title: 'Google Play Data Safety',
      body: [
        'プレースホルダー：Google Play Data Safety の内容は後ほど追加されます。',
      ],
    },
  },
};

export const LEGAL_DOCS: Record<LegalDocId, LegalDoc> = LOCALIZED_LEGAL_DOCS.en;

