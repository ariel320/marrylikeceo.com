/**
 * ─────────────────────────────────────────────────────────────
 *  FROM HEARTBREAK TO FINDING THE ONE — SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────
 *
 *  The /free-live-event landing page (hero, details card,
 *  sticky bar, final CTA) reads everything date/link related from here.
 *
 *  TO GO LIVE: fill in dateISO, dateDisplay, dayOfWeek, timeDisplay and
 *  lumaUrl. Until `dateISO` is set, the page hides the date line and shows
 *  "Date announced soon" instead. Until `lumaUrl` is set, every button
 *  falls back to the /events page.
 *
 *  Then add a matching entry to EVENTS in src/config/events.ts so the
 *  homepage banner and /events list pick it up.
 */

export const HEARTBREAK_EVENT = {
  /** ISO datetime WITH offset, e.g. "2026-12-15T19:00:00-05:00" (December is Eastern Standard Time: -05:00). */
  dateISO: "2026-12-06T12:00:00-05:00",
  /** e.g. "December 15, 2026" */
  dateDisplay: "December 6, 2026",
  /** e.g. "Tuesday" */
  dayOfWeek: "Sunday",
  /** e.g. "7:00 PM ET" */
  timeDisplay: "12:00 PM ET",
  format: "Live Virtual Event",
  /** Direct link to this event's registration page on Luma. */
  lumaUrl: "https://luma.com/11a3jvhp",
} as const;

export const isHeartbreakDateSet = (): boolean => HEARTBREAK_EVENT.dateISO.length > 0;

/** Where every "Reserve my place" button goes. */
export const getHeartbreakCtaHref = (): string =>
  HEARTBREAK_EVENT.lumaUrl.startsWith("https://") ? HEARTBREAK_EVENT.lumaUrl : "/events";

export const isHeartbreakCtaExternal = (): boolean =>
  HEARTBREAK_EVENT.lumaUrl.startsWith("https://");
