import { useEffect, useState } from 'react';
import type { Locale } from '../i18n/locales';
import { urlFor, type RoutePath } from '../seo/routes';
import './CookieConsentModal.css';

const STORAGE_KEY = 'epaper_cookie_consent';

interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  personalization: boolean;
  updatedAt: string;
}

interface CookieConsentModalProps {
  locale: Locale;
  onNavigate: (url: string) => void;
}

function readSavedConsent(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookiePreferences;
  } catch {
    return null;
  }
}

function saveConsent(prefs: CookiePreferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage may be unavailable in restricted browsing modes.
  }
}

export default function CookieConsentModal({ locale, onNavigate }: CookieConsentModalProps) {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [personalization, setPersonalization] = useState(true);

  useEffect(() => {
    if (!readSavedConsent()) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      personalization: true,
      updatedAt: new Date().toISOString(),
    });
    setVisible(false);
  };

  const handleSavePreferences = () => {
    saveConsent({
      necessary: true,
      analytics,
      personalization,
      updatedAt: new Date().toISOString(),
    });
    setVisible(false);
  };

  const openPolicy = (route: RoutePath) => {
    setVisible(false);
    onNavigate(urlFor(locale, route));
  };

  return (
    <div
      className="cookie-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
    >
      <div className="cookie-modal">
        <div className="cookie-modal__header">
          <span className="cookie-modal__badge" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01" />
              <path d="M16 15.5v.01" />
              <path d="M12 12v.01" />
              <path d="M11 17v.01" />
              <path d="M7 14v.01" />
            </svg>
          </span>
          <h2 id="cookie-modal-title" className="cookie-modal__title">
            {managing ? 'Manage Cookie Preferences' : 'Your Privacy & Cookie Choices'}
          </h2>
        </div>

        {!managing ? (
          <>
            <p className="cookie-modal__body">
              ePaper Journal uses cookies to ensure reliable site functionality, understand how
              visitors use our platform, and remember your reading and theme preferences.{' '}
              <a
                href={urlFor(locale, '/cookie-policy/')}
                className="cookie-modal__link"
                onClick={(e) => {
                  e.preventDefault();
                  openPolicy('/cookie-policy/');
                }}
              >
                Cookie Notice
              </a>
            </p>
            <p className="cookie-modal__note">
              Please see our{' '}
              <a
                href={urlFor(locale, '/privacy-policy/')}
                className="cookie-modal__link"
                onClick={(e) => {
                  e.preventDefault();
                  openPolicy('/privacy-policy/');
                }}
              >
                Privacy Notice
              </a>{' '}
              for more information.
            </p>

            <div className="cookie-modal__actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--secondary"
                onClick={() => setManaging(true)}
              >
                Manage my preferences
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={handleAcceptAll}
              >
                Accept All Cookies
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="cookie-modal__body">
              Choose which optional cookies you allow ePaper Journal to use. Strictly necessary
              cookies remain active to keep core navigation and theme settings working.
            </p>

            <div className="cookie-prefs">
              <div className="cookie-pref-item">
                <div className="cookie-pref-item__info">
                  <p className="cookie-pref-item__name">Strictly Necessary</p>
                  <p className="cookie-pref-item__desc">
                    Required for core site navigation, security, and saving your consent choice.
                  </p>
                </div>
                <span className="cookie-pref-item__always">Always active</span>
              </div>

              <div className="cookie-pref-item">
                <div className="cookie-pref-item__info">
                  <p className="cookie-pref-item__name">Analytics &amp; Performance</p>
                  <p className="cookie-pref-item__desc">
                    Helps us understand page performance and improve the ePaper Journal experience.
                  </p>
                </div>
                <label className="cookie-switch" aria-label="Toggle Analytics and Performance cookies">
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                  />
                  <span className="cookie-switch__slider" />
                </label>
              </div>

              <div className="cookie-pref-item">
                <div className="cookie-pref-item__info">
                  <p className="cookie-pref-item__name">Preferences &amp; Personalization</p>
                  <p className="cookie-pref-item__desc">
                    Remembers your preferred language, reading theme, and layout options.
                  </p>
                </div>
                <label className="cookie-switch" aria-label="Toggle Preferences and Personalization cookies">
                  <input
                    type="checkbox"
                    checked={personalization}
                    onChange={(e) => setPersonalization(e.target.checked)}
                  />
                  <span className="cookie-switch__slider" />
                </label>
              </div>
            </div>

            <div className="cookie-modal__actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--secondary"
                onClick={() => setManaging(false)}
              >
                Back
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={handleSavePreferences}
              >
                Save Preferences
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
