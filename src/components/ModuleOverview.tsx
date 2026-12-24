import React from 'react';
import { Lang, LocalizedStrings } from '../data/content';
import {
  DashboardIcon,
  EnvelopesIcon,
  GreetingsGiftIcon,
  InventoryBoxIcon,
  MeetingsIcon,
  MoodPixelIcon,
  PaperNotesIcon,
  PlannerIcon,
  RemindersIcon,
  SingleLeafAccent,
  TripPlaneIcon,
  WellnessHeartIcon,
} from './IllustratedIcons';
import {
  Interactive3DCard,
  ParallaxLayer,
  ScrollFanCard,
  ScrollReveal,
  ScrollTextDepth,
} from './ScrollMotion';

export interface TileDefinition {
  id: string;
  label: string;
  bg: string;
  darkBg: string;
  tier: 'paid';
  icon: React.ReactNode;
}

interface ModuleOverviewProps {
  t: LocalizedStrings;
  lang: Lang;
  onOpenModule: (moduleId: string) => void;
}

const OVERVIEW_COPY: Record<
  Lang,
  {
    subtitle: string;
    tapLine1: string;
    tapLine2: string;
  }
> = {
  en: {
    subtitle: 'Your Dashboard shows every module at a glance.',
    tapLine1: 'Tap any card',
    tapLine2: 'to explore.',
  },
  es: {
    subtitle: 'Tu Panel muestra cada módulo de un vistazo.',
    tapLine1: 'Toca cualquier tarjeta',
    tapLine2: 'para explorar.',
  },
  ja: {
    subtitle: 'ダッシュボードですべてのモジュールを一目で確認。',
    tapLine1: 'カードをタップして',
    tapLine2: '詳しく見る。',
  },
};

export function ModuleOverview({ t, lang, onOpenModule }: ModuleOverviewProps) {
  const modName = (id: string, fallback: string) =>
    t.overview.modules.find((m) => m.id === id)?.name ?? fallback;

  const copy = OVERVIEW_COPY[lang];

  const tiles: TileDefinition[] = [
    {
      id: 'planner',
      label: modName('planner', 'Planner'),
      bg: '#E8F5EE',
      darkBg: '#122E28',
      tier: 'paid',
      icon: <PlannerIcon className="h-11 w-11" />,
    },
    {
      id: 'mood',
      label: modName('mood', 'Mood'),
      bg: '#FDF3DF',
      darkBg: '#23281E',
      tier: 'paid',
      icon: <MoodPixelIcon className="h-11 w-11" />,
    },
    {
      id: 'reminder',
      label: modName('reminder', 'Reminders'),
      bg: '#FDEEEA',
      darkBg: '#281F1E',
      tier: 'paid',
      icon: <RemindersIcon className="h-11 w-11" />,
    },
    {
      id: 'paper-notes',
      label: modName('paper-notes', 'Paper Notes'),
      bg: '#E5F4F3',
      darkBg: '#112B2D',
      tier: 'paid',
      icon: <PaperNotesIcon className="h-11 w-11" />,
    },
    {
      id: 'dashboard',
      label: modName('dashboard', 'Dashboard'),
      bg: '#ECEEF9',
      darkBg: '#181F31',
      tier: 'paid',
      icon: <DashboardIcon className="h-11 w-11" />,
    },
    {
      id: 'inventory',
      label: modName('inventory', 'Inventory'),
      bg: '#FDF0DE',
      darkBg: '#25211A',
      tier: 'paid',
      icon: <InventoryBoxIcon className="h-11 w-11" />,
    },
    {
      id: 'meetings',
      label: modName('meetings', 'Meetings'),
      bg: '#E8F3FC',
      darkBg: '#122434',
      tier: 'paid',
      icon: <MeetingsIcon className="h-11 w-11" />,
    },
    {
      id: 'trip',
      label: modName('trip', 'Trip'),
      bg: '#E7F2F7',
      darkBg: '#122731',
      tier: 'paid',
      icon: <TripPlaneIcon className="h-11 w-11" />,
    },
    {
      id: 'envelopes',
      label: modName('envelopes', 'Envelopes'),
      bg: '#FDEFE2',
      darkBg: '#262019',
      tier: 'paid',
      icon: <EnvelopesIcon className="h-11 w-11" />,
    },
    {
      id: 'wellness',
      label: modName('wellness', 'Wellness'),
      bg: '#FDEEE8',
      darkBg: '#281E1E',
      tier: 'paid',
      icon: <WellnessHeartIcon className="h-11 w-11" />,
    },
    {
      id: 'greetings',
      label: modName('greetings', 'Greetings'),
      bg: '#FDF2DF',
      darkBg: '#25231B',
      tier: 'paid',
      icon: <GreetingsGiftIcon className="h-11 w-11" />,
    },
  ];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative overflow-hidden bg-[#F5FBF8] dark:bg-[#0A201C] border-y border-deep/[0.05] dark:border-mint/10 py-12 sm:py-16 lg:py-20 scroll-mt-20 transition-colors"
    >
      {/* Very soft mint corner wash right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-8 h-52 w-80 rounded-full bg-mint/35 dark:bg-forest/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-8">
        <ScrollTextDepth className="text-center max-w-2xl mx-auto">
          <h2
            id="features-heading"
            className="font-editorial text-[28px] min-[400px]:text-[32px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink dark:text-[#F2F9F6] text-balance"
          >
            {t.overview.h2}
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[18px] font-semibold text-ink-muted dark:text-[#A9CCC1]">
            {copy.subtitle}
          </p>
        </ScrollTextDepth>

        {/* Exact 6+4 pastel tile grid with 3D fan choreography and pointer tilt */}
        <div className="mt-8 sm:mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 lg:gap-5 perspective-scene">
          {tiles.map((tile, idx) => (
            <ScrollFanCard
              key={tile.id}
              index={idx}
              columns={{ base: 2, sm: 3, lg: 6 }}
              intensity={0.95}
              rounded="rounded-[20px]"
            >
              <ScrollReveal variant="depth-pop" delay={idx * 28} className="h-full">
                <Interactive3DCard maxTilt={8} sheen={true} className="h-full rounded-[20px]">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpenModule(tile.id)}
                    style={
                      {
                        '--tile-bg': tile.bg,
                        '--tile-bg-dark': tile.darkBg,
                      } as React.CSSProperties
                    }
                    className="overview-tile group w-full h-[102px] sm:h-[112px] rounded-[20px] border border-deep/[0.03] dark:border-mint/14 tile-shadow hover:tile-shadow-hover px-3 py-3.5 flex flex-col items-center justify-center gap-1.5 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                  >
                    <span className="transition-transform duration-200 group-hover:scale-110">
                      {tile.icon}
                    </span>
                    <span className="text-[13px] min-[400px]:text-[14px] sm:text-[14.5px] font-bold text-ink dark:text-[#F2F9F6] tracking-[-0.01em] text-center leading-tight">
                      {tile.label}
                    </span>
                  </button>
                </Interactive3DCard>
              </ScrollReveal>
            </ScrollFanCard>
          ))}

          {/* Curved hand-drawn arrow pointing left to the cards (fills slot 12 on mobile 2x6, tablet 3x4, desktop 6x2) */}
          <ScrollReveal
            variant="slide-right"
            delay={240}
            className="col-span-1 flex items-center justify-center sm:justify-start sm:pl-2 lg:pl-3 gap-2.5 py-2"
          >
            <svg
              viewBox="0 0 76 34"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block h-7 w-[44px] lg:w-[50px] text-[#7D9F93] dark:text-mint/65 shrink-0"
            >
              <path
                d="M72 25C54 8 28 7 6 19"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M12.5 11.5L5.2 19.3L15.2 21.6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-[13px] leading-[1.35] font-medium text-ink-muted dark:text-[#A9CCC1] text-center sm:text-left">
              {copy.tapLine1}
              <br className="hidden sm:block" /> {copy.tapLine2}
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Delicate resting green leaf accent in bottom right with parallax rotation */}
      <ParallaxLayer
        speed={-20}
        depthZ={20}
        rotate={-10}
        className="pointer-events-none hidden md:block absolute right-5 lg:right-12 bottom-2.5"
      >
        <SingleLeafAccent
          className="w-16 h-12 drop-shadow-[0_10px_14px_rgba(9,67,56,0.22)] rotate-[-6deg]"
        />
      </ParallaxLayer>
    </section>
  );
}
