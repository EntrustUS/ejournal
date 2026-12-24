import React, { useEffect, useRef, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import { Lang } from '../data/content';
import { useFocusTrap } from '../utils/useFocusTrap';

export type CookieConsentChoice = 'accepted' | 'declined';

interface CookieConsentModalProps {
  open: boolean;
  lang: Lang;
  currentChoice: CookieConsentChoice | null;
  onAccept: () => void;
  onDecline: () => void;
  onDismiss: () => void;
  onOpenPolicy: () => void;
}

const COOKIE_MODAL_COPY: Record<
  Lang,
  {
    title: string;
    body: string;
    learnMore: string;
    reviewManage: string;
    rejectOptional: string;
    acceptAll: string;
    closeLabel: string;
    prefsTitle: string;
    prefsSubtitle: string;
    essentialTitle: string;
    essentialDesc: string;
    alwaysActive: string;
    optionalTitle: string;
    optionalDesc: string;
    savePrefs: string;
  }
> = {
  en: {
    title: 'Cookies & local storage',
    body: 'We use essential on-device storage so your journal stays private on this browser. Optional categories stay off until you review the terms and make a choice.',
    learnMore: 'Learn more',
    reviewManage: 'Review & manage',
    rejectOptional: 'Reject optional',
    acceptAll: 'Accept all',
    closeLabel: 'Close cookie preferences',
    prefsTitle: 'Cookie Preferences',
    prefsSubtitle: 'Manage how ePaper Journal uses on-device storage in this browser.',
    essentialTitle: 'Essential on-device storage',
    essentialDesc: 'Required for core functionality such as language, theme, and keeping your journal private locally.',
    alwaysActive: 'Always active',
    optionalTitle: 'Optional attribution & preferences',
    optionalDesc: 'Helps remember optional referral links and non-essential site preferences.',
    savePrefs: 'Save preferences',
  },
  es: {
    title: 'Cookies y almacenamiento local',
    body: 'Usamos almacenamiento esencial en el dispositivo para que tu diario siga siendo privado en este navegador. Las categorías opcionales permanecen desactivadas hasta que revises los términos y elijas.',
    learnMore: 'Más información',
    reviewManage: 'Revisar y gestionar',
    rejectOptional: 'Rechazar opcionales',
    acceptAll: 'Aceptar todo',
    closeLabel: 'Cerrar preferencias de cookies',
    prefsTitle: 'Preferencias de cookies',
    prefsSubtitle: 'Gestiona cómo ePaper Journal utiliza el almacenamiento local en este navegador.',
    essentialTitle: 'Almacenamiento esencial en el dispositivo',
    essentialDesc: 'Necesario para funciones básicas como el idioma, el tema y mantener tu diario privado localmente.',
    alwaysActive: 'Siempre activo',
    optionalTitle: 'Atribución y preferencias opcionales',
    optionalDesc: 'Ayuda a recordar enlaces de referencia opcionales y preferencias no esenciales.',
    savePrefs: 'Guardar preferencias',
  },
  ja: {
    title: 'Cookieとローカルストレージ',
    body: 'このブラウザ上で日記のプライバシーを保つため、必須のデバイス内ストレージを使用しています。オプションのカテゴリは、規約をご確認のうえ選択されるまでオフのままです。',
    learnMore: '詳細を見る',
    reviewManage: '確認と管理',
    rejectOptional: 'オプションを拒否',
    acceptAll: 'すべて同意',
    closeLabel: 'Cookie設定を閉じる',
    prefsTitle: 'Cookie設定',
    prefsSubtitle: 'このブラウザでのローカルストレージの使用方法を管理します。',
    essentialTitle: '必須のデバイス内ストレージ',
    essentialDesc: '言語設定、テーマ、ローカルでのプライバシー保護など基本機能に必要です。',
    alwaysActive: '常に有効',
    optionalTitle: 'オプションの計測と設定',
    optionalDesc: '参照リンクや任意の設定を記憶するために使用します。',
    savePrefs: '設定を保存',
  },
};

export function CookieConsentModal({
  open,
  lang,
  currentChoice,
  onAccept,
  onDecline,
  onDismiss,
  onOpenPolicy,
}: CookieConsentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [showPreferences, setShowPreferences] = useState(false);
  const [functionalEnabled, setFunctionalEnabled] = useState(currentChoice === 'accepted');
  const [analyticsEnabled, setAnalyticsEnabled] = useState(currentChoice === 'accepted');

  useEffect(() => {
    if (!open) {
      setShowPreferences(false);
    } else {
      const isAccepted = currentChoice === 'accepted';
      setFunctionalEnabled(isAccepted);
      setAnalyticsEnabled(isAccepted);
    }
  }, [open, currentChoice]);

  useFocusTrap(dialogRef, open && showPreferences);

  if (!open) return null;
  const copy = COOKIE_MODAL_COPY[lang];

  if (showPreferences) {
    return (
      <div
        className="fixed inset-0 z-[95] flex items-center justify-center bg-[#08322B]/45 dark:bg-black/70 backdrop-blur-xs p-3 sm:p-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
      >
        <div
          ref={dialogRef}
          className="flex flex-col w-full max-w-[600px] max-h-[min(90vh,720px)] overflow-hidden rounded-[20px] bg-white dark:bg-[#0F2A25] text-[#111C1A] dark:text-[#EDF7F3] border border-black/[0.08] dark:border-mint/20 shadow-[0_20px_50px_-12px_rgba(12,35,30,0.25)] animate-fade-up"
        >
          {/* Fixed Header */}
          <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 sm:px-6 border-b border-black/[0.07] dark:border-mint/15 shrink-0">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F4F1] dark:bg-[#163D35] text-[#0E6B5E] dark:text-mint shrink-0">
                <Cookie className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="cookie-prefs-title"
                  className="text-[17px] font-bold text-[#111C1A] dark:text-[#F2F9F6] leading-tight"
                >
                  Cookie Preferences
                </h2>
                <p className="text-[13px] font-medium text-[#4B5855] dark:text-[#9BC2B6] mt-0.5">
                  Manage Your Cookie Settings
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPreferences(false)}
              aria-label={copy.closeLabel}
              className="rounded-lg p-1.5 -mr-1.5 -mt-1 text-[#5A6865] hover:text-[#111C1A] hover:bg-black/[0.04] dark:text-[#9BC2B6] dark:hover:text-[#EDF7F3] dark:hover:bg-[#173F37] cursor-pointer shrink-0 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain modal-scroll px-5 py-4 sm:px-6 space-y-4 text-[13.5px] leading-[1.55] text-[#4B5855] dark:text-[#CBE4DB]">
            <div className="space-y-2">
              <p>
                We use cookies and similar technologies to ensure the journal works properly and to improve your experience.
              </p>
              <p>
                Please review the cookie categories below and choose which cookies you would like to allow. Essential cookies are always enabled because they are necessary for the journal to function securely on your device.
              </p>
              <p>
                Optional cookies will remain disabled until you save your preferences.
              </p>
              <p>
                For more information, please review our{' '}
                <button
                  type="button"
                  onClick={onOpenPolicy}
                  className="font-semibold text-[#0E6B5E] dark:text-mint hover:underline underline-offset-2 cursor-pointer"
                >
                  Cookie Policy
                </button>
                .
              </p>
            </div>

            {/* 1. Essential Cookies */}
            <div className="rounded-xl border border-black/[0.07] dark:border-mint/15 bg-[#F8F7F5] dark:bg-[#13332C] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[14.5px] font-bold text-[#111C1A] dark:text-[#F2F9F6]">
                  1. Essential Cookies
                </h3>
                <span className="text-[12px] font-semibold text-[#0E6B5E] dark:text-mint bg-[#E8F4F1] dark:bg-[#1A473E] px-2.5 py-0.5 rounded-full">
                  Status: Always Active
                </span>
              </div>
              <p>
                These cookies are necessary for the journal to function properly and securely on your device. They support core features and cannot be disabled.
              </p>
              <p className="text-[12.5px] font-semibold text-[#2C3634] dark:text-[#9BC2B6]">
                Settings: Always On
              </p>
            </div>

            {/* 2. Functional Cookies */}
            <div className="rounded-xl border border-black/[0.07] dark:border-mint/15 bg-white dark:bg-[#0F2A25] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[14.5px] font-bold text-[#111C1A] dark:text-[#F2F9F6]">
                    2. Functional Cookies
                  </h3>
                  <span className="text-[12px] font-medium text-[#5A6865] dark:text-[#9BC2B6] bg-[#EDEAE6] dark:bg-[#173A33] px-2 py-0.5 rounded-full">
                    Status: Optional
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={functionalEnabled}
                  aria-label="Toggle Functional Cookies"
                  onClick={() => setFunctionalEnabled((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    functionalEnabled ? 'bg-[#0E6B5E] dark:bg-mint' : 'bg-[#D6D2CC] dark:bg-[#234C43]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white dark:bg-[#0F2A25] shadow-sm transition duration-200 ${
                      functionalEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <p>
                These cookies enable additional convenience features and help personalize your experience. They are not required for the core journaling functionality.
              </p>
              <p className="text-[12.5px] font-semibold text-[#2C3634] dark:text-[#9BC2B6]">
                Settings: {functionalEnabled ? 'Allow' : 'Reject'}
              </p>
              <p>
                <strong className="text-[#111C1A] dark:text-[#F2F9F6]">Purpose:</strong> Enable optional features that improve usability and provide a more convenient experience.
              </p>
              <div>
                <p className="font-semibold text-[#111C1A] dark:text-[#F2F9F6]">Examples</p>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>Remembering user preferences.</li>
                  <li>Saving interface and display settings.</li>
                  <li>Supporting enhanced functionality.</li>
                </ul>
              </div>
              <p>
                <strong className="text-[#111C1A] dark:text-[#F2F9F6]">Retention:</strong> Stored only for the period necessary to support the selected functionality.
              </p>
            </div>

            {/* 3. Analytics Cookies */}
            <div className="rounded-xl border border-black/[0.07] dark:border-mint/15 bg-white dark:bg-[#0F2A25] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[14.5px] font-bold text-[#111C1A] dark:text-[#F2F9F6]">
                    3. Analytics Cookies
                  </h3>
                  <span className="text-[12px] font-medium text-[#5A6865] dark:text-[#9BC2B6] bg-[#EDEAE6] dark:bg-[#173A33] px-2 py-0.5 rounded-full">
                    Status: Optional
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analyticsEnabled}
                  aria-label="Toggle Analytics Cookies"
                  onClick={() => setAnalyticsEnabled((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    analyticsEnabled ? 'bg-[#0E6B5E] dark:bg-mint' : 'bg-[#D6D2CC] dark:bg-[#234C43]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white dark:bg-[#0F2A25] shadow-sm transition duration-200 ${
                      analyticsEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <p>
                These cookies help us understand how users interact with the journal and measure product performance.
              </p>
              <p className="text-[12.5px] font-semibold text-[#2C3634] dark:text-[#9BC2B6]">
                Settings: {analyticsEnabled ? 'Allow' : 'Reject'}
              </p>
              <p>
                <strong className="text-[#111C1A] dark:text-[#F2F9F6]">Purpose:</strong> If enabled, analytics functionality may be activated after you provide consent. No third-party analytics provider is currently configured.
              </p>
              <div>
                <p className="font-semibold text-[#111C1A] dark:text-[#F2F9F6]">Examples</p>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>Anonymous page and feature usage statistics.</li>
                  <li>Product performance measurements.</li>
                  <li>Error and reliability monitoring.</li>
                </ul>
              </div>
              <p>
                <strong className="text-[#111C1A] dark:text-[#F2F9F6]">Retention:</strong> No analytics data is collected under this category until you opt in and an analytics provider is connected.
              </p>
              <p>
                <strong className="text-[#111C1A] dark:text-[#F2F9F6]">Terms:</strong> Analytics cookies are disabled by default. We will not activate analytics or measurement scripts without your consent.
              </p>
              <p>
                You can reject analytics cookies and continue using all core journal features. You can also change or withdraw your consent at any time through Cookie Preferences.
              </p>
            </div>

            {/* Your Privacy Matters */}
            <div className="rounded-xl bg-[#F8F7F5] dark:bg-[#13332C] p-3.5 border border-black/[0.05] dark:border-mint/10">
              <h3 className="text-[13.5px] font-bold text-[#111C1A] dark:text-[#F2F9F6]">
                Your Privacy Matters
              </h3>
              <p className="mt-1 text-[13px]">
                You can update your cookie preferences whenever you wish. Closing this window without saving will not enable any optional cookies.
              </p>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="px-5 py-4 sm:px-6 border-t border-black/[0.07] dark:border-mint/15 bg-[#FAF9F7] dark:bg-[#0B211D]/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowPreferences(false);
                onDecline();
              }}
              className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#EDEAE6] hover:bg-[#E3DFDA] dark:bg-[#163831] dark:hover:bg-[#1E483F] px-3 py-2 text-[13px] font-semibold text-[#2C3634] dark:text-[#EDF7F3] transition-colors cursor-pointer whitespace-nowrap"
            >
              Reject Optional Cookies
            </button>
            <button
              type="button"
              onClick={() => {
                setShowPreferences(false);
                if (functionalEnabled || analyticsEnabled) {
                  onAccept();
                } else {
                  onDecline();
                }
              }}
              className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#EDEAE6] hover:bg-[#E3DFDA] dark:bg-[#163831] dark:hover:bg-[#1E483F] px-3 py-2 text-[13px] font-semibold text-[#2C3634] dark:text-[#EDF7F3] transition-colors cursor-pointer whitespace-nowrap"
            >
              Save My Preferences
            </button>
            <button
              type="button"
              onClick={() => {
                setShowPreferences(false);
                onAccept();
              }}
              className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#0E6B5E] hover:bg-[#0A5349] dark:bg-mint dark:text-ink dark:hover:bg-white px-3 py-2 text-[13px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Accept All Cookies
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] w-[calc(100vw-2rem)] sm:w-[468px] max-w-[468px]"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div
        ref={dialogRef}
        className="rounded-[20px] bg-white dark:bg-[#0F2A25] text-[#111C1A] dark:text-[#EDF7F3] border border-black/[0.08] dark:border-mint/20 shadow-[0_14px_40px_-8px_rgba(12,35,30,0.18)] p-5 sm:p-6 animate-fade-up"
      >
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F4F1] dark:bg-[#163D35] text-[#0E6B5E] dark:text-mint shrink-0">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h2
                id="cookie-consent-title"
                className="text-[15.5px] font-bold leading-snug text-[#111C1A] dark:text-[#F2F9F6] pt-0.5"
              >
                {copy.title}
              </h2>

              <button
                type="button"
                onClick={onDismiss}
                aria-label={copy.closeLabel}
                className="rounded-lg p-1.5 -mr-1.5 -mt-1 text-[#5A6865] hover:text-[#111C1A] hover:bg-black/[0.04] dark:text-[#9BC2B6] dark:hover:text-[#EDF7F3] dark:hover:bg-[#173F37] cursor-pointer shrink-0 transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <p
              id="cookie-consent-desc"
              className="mt-2 text-[13.5px] leading-[1.55] text-[#4B5855] dark:text-[#CBE4DB]"
            >
              {copy.body}{' '}
              <button
                type="button"
                onClick={onOpenPolicy}
                className="font-semibold text-[#0E6B5E] dark:text-mint hover:underline underline-offset-2 cursor-pointer inline"
              >
                {copy.learnMore}
              </button>
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setShowPreferences(true)}
            className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#EDEAE6] hover:bg-[#E3DFDA] dark:bg-[#163831] dark:hover:bg-[#1E483F] px-3 py-2 text-[13.5px] font-semibold text-[#2C3634] dark:text-[#EDF7F3] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.reviewManage}
          </button>
          <button
            type="button"
            onClick={onDecline}
            className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#EDEAE6] hover:bg-[#E3DFDA] dark:bg-[#163831] dark:hover:bg-[#1E483F] px-3 py-2 text-[13.5px] font-semibold text-[#2C3634] dark:text-[#EDF7F3] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.rejectOptional}
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="min-h-[42px] inline-flex items-center justify-center rounded-xl bg-[#0E6B5E] hover:bg-[#0A5349] dark:bg-mint dark:text-ink dark:hover:bg-white px-3 py-2 text-[13.5px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
