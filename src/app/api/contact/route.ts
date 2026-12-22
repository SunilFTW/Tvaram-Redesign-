import {
  contactSchema,
  toContactFieldErrors,
  type ContactFailure,
  type ContactPayload,
  type ContactSuccess,
} from "@/lib/contact";
import { site } from "@/lib/site";

/**
 * Validates a contact enquiry and composes an email the visitor can review in
 * their own mail app. This route never sends or stores a message — it only
 * returns a `mailto:` URL, a subject line and a plain-text body.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 6;
const MAX_BODY_BYTES = 24_000;
const MAX_TRACKED_CLIENTS = 5_000;

// Best-effort, per-instance sliding window. This resets whenever the server
// process recycles and is not shared between instances — fine for a concept
// site, not a substitute for a durable rate limiter in production.
const requestLog = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return (first || realIp || "unknown").slice(0, 64);
}

function pruneRequestLog(now: number) {
  for (const [key, timestamps] of requestLog) {
    const recent = timestamps.filter((time) => now - time < WINDOW_MS);
    if (recent.length === 0) requestLog.delete(key);
    else requestLog.set(key, recent);
  }
}

function checkRateLimit(key: string, now: number) {
  const recent = (requestLog.get(key) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000),
    );
    requestLog.set(key, recent);
    return { allowed: false as const, retryAfterSeconds };
  }

  recent.push(now);
  requestLog.set(key, recent);

  if (requestLog.size > MAX_TRACKED_CLIENTS) {
    pruneRequestLog(now);
    // If pruning did not free enough room, drop the oldest tracked client.
    if (requestLog.size > MAX_TRACKED_CLIENTS) {
      const oldestKey = requestLog.keys().next().value;
      if (oldestKey !== undefined && oldestKey !== key) {
        requestLog.delete(oldestKey);
      }
    }
  }

  return { allowed: true as const, retryAfterSeconds: 0 };
}

function json(body: ContactSuccess | ContactFailure, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function failure(error: string, status: number, extra?: Partial<ContactFailure>, headers?: HeadersInit) {
  return json({ ok: false, error, ...extra }, status, headers);
}

/** Normalise line endings and strip control characters that break mailto links. */
function clean(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim();
}

function composeEmail(data: ContactPayload) {
  const name = clean(data.name);
  const email = clean(data.email);
  const company = clean(data.company);
  const product = clean(data.product);
  const topic = clean(data.topic);
  const message = clean(data.message);

  const subjectParts = [topic];
  if (product) subjectParts.push(product);
  const subject = `${subjectParts.join(" · ")} — ${name}`;

  const lines = [
    "Hi Tvaram team,",
    "",
    message,
    "",
    "—",
    `Name: ${name}`,
    `Email: ${email}`,
  ];

  if (company) lines.push(`Company: ${company}`);
  if (product) lines.push(`Product of interest: ${product}`);
  lines.push(`Topic: ${topic}`);

  const body = lines.join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { to: site.email, subject, body, mailto };
}

export async function POST(request: Request) {
  const now = Date.now();
  const key = clientKey(request);
  const rate = checkRateLimit(key, now);

  if (!rate.allowed) {
    return failure(
      `Too many attempts from this connection. Please wait about ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s), or email ${site.email} directly.`,
      429,
      undefined,
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return failure("That message is too large to process.", 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return failure("We couldn’t read that request. Please try again.", 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return failure("That message is too large to process.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return failure("The request wasn’t valid JSON.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return failure(
      "Please check the highlighted fields and try again.",
      400,
      { fieldErrors: toContactFieldErrors(parsed.error) },
    );
  }

  // Honeypot: answer generically without composing anything.
  if (parsed.data.website.trim() !== "") {
    return failure(
      `We couldn’t prepare that message. Please email ${site.email} directly.`,
      400,
    );
  }

  return json({ ok: true, ...composeEmail(parsed.data) }, 200);
}

export function GET() {
  return failure("Use POST to prepare a contact message.", 405, undefined, {
    Allow: "POST",
  });
}
