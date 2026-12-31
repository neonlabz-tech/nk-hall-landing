import type { HallId } from "@/types/hall";

export type AvailabilityStatus = "Available" | "Booked" | "Hold";

export interface HallBookedSlot {
  date: string;
  eventTime?: string;
  status: "Booked" | "Hold";
}

export interface MonthlyAvailabilityResponse {
  NK1: HallBookedSlot[];
  NK2: HallBookedSlot[];
}

export interface SingleDateAvailabilityResponse {
  hall: HallId;
  date: string;
  available: boolean;
  status: AvailabilityStatus;
}

/**
 * Single centralized helper reading the Admin Dashboard REST API base URL
 * from NEXT_PUBLIC_DASHBOARD_API_URL (never hardcoded in components).
 */
export function getDashboardApiUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_DASHBOARD_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export async function fetchMonthlyAvailability(
  month: string,
  signal?: AbortSignal,
): Promise<{
  data: MonthlyAvailabilityResponse | null;
  error: boolean;
}> {
  const baseUrl = getDashboardApiUrl();
  if (!baseUrl) {
    return { data: null, error: true };
  }

  try {
    const response = await fetch(
      `${baseUrl}/api/public/availability?month=${encodeURIComponent(month)}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
      },
    );

    if (!response.ok) {
      return { data: null, error: true };
    }

    const json = (await response.json()) as Partial<MonthlyAvailabilityResponse>;
    return {
      data: {
        NK1: Array.isArray(json.NK1) ? json.NK1 : [],
        NK2: Array.isArray(json.NK2) ? json.NK2 : [],
      },
      error: false,
    };
  } catch {
    return { data: null, error: true };
  }
}

export async function checkHallDateAvailability(
  hall: HallId,
  date: string,
): Promise<{
  data: SingleDateAvailabilityResponse | null;
  error: boolean;
}> {
  const baseUrl = getDashboardApiUrl();
  if (!baseUrl) {
    return { data: null, error: true };
  }

  try {
    const response = await fetch(
      `${baseUrl}/api/public/availability?hall=${encodeURIComponent(hall)}&date=${encodeURIComponent(date)}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return { data: null, error: true };
    }

    const json = (await response.json()) as SingleDateAvailabilityResponse;
    return { data: json, error: false };
  } catch {
    return { data: null, error: true };
  }
}
