import { ApiError } from "../api/client";
import type { NewTrip } from "../api/trips";

// Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so the properties never carry the user's or account's id.
type TrackPropertyValue = string | number | boolean | string[];
export type TrackProperties = Record<string, TrackPropertyValue>;

declare global {
  interface Window {
    pendo?: {
      track?: (eventName: string, properties?: TrackProperties) => void;
    };
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: string, properties: TrackProperties = {}): void {
  try {
    window.pendo?.track?.(eventName, properties);
  } catch {
    // Tracking must never break the app.
  }
}

/** The HTTP status of a failed API call, or "network_error" when the request got no answer. */
export function errorStatusOf(e: unknown): string {
  return e instanceof ApiError ? String(e.status) : "network_error";
}

/** Keeps free-text values short, so the event stays under Pendo's size limit. */
export function shortText(value: string, maxLength = 100): string {
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

// Trip dates are "YYYY-MM-DD" strings. Compare them as UTC calendar days.
function dayNumber(date: string): number {
  const [year, month, day] = date.split("-").map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

/** The number of days in a trip, counting the start and end days. */
export function tripLengthDays(trip: Pick<NewTrip, "startDate" | "endDate">): number {
  return dayNumber(trip.endDate) - dayNumber(trip.startDate) + 1;
}

/** The number of days from today (the visitor's local date) to a trip's start date. */
export function daysUntil(date: string): number {
  const today = new Date();
  const todayNumber = Math.round(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / DAY_MS);
  return dayNumber(date) - todayNumber;
}
