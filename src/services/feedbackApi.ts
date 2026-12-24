import { FEEDBACK_API_URL, FeedbackCategory } from '../config/feedbackConfig';

export interface FeedbackPayload {
  fullName: string;
  email: string;
  category: FeedbackCategory;
  rating: number;
  message: string;
  /** Honeypot field for basic spam protection; must remain empty. */
  website?: string;
}

export interface FeedbackApiResponse {
  ok: boolean;
  message?: string;
  error?: string;
  timestamp?: string;
}

/**
 * Submits feedback to the Google Apps Script Web App endpoint.
 * Uses text/plain to avoid CORS preflight while still sending valid JSON
 * that Google Apps Script parses via e.postData.contents.
 */
export async function submitFeedback(
  payload: FeedbackPayload,
  signal?: AbortSignal
): Promise<FeedbackApiResponse> {
  if (!FEEDBACK_API_URL) {
    throw new Error(
      'Feedback endpoint is not configured. Please set VITE_FEEDBACK_API_URL in your environment.'
    );
  }

  let response: Response;
  try {
    response = await fetch(FEEDBACK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Request was cancelled.');
    }
    throw new Error(
      'Network error: Unable to reach the feedback server. Please check your connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(`Server responded with status ${response.status}. Please try again.`);
  }

  let data: FeedbackApiResponse;
  try {
    data = (await response.json()) as FeedbackApiResponse;
  } catch {
    throw new Error(
      'Received an unreadable response from the feedback server. Your submission could not be verified.'
    );
  }

  if (!data || data.ok !== true) {
    throw new Error(data?.error || 'Failed to submit feedback. Please try again.');
  }

  return data;
}
