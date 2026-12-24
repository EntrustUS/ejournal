export const FEEDBACK_CATEGORIES = [
  'Bug Report',
  'Feature Request',
  'General Feedback',
  'UI/UX',
  'Other',
] as const;

export type FeedbackCategory = (typeof FEEDBACK_CATEGORIES)[number];

export const FEEDBACK_MAX_NAME_LENGTH = 100;
export const FEEDBACK_MAX_EMAIL_LENGTH = 160;
export const FEEDBACK_MAX_MESSAGE_LENGTH = 1500;

/**
 * Centralized Google Apps Script Web App endpoint URL.
 * Configured via VITE_FEEDBACK_API_URL in .env / .env.local.
 */
export const FEEDBACK_API_URL: string = (
  import.meta.env.VITE_FEEDBACK_API_URL ?? ''
).trim();
