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
}

async function addContactToAudience(contactIdOrEmail: string): Promise<void> {
  const audienceId = getResendAudienceId();
  if (!audienceId) return;
  const encodedContact = encodeURIComponent(contactIdOrEmail);
  const encodedAudience = encodeURIComponent(audienceId);
  await resendFetch(`/contacts/${encodedContact}/segments/${encodedAudience}`, {
    method: "POST",
  }).catch(() => undefined);
}

export async function subscribeResendContact(email: string): Promise<"created" | "already" | "resubscribed" | "error"> {
  const existing = await getResendContact(email);
  if (existing && existing.unsubscribed !== true) {
    await addContactToAudience(existing.id || email);
    return "already";
  }

  if (existing && existing.unsubscribed === true) {
    const encoded = encodeURIComponent(existing.id || email);
    const updated = await resendFetch(`/contacts/${encoded}`, {
      method: "PATCH",
      body: JSON.stringify({ unsubscribed: false }),
    });
    if (updated.ok) {
      await addContactToAudience(existing.id || email);
      return "resubscribed";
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
    const again = await getResendContact(email);
    if (again && again.unsubscribed !== true) return "already";
    if (again?.unsubscribed === true) {
      const retry = await resendFetch(`/contacts/${encodeURIComponent(again.id || email)}`, {
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: false }),
      });
      if (retry.ok) {
        await addContactToAudience(again.id || email);
        return "resubscribed";
      }
    }
  }

  if (audienceId) {
    const legacy = await resendFetch(`/audiences/${encodeURIComponent(audienceId)}/contacts`, {
      method: "POST",
      body: JSON.stringify({ email, unsubscribed: false }),
    });
    if (legacy.ok) return "created";
    if (legacy.status === 409 || legacy.status === 422) return "already";
  }

  return "error";
}

export async function unsubscribeResendContact(email: string): Promise<boolean> {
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
}

const COUNT_TTL_MS = 60_000;
let countCache: { count: number; expiresAt: number } | null = null;

async function listAudienceContacts(): Promise<ResendContact[] | null> {
  const audienceId = getResendAudienceId();
  if (!audienceId) return null;

  const contacts: ResendContact[] = [];
  let after: string | undefined;
  const encodedAudience = encodeURIComponent(audienceId);

  for (let page = 0; page < 20; page += 1) {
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
    const batch = Array.isArray(payload?.data) ? payload.data : [];
    contacts.push(...batch);
    if (!payload?.has_more || batch.length === 0) break;
    after = batch[batch.length - 1]?.id;
    if (!after) break;
  }

  return contacts;
}

export async function getNewsletterSubscriberCount(): Promise<number | null> {
  if (!isNewsletterStoreConfigured()) return null;
  if (countCache && Date.now() < countCache.expiresAt) return countCache.count;

  try {
    const contacts = await listAudienceContacts();
    if (!contacts) return null;
    const count = contacts.filter((contact) => contact.unsubscribed !== true).length;
    countCache = { count, expiresAt: Date.now() + COUNT_TTL_MS };
    return count;
  } catch {
    return null;
  }
}

export function invalidateNewsletterCountCache(): void {
  countCache = null;
}
