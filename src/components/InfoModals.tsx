import React, { useRef } from 'react';
import { Check, X } from 'lucide-react';
import { Lang, LocalizedStrings, playStoreUrl } from '../data/content';
import { useFocusTrap } from '../utils/useFocusTrap';
import {
  DashboardIcon,
  EnvelopesIcon,
  GreetingsGiftIcon,
  HomeInventoryIcon,
  MeetingsIcon,
  MoodPixelIcon,
  PaperNotesIcon,
  PlannerIcon,
  RemindersIcon,
  TripPlaneIcon,
  WellnessHeartIcon,
} from './IllustratedIcons';

const MODULE_ICON_MAP: Record<string, React.ReactNode> = {
  planner: <PlannerIcon className="h-11 w-11" />,
  mood: <MoodPixelIcon className="h-11 w-11" />,
  reminder: <RemindersIcon className="h-11 w-11" />,
  'paper-notes': <PaperNotesIcon className="h-11 w-11" />,
  dashboard: <DashboardIcon className="h-11 w-11" />,
  inventory: <HomeInventoryIcon className="h-11 w-11" />,
  meetings: <MeetingsIcon className="h-11 w-11" />,
  trip: <TripPlaneIcon className="h-11 w-11" />,
  envelopes: <EnvelopesIcon className="h-11 w-11" />,
  wellness: <WellnessHeartIcon className="h-11 w-11" />,
  greetings: <GreetingsGiftIcon className="h-11 w-11" />,
};

const MODAL_COPY: Record<
  Lang,
  {
    badge: string;
    closeLabel: string;
    viewPricing: string;
  }
> = {
  en: {
    badge: 'Included · 7-day free trial',
    closeLabel: 'Close module details',
    viewPricing: 'View pricing',
  },
  es: {
    badge: 'Incluido · Prueba de 7 días',
    closeLabel: 'Cerrar detalles del módulo',
    viewPricing: 'Ver precios',
  },
  ja: {
    badge: '収録 · 7日間無料お試し',
    closeLabel: 'モジュールの詳細を閉じる',
    viewPricing: '料金プランを見る',
  },
};

export function ModuleDetailModal({
  moduleId,
  t,
  lang,
  onClose,
  onGoToPricing,
}: {
  moduleId: string;
  t: LocalizedStrings;
  lang: Lang;
  onClose: () => void;
  onGoToPricing: () => void;
}) {
  const mod = t.overview.modules.find((m) => m.id === moduleId);
  const freeKeyMap: Record<
    string,
    { title: string; bullets: string[] } | undefined
  > = {
    planner: t.freeCore.planner,
    mood: t.freeCore.mood,
    reminder: t.freeCore.reminders,
    'paper-notes': t.freeCore.paperNotes,
    dashboard: t.freeCore.dashboard,
  };
  const freeDetails = freeKeyMap[moduleId];
  const premDetails = t.premium.tabs.find((tab) => tab.id === moduleId);

  const title = freeDetails?.title ?? premDetails?.headline ?? mod?.name ?? 'Module';
  const bullets = freeDetails?.bullets ?? premDetails?.highlights ?? (mod ? [mod.oneLiner] : []);
  const copy = MODAL_COPY[lang];

  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, true);

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#08322B]/50 dark:bg-black/75 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="flex flex-col w-full max-w-lg max-h-[min(86vh,660px)] overflow-hidden rounded-[28px] bg-paper dark:bg-[#0F2A25] text-ink dark:text-[#EDF7F3] border border-deep/12 dark:border-mint/18 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 sm:px-7 sm:pt-6 border-b border-deep/[0.08] dark:border-mint/14 shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-mint-wash dark:bg-[#163D35] border border-deep/6 dark:border-mint/14 shrink-0">
              {MODULE_ICON_MAP[moduleId] ?? <DashboardIcon className="h-10 w-10" />}
            </span>
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold mb-1 bg-mint/75 dark:bg-forest/70 text-ink dark:text-mint">
                {copy.badge}
              </span>
              <h2
                id="module-modal-title"
                className="font-editorial text-[21px] sm:text-[23px] font-extrabold text-ink dark:text-[#F2F9F6] leading-tight"
              >
                {mod?.name ?? moduleId}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="rounded-full p-2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:bg-mint-wash dark:hover:bg-[#173D35] text-ink dark:text-[#EDF7F3] cursor-pointer shrink-0 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Single scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain modal-scroll px-6 py-5 sm:px-7 sm:py-6">
          <p className="text-[15.5px] font-semibold text-ink dark:text-[#F2F9F6]">{title}</p>

          <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink-muted dark:text-[#B9DDD1]">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-1 text-forest dark:text-mint shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Fixed footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 sm:px-7 border-t border-deep/[0.08] dark:border-mint/14 bg-paper-soft/55 dark:bg-[#0B211D]/80 shrink-0">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onGoToPricing();
            }}
            className="rounded-full border border-deep/25 dark:border-mint/25 px-5 py-2.5 text-sm font-bold text-deep dark:text-mint hover:bg-mint-wash dark:hover:bg-[#163D35] transition-colors cursor-pointer"
          >
            {copy.viewPricing}
          </a>
          <a
            href={playStoreUrl('hero')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-forest text-white px-6 py-2.5 text-sm font-bold hover:bg-ink dark:hover:bg-mint dark:hover:text-ink transition-colors"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
