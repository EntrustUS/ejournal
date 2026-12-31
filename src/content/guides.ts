import type { GuideRoute, RoutePath } from '../seo/routes';

export interface GuideSection {
  title: string;
  text?: string;
  /** Shown as a numbered list. */
  steps?: string[];
  /** Shown as a bulleted list. */
  points?: string[];
  link?: { href: RoutePath; label: string };
}

export interface Guide {
  heading: string;
  intro: string;
  sections: GuideSection[];
}

/** English text for the /guides/ pages. Translations live in src/i18n. */
/** When the guides first went live, used in their structured data. */
export const GUIDES_PUBLISHED = '2026-12-29';

export const GUIDES: Record<GuideRoute, Guide> = {
  '/guides/digital-diary/': {
    heading: 'How to start a digital diary',
    intro: 'A digital diary, also called an eJournal or paperless diary, keeps your journaling in one searchable place on your phone instead of in a paper book.',
    sections: [
      {
        title: 'Paper or paperless?',
        text: 'Paper needs no battery and has no notifications. A paperless diary is always with you, and you can search it, lock it and back it up. Many people use both.',
      },
      {
        title: 'How to make journaling a habit',
        steps: [
          'Start with five minutes or three sentences.',
          'Link writing to something you already do, such as morning tea.',
          'Set a daily reminder.',
          'Write for yourself. Spelling and style do not matter.',
          'If you don’t know what to write, note what happened, how you felt and what comes next.',
        ],
      },
      {
        title: 'What to check before you choose an app',
        points: [
          'Where your entries are stored and whether they are encrypted',
          'Whether you can lock the app',
          'Whether you can export your diary and take it with you',
          'Whether it works offline',
        ],
      },
      {
        title: 'Your digital diary in ePaper Journal',
        text: 'Choose from 22 paper styles, write offline and lock your diary with a PIN, fingerprint or face unlock. Entries are encrypted on your device.',
        link: { href: '/features/paper-notes/', label: 'See the paper-style notes' },
      },
    ],
  },
  '/guides/gratitude-journal/': {
    heading: 'How to keep a gratitude journal',
    intro: 'A gratitude journal is a place to write down the good things in your day, however small. A few lines are enough.',
    sections: [
      {
        title: 'How to start',
        steps: [
          'Pick a regular time, such as after breakfast or before bed.',
          'Write down one to three things you are grateful for.',
          'Add why each one mattered. Details make it easier to remember.',
          'If you miss a day, simply carry on the next day.',
          'Read old pages now and then to see what keeps coming back.',
        ],
      },
      {
        title: 'Gratitude journal prompts',
        points: [
          'Who made today easier?',
          'What small thing made me smile?',
          'What did I learn from something difficult?',
          'What do I have today that I once hoped for?',
        ],
      },
      {
        title: 'Your gratitude journal in ePaper Journal',
        text: 'Use a paper-style note for your list, or add a few lines to your daily reflection. You can also log how you feel with one of 53 moods. It is for self-reflection, not treatment.',
        link: { href: '/features/mood/', label: 'See the mood journal' },
      },
    ],
  },
  '/guides/meeting-minutes-android/': {
    heading: 'How to record meeting minutes on Android',
    intro: 'Meeting minutes, often called MOM (minutes of meeting), are a short written record of what was discussed, what was decided and who does what next. This guide covers written minutes, not audio recording.',
    sections: [
      {
        title: 'What to include in your MOM',
        points: [
          'Meeting name, date and time',
          'Who attended and who was absent',
          'Each agenda topic, in a line or two',
          'Decisions made',
          'Action items, each with an owner and a due date',
        ],
      },
      {
        title: 'How to take minutes in five steps',
        steps: [
          'Before the meeting, write down the agenda and who is invited.',
          'During the meeting, note the main points, not every word.',
          'Mark each decision as soon as it is made.',
          'Give every action item an owner and a due date.',
          'Read your notes again the same day, fill the gaps and share them.',
        ],
      },
      {
        title: 'Easy MOM with ePaper Journal',
        text: 'Keep the agenda, notes, decisions, action items and people for each meeting in one workspace. Start regular meetings from a template, and use the full-screen meeting mode while you talk.',
        link: { href: '/features/meetings/', label: 'See the meeting notes feature' },
      },
    ],
  },
};
