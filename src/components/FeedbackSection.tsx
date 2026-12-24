import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MessageSquareHeart,
  PartyPopper,
  RotateCcw,
  Send,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_MAX_EMAIL_LENGTH,
  FEEDBACK_MAX_MESSAGE_LENGTH,
  FEEDBACK_MAX_NAME_LENGTH,
  FeedbackCategory,
} from '../config/feedbackConfig';
import { submitFeedback } from '../services/feedbackApi';
import './FeedbackSection.css';

interface FeedbackSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  category: FeedbackCategory;
  rating: number;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  fullName?: string;
  email?: string;
  category?: string;
  rating?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  category: 'General Feedback',
  rating: 0,
  message: '',
  website: '',
};

const RATING_LABELS: Record<number, string> = {
  1: 'Needs work',
  2: 'Fair',
  3: 'Good',
  4: 'Great',
  5: 'Love it!',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FeedbackSection({ isOpen, onClose }: FeedbackSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedName, setSubmittedName] = useState<string>('');
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => {
      setStatus(null);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = state.fullName.trim();
    const trimmedEmail = state.email.trim();
    const trimmedMessage = state.message.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (trimmedName.length > FEEDBACK_MAX_NAME_LENGTH) {
      nextErrors.fullName = `Full name must be ${FEEDBACK_MAX_NAME_LENGTH} characters or fewer.`;
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (
      trimmedEmail.length > FEEDBACK_MAX_EMAIL_LENGTH ||
      !EMAIL_REGEX.test(trimmedEmail)
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!FEEDBACK_CATEGORIES.includes(state.category)) {
      nextErrors.category = 'Please select a feedback category.';
    }

    if (state.rating < 1 || state.rating > 5) {
      nextErrors.rating = 'Please select a rating from 1 to 5 stars.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter your feedback message.';
    } else if (trimmedMessage.length > FEEDBACK_MAX_MESSAGE_LENGTH) {
      nextErrors.message = `Feedback message must be ${FEEDBACK_MAX_MESSAGE_LENGTH} characters or fewer.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setStatus(null);
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const firstName = form.fullName.trim().split(/\s+/)[0] || '';
      await submitFeedback({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        category: form.category,
        rating: form.rating,
        message: form.message.trim(),
        website: form.website,
      });

      setSubmittedName(firstName);
      setForm(INITIAL_FORM);
      setErrors({});
      setHoverRating(0);
      setStatus(null);
      setIsSubmitted(true);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Unable to submit feedback right now. Please try again.';
      setStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitAnother = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setHoverRating(0);
    setStatus(null);
    setSubmittedName('');
    setIsSubmitted(false);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setStatus(null);
    onClose();
  };

  const remainingChars = FEEDBACK_MAX_MESSAGE_LENGTH - form.message.length;
  const activeRating = hoverRating || form.rating;

  const confettiPieces = Array.from({ length: 24 }, (_, idx) => idx);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-night/60 dark:bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="feedback-modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-paper-card dark:bg-[#0F2A24] border border-forest/15 dark:border-mint/20 p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close feedback modal"
          className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper-soft dark:bg-[#081A17] text-ink-muted hover:text-ink dark:text-[#A9C7BE] dark:hover:text-[#EDF7F3] border border-forest/12 dark:border-mint/15 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {isSubmitted ? (
          <div
            className="feedback-success-view relative overflow-hidden py-8 sm:py-10 px-2 sm:px-6 text-center"
            role="status"
            aria-live="polite"
          >
            {/* Confetti celebration layer */}
            <div className="feedback-confetti-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {confettiPieces.map((piece) => (
                <span
                  key={piece}
                  className={`feedback-confetti-piece feedback-confetti-${piece % 6}`}
                  style={
                    {
                      '--confetti-index': piece,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>

            {/* Celebration icon with pulse rings */}
            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
              <span className="feedback-success-ring feedback-success-ring-1" aria-hidden="true" />
              <span className="feedback-success-ring feedback-success-ring-2" aria-hidden="true" />
              <div className="feedback-success-badge relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-forest to-emerald-600 dark:from-mint dark:to-emerald-400 text-white dark:text-[#081A17] shadow-lg shadow-forest/25 dark:shadow-mint/20">
                <PartyPopper className="h-10 w-10" aria-hidden="true" />
              </div>
              <span className="feedback-sparkle feedback-sparkle-1" aria-hidden="true">
                <Sparkles className="h-4 w-4 text-coral dark:text-mint" />
              </span>
              <span className="feedback-sparkle feedback-sparkle-2" aria-hidden="true">
                <Sparkles className="h-3.5 w-3.5 text-forest dark:text-amber-300" />
              </span>
            </div>

            <div className="relative z-10 mx-auto max-w-md">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mint-wash/90 dark:bg-forest/35 border border-forest/15 dark:border-mint/20 text-forest dark:text-mint text-xs font-bold tracking-wider uppercase mb-3">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Feedback Received</span>
              </div>

              <h2
                id="feedback-heading"
                className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-[#EDF7F3] tracking-tight"
              >
                {submittedName
                  ? `Thank You for Your Feedback, ${submittedName}!`
                  : 'Thank You for Your Feedback!'}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-ink-muted dark:text-[#A9C7BE] leading-relaxed">
                We truly appreciate you taking the time to share your thoughts.
                Your input helps us make{' '}
                <span className="font-semibold text-forest dark:text-mint">
                  ePaper Journal
                </span>{' '}
                better for everyone.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleSubmitAnother}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-deep dark:bg-mint dark:hover:bg-[#76D4B0] text-white dark:text-[#081A17] px-6 py-3 text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Another Feedback</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-paper-soft hover:bg-mint-wash/60 dark:bg-[#081A17] dark:hover:bg-[#133830] text-ink dark:text-[#EDF7F3] border border-forest/15 dark:border-mint/20 px-6 py-3 text-sm font-bold transition-all cursor-pointer"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-wash/90 dark:bg-forest/35 border border-forest/15 dark:border-mint/20 text-forest dark:text-mint text-xs font-bold tracking-wider uppercase mb-3">
            <MessageSquareHeart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Share Your Feedback</span>
          </div>
          <h2
            id="feedback-heading"
            className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-[#EDF7F3] tracking-tight"
          >
            Help us shape{' '}
            <span className="text-forest dark:text-mint">ePaper Journal</span>
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted dark:text-[#A9C7BE]">
            Spotted a bug, have a feature idea, or want to share how you use the
            journal? We read every submission.
          </p>
        </div>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`feedback-banner mb-6 flex items-start gap-3 rounded-2xl p-4 text-sm font-semibold border ${status.type === 'success'
              ? 'bg-mint-wash/80 dark:bg-forest/30 text-forest dark:text-mint border-forest/20 dark:border-mint/25'
              : 'bg-coral/10 dark:bg-coral/15 text-coral-ink dark:text-coral-soft border-coral/30'
              }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field for basic spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="feedback-website">Website</label>
            <input
              id="feedback-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="feedback-full-name"
                className="block text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-[#A9C7BE] mb-2"
              >
                Full Name <span className="text-coral-ink dark:text-coral">*</span>
              </label>
              <input
                id="feedback-full-name"
                name="fullName"
                type="text"
                required
                maxLength={FEEDBACK_MAX_NAME_LENGTH}
                placeholder="Alex Rivera"
                value={form.fullName}
                onChange={(e) => {
                  setForm({ ...form, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'feedback-name-error' : undefined}
                className="feedback-input w-full rounded-xl border border-forest/18 dark:border-mint/18 bg-paper-soft/50 dark:bg-[#081A17]/80 focus:bg-paper dark:focus:bg-[#081A17] px-4 py-3 text-sm font-semibold text-ink dark:text-[#EDF7F3] placeholder:font-normal placeholder:text-ink-muted/55 dark:placeholder:text-[#A9C7BE]/45 disabled:opacity-60"
              />
              {errors.fullName && (
                <p
                  id="feedback-name-error"
                  className="mt-1.5 text-xs font-semibold text-coral-ink dark:text-coral-soft"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="feedback-email"
                className="block text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-[#A9C7BE] mb-2"
              >
                Email Address <span className="text-coral-ink dark:text-coral">*</span>
              </label>
              <input
                id="feedback-email"
                name="email"
                type="email"
                required
                maxLength={FEEDBACK_MAX_EMAIL_LENGTH}
                placeholder="alex@example.com"
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'feedback-email-error' : undefined}
                className="feedback-input w-full rounded-xl border border-forest/18 dark:border-mint/18 bg-paper-soft/50 dark:bg-[#081A17]/80 focus:bg-paper dark:focus:bg-[#081A17] px-4 py-3 text-sm font-semibold text-ink dark:text-[#EDF7F3] placeholder:font-normal placeholder:text-ink-muted/55 dark:placeholder:text-[#A9C7BE]/45 disabled:opacity-60"
              />
              {errors.email && (
                <p
                  id="feedback-email-error"
                  className="mt-1.5 text-xs font-semibold text-coral-ink dark:text-coral-soft"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div>
              <label
                htmlFor="feedback-category"
                className="block text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-[#A9C7BE] mb-2"
              >
                Feedback Category <span className="text-coral-ink dark:text-coral">*</span>
              </label>
              <div className="relative">
                <select
                  id="feedback-category"
                  name="category"
                  value={form.category}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      category: e.target.value as FeedbackCategory,
                    });
                    if (errors.category) setErrors({ ...errors, category: undefined });
                  }}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.category)}
                  className="feedback-input w-full appearance-none rounded-xl border border-forest/18 dark:border-mint/18 bg-paper-soft/50 dark:bg-[#081A17]/80 focus:bg-paper dark:focus:bg-[#081A17] pl-4 pr-10 py-3 text-sm font-semibold text-ink dark:text-[#EDF7F3] disabled:opacity-60 cursor-pointer"
                >
                  {FEEDBACK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-ink-muted dark:text-[#A9C7BE] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              </div>
              {errors.category && (
                <p className="mt-1.5 text-xs font-semibold text-coral-ink dark:text-coral-soft">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-[#A9C7BE] mb-2">
                Rating <span className="text-coral-ink dark:text-coral">*</span>
              </span>
              <div
                role="radiogroup"
                aria-label="Rating from 1 to 5 stars"
                className="flex items-center justify-between gap-2 rounded-xl border border-forest/18 dark:border-mint/18 bg-paper-soft/50 dark:bg-[#081A17]/80 px-3.5 py-2"
                onMouseLeave={() => setHoverRating(0)}
              >
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= activeRating;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={form.rating === star}
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                        disabled={isSubmitting}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => {
                          setForm({ ...form, rating: star });
                          if (errors.rating) setErrors({ ...errors, rating: undefined });
                        }}
                        className="feedback-star-btn p-1 rounded-lg focus-visible:outline-2 focus-visible:outline-forest disabled:opacity-60 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${filled
                            ? 'fill-coral text-coral'
                            : 'text-ink-muted/30 dark:text-[#A9C7BE]/25'
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-bold text-ink-muted dark:text-[#A9C7BE] whitespace-nowrap">
                  {activeRating > 0 ? RATING_LABELS[activeRating] : 'Select'}
                </span>
              </div>
              {errors.rating && (
                <p className="mt-1.5 text-xs font-semibold text-coral-ink dark:text-coral-soft">
                  {errors.rating}
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="feedback-message"
                className="block text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-[#A9C7BE]"
              >
                Feedback Message <span className="text-coral-ink dark:text-coral">*</span>
              </label>
              <span
                className={`text-xs font-semibold tabular-nums ${remainingChars < 100
                  ? 'text-coral-ink dark:text-coral-soft'
                  : 'text-ink-muted/80 dark:text-[#A9C7BE]/80'
                  }`}
              >
                {remainingChars} left
              </span>
            </div>
            <textarea
              id="feedback-message"
              name="message"
              required
              rows={4}
              maxLength={FEEDBACK_MAX_MESSAGE_LENGTH}
              placeholder="Tell us what's working well, what feels clunky, or what you'd love to see next..."
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: undefined });
              }}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'feedback-message-error' : undefined}
              className="feedback-input w-full rounded-xl border border-forest/18 dark:border-mint/18 bg-paper-soft/50 dark:bg-[#081A17]/80 focus:bg-paper dark:focus:bg-[#081A17] px-4 py-3 text-sm font-semibold text-ink dark:text-[#EDF7F3] placeholder:font-normal placeholder:text-ink-muted/55 dark:placeholder:text-[#A9C7BE]/45 resize-y min-h-[120px] disabled:opacity-60"
            />
            {errors.message && (
              <p
                id="feedback-message-error"
                className="mt-1.5 text-xs font-semibold text-coral-ink dark:text-coral-soft"
              >
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-ink-muted dark:text-[#A9C7BE] text-center sm:text-left">
              All fields marked <span className="text-coral-ink dark:text-coral font-bold">*</span> are required.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="feedback-submit-btn inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-deep dark:bg-mint dark:hover:bg-mint/90 text-white dark:text-night font-bold text-sm px-8 py-3.5 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Feedback</span>
                </>
              )}
            </button>
          </div>
        </form>
          </>
        )}
      </div>
    </div>
  );
}
