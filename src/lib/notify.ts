import "server-only";
import { getAdminClient } from "./supabase-admin";
import { toE164, formatDisplay } from "./phone";
import { SITE, reviewLink } from "@/data/site";
import { DEFAULT_REVIEW_TEMPLATE, REVIEW_TEMPLATE_KEY, renderReviewMessage, validateReviewTemplate } from "./review-template";

/* ============================================================================
   NOTIFICATION ROUTING

   Three recipient roles:

   DEVELOPER  hardcoded below. Receives a copy of every operational alert so
              the system can be watched during testing. Not an env var on
              purpose: it should not silently change with a deploy.

   OWNER      OWNER_SMS_NUMBER. The business owner alerts. Set to Gibson's
              number during testing, swapped to Jaydin's once handed over.

   CUSTOMER   the lead or contact. Always opt-out checked, never sent without
              stored consent.
   ============================================================================ */

/** Gibson. Monitoring copy of every operational alert. */
export const DEVELOPER_SMS = "+16783161454";

export type Audience = "customer" | "owner" | "developer";

/** "gutter-cleaning" -> "Gutter Cleaning". Used so service names read cleanly
 *  in alerts instead of as lowercase slugs. */
function titleCase(s: string): string {
  return s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function ownerNumber(): string | null {
  return toE164(process.env.OWNER_SMS_NUMBER ?? "") ?? null;
}

/** Internal recipients, de-duplicated so one number never gets two copies. */
function internalRecipients(): { to: string; audience: Audience }[] {
  const owner = ownerNumber();
  const list: { to: string; audience: Audience }[] = [];
  if (owner) list.push({ to: owner, audience: "owner" });
  if (DEVELOPER_SMS !== owner) list.push({ to: DEVELOPER_SMS, audience: "developer" });
  return list;
}

/* ---------------------------------------------------------------- opt-outs */

export async function isOptedOut(phone: string): Promise<boolean> {
  const admin = getAdminClient();
  if (!admin) return false;
  const { data } = await admin
    .from("gl_sms_optouts")
    .select("opted_out")
    .eq("phone", phone)
    .maybeSingle();
  return Boolean(data?.opted_out);
}

export async function setOptOut(phone: string, optedOut: boolean, reason: string, source: string) {
  const admin = getAdminClient();
  if (!admin) return;
  await admin.from("gl_sms_optouts").upsert(
    { phone, opted_out: optedOut, reason, source, updated_at: new Date().toISOString() },
    { onConflict: "phone" }
  );
}

/* ------------------------------------------------------------------- send */

type SendArgs = {
  to: string;
  body: string;
  template: string;
  audience: Audience;
  leadId?: string;
  jobId?: string;
  contactId?: string;
};

/** What happened to one outbound message, for callers that need to show it. */
export type SendResult = {
  status: "sent" | "suppressed" | "skipped" | "error";
  error: string | null;
  logId: string | null;
};

/**
 * Single exit point for every outbound message.
 * Checks opt-out first, logs the attempt either way, and never throws:
 * a failed text must not fail the request that triggered it.
 */
export async function send({ to, body, template, audience, leadId, jobId, contactId }: SendArgs): Promise<SendResult> {
  const admin = getAdminClient();
  const from = process.env.TELNYX_FROM_NUMBER;
  const apiKey = process.env.TELNYX_API_KEY;
  const profile = process.env.TELNYX_MESSAGING_PROFILE_ID;

  const log = async (
    status: SendResult["status"],
    providerId: string | null,
    error: string | null,
    suppressed = false
  ): Promise<SendResult> => {
    let logId: string | null = null;
    if (admin) {
      const { data } = await admin.from("gl_sms_log").insert({
      direction: "outbound",
      to_number: to,
      from_number: from ?? null,
      body,
      template,
      audience,
      suppressed,
      lead_id: leadId ?? null,
      job_id: jobId ?? null,
      contact_id: contactId ?? null,
      provider_id: providerId,
      status,
      error,
      }).select("id").maybeSingle();
      logId = (data?.id as string | undefined) ?? null;
    }
    return { status, error, logId };
  };

  // STOP is honoured for every audience. If an internal number opts out the
  // log records it as suppressed, which is how you diagnose "why did the
  // alerts stop" instead of guessing.
  if (await isOptedOut(to)) {
    return log("suppressed", null, "recipient opted out", true);
  }

  if (!apiKey || !from) {
    return log("skipped", null, "TELNYX env not configured");
  }

  try {
    const res = await fetch("https://api.telnyx.com/v2/messages", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, text: body, ...(profile ? { messaging_profile_id: profile } : {}) }),
    });
    const json = await res.json().catch(() => null);
    if (res.ok) return log("sent", json?.data?.id ?? null, null);
    return log("error", null, JSON.stringify(json?.errors ?? res.status));
  } catch (e) {
    return log("error", null, e instanceof Error ? e.message : "unknown");
  }
}

/** Fan an operational alert out to the owner and the developer copy. */
async function alertInternal(body: string, template: string, ids: { leadId?: string; jobId?: string } = {}) {
  await Promise.all(
    internalRecipients().map((r) => send({ ...r, body, template, ...ids }))
  );
}

/* --------------------------------------------------------------- messages */

export async function notifyNewLead(lead: {
  id: string; name: string; phone: string; city: string | null; zip?: string | null;
  services: string[]; photoCount: number; outOfArea: boolean;
}) {
  const svc = lead.services.map(titleCase).join(", ") || "Not Specified";
  const photos = `${lead.photoCount} Photo${lead.photoCount === 1 ? "" : "s"}`;
  const place =
    [lead.city, lead.zip].filter(Boolean).join(" ") || "No City Or ZIP";
  const where = lead.outOfArea && lead.zip ? `${place} (Outside Regular Area)` : place;
  await alertInternal(
    `New Estimate Request\n` +
      `${lead.name} \u00b7 ${formatDisplay(lead.phone)}\n` +
      `${where} \u00b7 ${svc}\n` +
      `${photos}\n${SITE.url}/admin/leads/${lead.id}`,
    "owner-new-lead",
    { leadId: lead.id }
  );
}

export async function notifyQuoteSent(lead: {
  id: string; name: string; phone: string; amount: number;
}) {
  const first = lead.name.split(/\s+/)[0];
  await send({
    to: lead.phone,
    audience: "customer",
    template: "customer-quote",
    leadId: lead.id,
    body:
      `Green Line Lawn Care: Hi ${first}, your quote is $${lead.amount.toFixed(0)}. ` +
      `Reply YES to get on the schedule, or reply with any questions. Reply STOP to opt out.`,
  });
}

export async function notifyJobScheduled(job: {
  id: string; title: string; startsAt: string; phone: string | null; name: string | null;
}) {
  if (!job.phone) return;
  await send({
    to: job.phone,
    audience: "customer",
    template: "customer-scheduled",
    jobId: job.id,
    body:
      `Green Line Lawn Care: You're booked for ${laDate(job.startsAt)} at ${laTime(job.startsAt)}. ` +
      `We'll text the morning of. Reply STOP to opt out.`,
  });
}

export async function notifyReminder(job: {
  id: string; startsAt: string; phone: string; name: string | null;
}) {
  await send({
    to: job.phone,
    audience: "customer",
    template: "customer-reminder",
    jobId: job.id,
    body:
      `Green Line Lawn Care: Reminder, we're scheduled at your property tomorrow, ` +
      `${laDate(job.startsAt)}, around ${laTime(job.startsAt)}. ` +
      `Please unlock gates and secure pets. Reply STOP to opt out.`,
  });
}

export async function notifyEnRoute(job: { id: string; phone: string; etaMin: number }) {
  await send({
    to: job.phone,
    audience: "customer",
    template: "customer-enroute",
    jobId: job.id,
    body: `Green Line Lawn Care: On our way, about ${job.etaMin} minutes out. Reply STOP to opt out.`,
  });
}

export async function notifyCompleted(job: { id: string; phone: string }) {
  await send({
    to: job.phone,
    audience: "customer",
    template: "customer-complete",
    jobId: job.id,
    body:
      `Green Line Lawn Care: All done for today. Walks and drive are blown off. ` +
      `Anything you'd like handled differently next visit, just reply. Reply STOP to opt out.`,
  });
}

/** The saved review text from Settings, or the default if none is saved
 *  (or the saved one is somehow unusable). */
export async function getReviewTemplate(): Promise<string> {
  const admin = getAdminClient();
  if (!admin) return DEFAULT_REVIEW_TEMPLATE;
  const { data } = await admin.from("gl_settings").select("value").eq("key", REVIEW_TEMPLATE_KEY).maybeSingle();
  const text = typeof data?.value?.text === "string" ? data.value.text : "";
  return text && !validateReviewTemplate(text) ? text : DEFAULT_REVIEW_TEMPLATE;
}

/** Texts a customer the Google review link, using the text saved in
 *  Settings. Sent by hand from the Customers page, one tap per customer,
 *  and logged in gl_review_requests. */
export async function notifyReviewRequest(contact: {
  id: string; phone: string; firstName: string | null;
}): Promise<SendResult> {
  const template = await getReviewTemplate();
  return send({
    to: contact.phone,
    audience: "customer",
    template: "customer-review",
    contactId: contact.id,
    body: renderReviewMessage(template, contact.firstName, reviewLink()),
  });
}

/** A customer texted the alerts number (usually a reply to one of our
 *  texts). That number is not watched by anyone, so forward the message to
 *  the owner and the developer copy with who it is and where to answer. */
export async function notifyInboundReply(msg: {
  from: string; text: string; name: string | null; leadId: string | null;
}) {
  const who = msg.name ? `${msg.name} \u00b7 ${formatDisplay(msg.from)}` : formatDisplay(msg.from);
  const link = msg.leadId ? `\n${SITE.url}/admin/leads/${msg.leadId}` : "";
  await alertInternal(
    `Customer Text Reply\n${who}\n"${msg.text.slice(0, 600)}"\n` +
      `Text or call them back from your phone at ${formatDisplay(msg.from)}.${link}`,
    "owner-inbound-reply",
    msg.leadId ? { leadId: msg.leadId } : {}
  );
}

export async function notifySystem(message: string) {
  await send({
    to: DEVELOPER_SMS,
    audience: "developer",
    template: "system-alert",
    body: `Green Line system: ${message}`,
  });
}

/* ----------------------------------------------------------------- format */

function laDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles", weekday: "long", month: "short", day: "numeric",
  });
}
function laTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit",
  });
}
