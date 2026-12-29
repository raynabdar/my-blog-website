# Email setup for newsletter and contact briefs

The live site runs on Vercel, whose filesystem is read-only. Newsletter subscribers and “Send a brief” messages therefore go through [Resend](https://resend.com) instead of local JSON files.

Receiving mail at `raynabdar.me` already uses **Cloudflare Email Routing**. Keep those MX records. Only add Resend’s sending records, and keep a single SPF TXT record on any hostname that already has one.

Do not invent DNS values. Copy every Resend hostname, target, and TXT string from the Resend dashboard for this domain.

## 1. Create a Resend account

1. Open [https://resend.com](https://resend.com) and create an account.
2. In the Resend dashboard, create an API key with permission to send email and manage contacts.
3. Copy the key. It is shown once. This value is `RESEND_API_KEY`.

## 2. Verify `raynabdar.me` as a sending domain

1. In Resend, open **Domains** and add `raynabdar.me`.
2. Leave Resend receiving/inbound **off**. Incoming mail should continue to use Cloudflare Email Routing (`route1.mx.cloudflare.net`, `route2.mx.cloudflare.net`, `route3.mx.cloudflare.net`).
3. Prefer Resend’s **Sign in to Cloudflare** button if it is offered. Otherwise add the records manually in Cloudflare DNS for `raynabdar.me`.
4. Copy each record exactly as Resend displays it:
   - Type (`MX`, `TXT`, or `CNAME`)
   - Name / host
   - Value / content / mail server
   - Priority, if Resend shows one
5. In Cloudflare, paste the host without the domain suffix. For example, if Resend shows `send.raynabdar.me`, enter `send`. If it shows `resend._domainkey.raynabdar.me`, enter `resend._domainkey`.
6. Set Cloudflare proxy status to **DNS only** for any CNAME Resend asks you to add.
7. Click **Verify DNS Records** in Resend. Verification is often quick and can take up to 72 hours.

Resend’s current Cloudflare guide places sending SPF on a subdomain such as `send`, and DKIM on a host such as `resend._domainkey`. Use whatever hosts and values the dashboard shows for this domain.

### SPF must stay a single record

A hostname may have only one SPF TXT record.

The live root record today is:

```txt
v=spf1 include:_spf.mx.cloudflare.net ~all
```

That include is required for Cloudflare Email Routing.

- If Resend asks for SPF on a **subdomain** such as `send.raynabdar.me`, add that subdomain TXT as shown. Leave the root Cloudflare SPF record unchanged.
- If Resend asks you to add its include to the **root** `raynabdar.me` SPF record, edit the existing TXT. Do not create a second SPF record. Merge both includes into one value, using the exact include Resend shows:

```txt
v=spf1 include:_spf.mx.cloudflare.net include:<paste-resend-include-here> ~all
```

Keep `~all` (or the qualifier Resend requires) at the end. After saving, confirm Cloudflare still has only one SPF TXT on that hostname.

## 3. Create an Audience / Segment and copy its ID

Resend now stores people as global Contacts and groups them into Segments. Older dashboards still label this an Audience. Either ID works with `RESEND_AUDIENCE_ID`.

1. In Resend, open **Audience**.
2. Create a Segment or Audience named something like `Newsletter`.
3. Copy its ID. This value is `RESEND_AUDIENCE_ID`.

A Contact must belong to that Segment to receive a Broadcast later.

## 4. Add environment variables in Vercel and redeploy

In the Vercel project for this site, open **Settings → Environment Variables** and add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | The Resend API key from step 1 |
| `RESEND_AUDIENCE_ID` | The Audience or Segment ID from step 3 |
| `NEWSLETTER_FROM_EMAIL` | `Rayn Abdar <hey@raynabdar.me>` |
| `CONTACT_TO_EMAIL` | `hey@raynabdar.me` |

Apply them to Production, Preview, and Development as needed.

Then **redeploy** the latest production deployment. Environment variable changes do not apply until a new deploy.

Optional local setup:

```bash
cp .env.example .env.local
# paste the same values into .env.local
npm run dev
```

## What each form does after setup

- Newsletter subscribe adds the email as a Resend Contact on the configured Audience/Segment and sends a welcome email from `NEWSLETTER_FROM_EMAIL`.
- Newsletter unsubscribe marks that Contact as unsubscribed.
- The subscriber count is read from Resend and cached briefly. If the count cannot be loaded, the site hides the badge.
- **Send a brief** emails the note to `CONTACT_TO_EMAIL` with `reply-to` set to the visitor’s address.
- The Cal.com scheduler is unchanged.
- If `RESEND_API_KEY` is missing, the brief form opens a prefilled `mailto:hey@raynabdar.me` so visitors can still send the note.
