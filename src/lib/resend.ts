const RESEND_API = "https://api.resend.com";

export interface ResendContact {
  id: string;
  email: string;
  unsubscribed?: boolean;
}

interface ResendListResponse {
  data?: ResendContact[];
  has_more?: boolean;
}

export function getResendApiKey(): string {
  return process.env.RESEND_API_KEY?.trim() || "";
}

export function getResendAudienceId(): string {
  return process.env.RESEND_AUDIENCE_ID?.trim() || "";
}

export function isResendEmailConfigured(): boolean {
  return getResendApiKey().length > 0;
}

export function isNewsletterStoreConfigured(): boolean {
  return isResendEmailConfigured() && getResendAudienceId().length > 0;
}

export function getNewsletterFromEmail(): string {
  return process.env.NEWSLETTER_FROM_EMAIL?.trim() || "Rayn Abdar <hey@raynabdar.me>";
}

export function getContactToEmail(): string {
  return process.env.CONTACT_TO_EMAIL?.trim() || "hey@raynabdar.me";
}

async function resendFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const apiKey = getResendApiKey();
  return fetch(`${RESEND_API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
}

async function readJson<T>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function sendResendEmail(payload: {
  from: string;
  to: string | string[];
  subject: string;
  text: string;
  reply_to?: string;
}): Promise<boolean> {
  if (!isResendEmailConfigured()) return false;
  try {
    const res = await resendFetch("/emails", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function getResendContact(email: string): Promise<ResendContact | null> {
  try {
    const encoded = encodeURIComponent(email);
    const current = await resendFetch(`/contacts/${encoded}`);
    if (current.ok) {
      const data = await readJson<ResendContact>(current);
      if (data?.email || data?.id) return data;
    }

    const audienceId = getResendAudienceId();
    if (!audienceId) return null;

    const legacy = await resendFetch(`/audiences/${encodeURIComponent(audienceId)}/contacts/${encoded}`);
    if (!legacy.ok) return null;
    return readJson<ResendContact>(legacy);
  } catch {
    return null;
  }
}

async function addContactToAudience(contactIdOrEmail: string): Promise<boolean> {
  const audienceId = getResendAudienceId();
  if (!audienceId) return false;
  try {
    const res = await resendFetch(
      `/contacts/${encodeURIComponent(contactIdOrEmail)}/segments/${encodeURIComponent(audienceId)}`,
      { method: "POST" }
    );
    return res.ok || res.status === 409;
  } catch {
    return false;
  }
}

async function confirmExistingSubscription(
  email: string
): Promise<"already" | "resubscribed" | "error"> {
  const again = await getResendContact(email);
  if (again && again.unsubscribed !== true) {
    return (await addContactToAudience(again.id || email)) ? "already" : "error";
  }
  if (again?.unsubscribed === true) {
    try {
      const retry = await resendFetch(`/contacts/${encodeURIComponent(again.id || email)}`, {
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: false }),
      });
      if (retry.ok) {
        return (await addContactToAudience(again.id || email)) ? "resubscribed" : "error";
      }
    } catch {
      return "error";
    }
  }
  return "error";
}

export async function subscribeResendContact(email: string): Promise<"created" | "already" | "resubscribed" | "error"> {
  try {
    const existing = await getResendContact(email);
    if (existing && existing.unsubscribed !== true) {
      return (await addContactToAudience(existing.id || email)) ? "already" : "error";
    }

    if (existing && existing.unsubscribed === true) {
      const encoded = encodeURIComponent(existing.id || email);
      const updated = await resendFetch(`/contacts/${encoded}`, {
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: false }),
      });
      if (updated.ok) {
        return (await addContactToAudience(existing.id || email)) ? "resubscribed" : "error";
      }

      const audienceId = getResendAudienceId();
      if (audienceId) {
        const legacy = await resendFetch(
          `/audiences/${encodeURIComponent(audienceId)}/contacts/${encodeURIComponent(email)}`,
          {
            method: "PATCH",
            body: JSON.stringify({ unsubscribed: false }),
          }
        );
        if (legacy.ok) return "resubscribed";
      }
      return "error";
    }

    const audienceId = getResendAudienceId();
    const created = await resendFetch("/contacts", {
      method: "POST",
      body: JSON.stringify({
        email,
        unsubscribed: false,
        segments: audienceId ? [{ id: audienceId }] : undefined,
      }),
    });

    if (created.ok) return "created";

    if (created.status === 409 || created.status === 422) {
      const confirmed = await confirmExistingSubscription(email);
      if (confirmed !== "error") return confirmed;
    }

    if (audienceId) {
      const legacy = await resendFetch(`/audiences/${encodeURIComponent(audienceId)}/contacts`, {
        method: "POST",
        body: JSON.stringify({ email, unsubscribed: false }),
      });
      if (legacy.ok) return "created";
      if (legacy.status === 409 || legacy.status === 422) {
        return confirmExistingSubscription(email);
      }
    }

    return "error";
  } catch {
    return "error";
  }
}

export async function unsubscribeResendContact(email: string): Promise<boolean> {
  try {
    const encoded = encodeURIComponent(email);
    const updated = await resendFetch(`/contacts/${encoded}`, {
      method: "PATCH",
      body: JSON.stringify({ unsubscribed: true }),
    });
    if (updated.ok || updated.status === 404) return true;

    const audienceId = getResendAudienceId();
    if (!audienceId) return false;

    const legacy = await resendFetch(
      `/audiences/${encodeURIComponent(audienceId)}/contacts/${encoded}`,
      {
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: true }),
      }
    );
    return legacy.ok || legacy.status === 404;
  } catch {
    return false;
  }
}

const COUNT_TTL_MS = 60_000;
const COUNT_PAGE_LIMIT = 50;
let countCache: { count: number; expiresAt: number } | null = null;
let countGeneration = 0;

async function listAudienceContacts(): Promise<ResendContact[] | null> {
  const audienceId = getResendAudienceId();
  if (!audienceId) return null;

  const contacts: ResendContact[] = [];
  let after: string | undefined;
  const encodedAudience = encodeURIComponent(audienceId);

  for (let page = 0; page < COUNT_PAGE_LIMIT; page += 1) {
    const params = new URLSearchParams({ limit: "100" });
    if (after) params.set("after", after);

    let res = await resendFetch(`/segments/${encodedAudience}/contacts?${params.toString()}`);
    if (!res.ok) {
      params.set("segment_id", audienceId);
      res = await resendFetch(`/contacts?${params.toString()}`);
    }
    if (!res.ok) {
      res = await resendFetch(`/audiences/${encodedAudience}/contacts?${params.toString()}`);
    }
    if (!res.ok) return null;

    const payload = await readJson<ResendListResponse>(res);
    if (!payload || !Array.isArray(payload.data)) return null;
    const batch = payload.data;
    contacts.push(...batch);
    if (!payload.has_more) return contacts;
    if (batch.length === 0) return null;
    after = batch[batch.length - 1]?.id;
    if (!after) return null;
  }

  return null;
}

export async function getNewsletterSubscriberCount(): Promise<number | null> {
  if (!isNewsletterStoreConfigured()) return null;
  if (countCache && Date.now() < countCache.expiresAt) return countCache.count;

  const generation = countGeneration;
  try {
    const contacts = await listAudienceContacts();
    if (!contacts) return null;
    const count = contacts.filter((contact) => contact.unsubscribed !== true).length;
    if (generation === countGeneration) {
      countCache = { count, expiresAt: Date.now() + COUNT_TTL_MS };
    }
    return count;
  } catch {
    return null;
  }
}

export function invalidateNewsletterCountCache(): void {
  countGeneration += 1;
  countCache = null;
}
