// The Google review request text, editable from Settings in the admin.
// Pure functions only, so the editor can preview with the exact same logic
// the server uses to send.

export const REVIEW_TEMPLATE_KEY = "review_request_template";

export const FIRST_NAME_TAG = "{first_name}";
export const REVIEW_LINK_TAG = "{review_link}";

export const DEFAULT_REVIEW_TEMPLATE =
  "Green Line Lawn Care: Hi {first_name}, thanks for having us out. If you were happy with the work, " +
  "a quick Google review helps a small business like ours a lot: {review_link} Reply STOP to opt out.";

export const REVIEW_TEMPLATE_MAX = 480;

/** Problems that would stop the text from working, or null when it is fine. */
export function validateReviewTemplate(text: string): string | null {
  const t = text.trim();
  if (!t) return "The message can't be empty.";
  if (!t.includes(REVIEW_LINK_TAG)) return `Keep ${REVIEW_LINK_TAG} in the message, that is where the review link goes.`;
  if (t.length > REVIEW_TEMPLATE_MAX) return `Keep it under ${REVIEW_TEMPLATE_MAX} characters.`;
  return null;
}

/**
 * Fills in the name and link. A customer with no first name on file gets
 * "there", so "Hi {first_name}," reads "Hi there,". Opt-out wording is
 * required on every customer text, so it is added if the template lost it.
 */
export function renderReviewMessage(template: string, firstName: string | null, reviewUrl: string): string {
  const name = firstName?.trim() || "there";
  let out = template.trim().split(FIRST_NAME_TAG).join(name).split(REVIEW_LINK_TAG).join(reviewUrl);
  if (!/\bSTOP\b/.test(out)) out = `${out} Reply STOP to opt out.`;
  return out.replace(/\s+/g, " ").trim();
}

/** Text segments the carrier bills for: 160 characters each, 153 once split. */
export function smsSegments(text: string): number {
  if (text.length <= 160) return 1;
  return Math.ceil(text.length / 153);
}
