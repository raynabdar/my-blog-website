const CAL_API_BASE = "https://api.cal.com/v2";

export interface CalEventType {
  id: number;
  title: string;
  slug: string;
  lengthInMinutes: number;
}

export interface CalSlotOption {
  value: string;
  label: string;
  iso: string;
}

function getCalKey(): string | null {
  const key = process.env.CAL_API_KEY?.trim();
  return key && key.length > 10 ? key : null;
}

function calHeaders(apiVersion: string): Record<string, string> {
  const key = getCalKey();
  return {
    Authorization: `Bearer ${key ?? ""}`,
    "Content-Type": "application/json",
    "cal-api-version": apiVersion,
  };
}

export function isCalConfigured(): boolean {
  return getCalKey() !== null;
}

export async function getCalEventType(): Promise<CalEventType | null> {
  const key = getCalKey();
  if (!key) return null;

  const configuredId = process.env.CAL_EVENT_TYPE_ID?.trim();
  try {
    const res = await fetch(`${CAL_API_BASE}/event-types`, {
      method: "GET",
      headers: calHeaders("2024-06-14"),
      cache: "no-store",
    });
    if (!res.ok) return null;

    const json = (await res.json()) as {
      data?: { eventTypeGroups?: Array<{ eventTypes?: CalEventType[] }> } | CalEventType[];
    };

    const list: CalEventType[] = Array.isArray(json.data)
      ? json.data
      : (json.data?.eventTypeGroups ?? []).flatMap((g) => g.eventTypes ?? []);

    if (list.length === 0) return null;
    if (configuredId) {
      const match = list.find((et) => String(et.id) === configuredId);
      if (match) return match;
    }
    return list[0];
  } catch {
    return null;
  }
}

export async function getCalAvailableSlots(
  date: string,
  timeZone: string
): Promise<{ eventType: CalEventType | null; slots: CalSlotOption[]; source: "cal.com" | "fallback" }> {
  const eventType = await getCalEventType();
  if (!eventType) {
    return { eventType: null, slots: [], source: "fallback" };
  }

  try {
    const startTime = `${date}T00:00:00.000Z`;
    const endTime = `${date}T23:59:59.999Z`;
    const params = new URLSearchParams({
      startTime,
      endTime,
      eventTypeId: String(eventType.id),
      timeZone,
    });

    const res = await fetch(`${CAL_API_BASE}/slots/available?${params.toString()}`, {
      method: "GET",
      headers: calHeaders("2024-08-13"),
      cache: "no-store",
    });
    if (!res.ok) {
      return { eventType, slots: [], source: "fallback" };
    }

    const json = (await res.json()) as {
      data?: { slots?: Record<string, Array<{ time: string }>> };
    };

    const dayBuckets = json.data?.slots ?? {};
    const flatTimes = Object.values(dayBuckets)
      .flat()
      .map((entry) => entry.time)
      .filter((t): t is string => typeof t === "string" && t.length > 0)
      .slice(0, 16);

    const slots: CalSlotOption[] = flatTimes.map((iso) => {
      const parsed = new Date(iso);
      const label = Number.isNaN(parsed.getTime())
        ? iso
        : parsed.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone,
          });
      return { value: iso, label, iso };
    });

    return { eventType, slots, source: "cal.com" };
  } catch {
    return { eventType, slots: [], source: "fallback" };
  }
}

export async function createCalBooking(input: {
  eventTypeId: number;
  startIso: string;
  name: string;
  email: string;
  timeZone: string;
  notes: string;
}): Promise<{ ok: boolean; bookingUid?: string; error?: string }> {
  if (!getCalKey()) {
    return { ok: false, error: "Cal.com API key is not configured." };
  }

  try {
    const res = await fetch(`${CAL_API_BASE}/bookings`, {
      method: "POST",
      headers: calHeaders("2024-08-13"),
      body: JSON.stringify({
        eventTypeId: input.eventTypeId,
        start: input.startIso,
        attendee: {
          name: input.name,
          email: input.email,
          timeZone: input.timeZone,
        },
        metadata: {
          notes: input.notes,
        },
      }),
    });

    if (!res.ok) {
      return { ok: false, error: "Cal.com declined this slot. Please try another time." };
    }

    const json = (await res.json()) as { data?: { uid?: string; id?: number | string } };
    const uid = json.data?.uid || (json.data?.id ? String(json.data.id) : undefined);
    return { ok: true, bookingUid: uid };
  } catch {
    return { ok: false, error: "Could not reach Cal.com right now." };
  }
}
