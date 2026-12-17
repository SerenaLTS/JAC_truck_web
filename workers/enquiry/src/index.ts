interface EnquiryPayload {
  kind?: unknown;
  topic?: unknown;
  requestId?: unknown;
  submissionUrl?: unknown;
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  postcode?: unknown;
  company?: unknown;
  fleetSize?: unknown;
  state?: unknown;
  comments?: unknown;
  privacyConsent?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
}

interface AppEnv extends Env {
  GOOGLE_APPS_SCRIPT_SHARED_SECRET?: string;
  TURNSTILE_SECRET?: string;
}

const MAX_BODY_BYTES = 12_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_LIMITS: Record<string, number> = {
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 30,
  postcode: 4,
  company: 150,
  fleetSize: 60,
  state: 3,
  comments: 3000,
};

const ALLOWED_TOPICS = new Set(['', 'brochure']);

function json(data: unknown, status: number, origin?: string): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function allowedOrigins(env: AppEnv): string[] {
  return env.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean);
}

function clean(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  if (normalized.length > maxLength) return null;
  return normalized;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function fieldsFrom(payload: EnquiryPayload): Record<string, string> | null {
  const result: Record<string, string> = {};
  for (const [name, limit] of Object.entries(FIELD_LIMITS)) {
    const value = clean(payload[name as keyof EnquiryPayload] ?? '', limit);
    if (value === null) return null;
    result[name] = value;
  }
  return result;
}

async function handleEnquiry(
  request: Request,
  env: AppEnv,
  origin: string,
): Promise<Response> {
  const contentLength = Number(request.headers.get('Content-Length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) return json({ error: 'Request is too large.' }, 413, origin);
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) {
    return json({ error: 'Expected JSON.' }, 415, origin);
  }

  let payload: EnquiryPayload;
  try {
    if (!request.body) return json({ error: 'Invalid request.' }, 400, origin);
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return json({ error: 'Request is too large.' }, 413, origin);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    payload = JSON.parse(new TextDecoder().decode(bytes)) as EnquiryPayload;
  } catch {
    return json({ error: 'Invalid request.' }, 400, origin);
  }

  // Silently accept the hidden honeypot field without sending spam.
  if (typeof payload.website === 'string' && payload.website.trim()) {
    return json({ ok: true }, 200, origin);
  }

  if (!['quick', 'fleet-evaluation', 'eoi'].includes(String(payload.kind))) {
    return json({ error: 'Invalid enquiry type.' }, 400, origin);
  }
  const topic = clean(payload.topic ?? '', 40);
  if (topic === null || !ALLOWED_TOPICS.has(topic)) {
    return json({ error: 'Invalid enquiry topic.' }, 400, origin);
  }
  if (topic === 'brochure' && payload.kind !== 'eoi') {
    return json({ error: 'Invalid enquiry topic.' }, 400, origin);
  }
  if (payload.privacyConsent !== true) {
    return json({ error: 'Consent is required.' }, 400, origin);
  }
  if (typeof payload.requestId !== 'string' || !/^[0-9a-f-]{36}$/i.test(payload.requestId)) {
    return json({ error: 'Invalid request.' }, 400, origin);
  }

  const fields = fieldsFrom(payload);
  if (!fields || !fields.firstName || !fields.lastName || !fields.phone || !EMAIL_PATTERN.test(fields.email)) {
    return json({ error: 'Please check the required fields.' }, 400, origin);
  }
  if (payload.kind === 'fleet-evaluation' && (!fields.company || !/^[0-9]{4}$/.test(fields.postcode))) {
    return json({ error: 'Please check the company and postcode fields.' }, 400, origin);
  }
  if (payload.kind === 'eoi' && !/^[0-9]{4}$/.test(fields.postcode)) {
    return json({ error: 'Please check the postcode field.' }, 400, origin);
  }
  if (payload.kind === 'quick' && !fields.state) {
    return json({ error: 'Please select your state.' }, 400, origin);
  }

  if (typeof payload.turnstileToken !== 'string' || !payload.turnstileToken || payload.turnstileToken.length > 2048) {
    return json({ error: 'Please complete the security check and try again.' }, 403, origin);
  }
  if (!env.TURNSTILE_SECRET) {
    return json({ error: 'Security verification is not configured.' }, 503, origin);
  }

  let verification: { success?: boolean; hostname?: string; action?: string };
  try {
    const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET,
        response: payload.turnstileToken,
        remoteip: request.headers.get('CF-Connecting-IP') ?? undefined,
        idempotency_key: payload.requestId,
      }),
    });
    if (!verifyResponse.ok) throw new Error('Turnstile verification unavailable.');
    verification = await verifyResponse.json() as typeof verification;
  } catch {
    return json({ error: 'Security verification is temporarily unavailable. Please try again.' }, 503, origin);
  }

  let expectedHostname = '';
  try {
    expectedHostname = new URL(origin).hostname;
  } catch {
    return json({ error: 'Origin not allowed.' }, 403, origin);
  }
  if (verification.success !== true || verification.hostname !== expectedHostname || verification.action !== 'enquiry') {
    return json({ error: 'Please complete the security check and try again.' }, 403, origin);
  }

  let scriptUrl: URL;
  try {
    scriptUrl = new URL(env.GOOGLE_APPS_SCRIPT_URL);
  } catch {
    return json({ error: 'Email service is not configured.' }, 503, origin);
  }
  if (scriptUrl.protocol !== 'https:' || scriptUrl.hostname !== 'script.google.com' || !env.GOOGLE_APPS_SCRIPT_SHARED_SECRET) {
    return json({ error: 'Email service is not configured.' }, 503, origin);
  }

  const requestId = payload.requestId;
  const submittedAt = new Date().toISOString();
  const fallbackPath = payload.kind === 'fleet-evaluation'
    ? '/contact?tab=fleet-evaluation'
    : payload.kind === 'eoi'
      ? topic === 'brochure' ? '/contact?tab=eoi&topic=brochure' : '/contact?tab=eoi'
      : '/';
  let submissionUrl = `${origin}${fallbackPath}`;
  const requestedSubmissionUrl = clean(payload.submissionUrl ?? '', 2048);
  if (requestedSubmissionUrl) {
    try {
      const parsedSubmissionUrl = new URL(requestedSubmissionUrl);
      if (parsedSubmissionUrl.origin !== origin) {
        return json({ error: 'Invalid submission URL.' }, 400, origin);
      }
      const sanitizedUrl = new URL(parsedSubmissionUrl.pathname, origin);
      for (const key of ['tab', 'topic', 'model']) {
        const value = parsedSubmissionUrl.searchParams.get(key);
        if (value && value.length <= 100) sanitizedUrl.searchParams.set(key, value);
      }
      submissionUrl = sanitizedUrl.toString();
    } catch {
      return json({ error: 'Invalid submission URL.' }, 400, origin);
    }
  }
  const referer = origin;
  const fieldsToSave = [
    requestId,
    submittedAt,
    String(payload.kind),
    fields.firstName,
    fields.lastName,
    fields.email,
    fields.phone,
    fields.postcode,
    fields.company,
    fields.fleetSize,
    fields.state,
    fields.comments,
    submittedAt,
    'pending',
  ];
  try {
    await env.DB.prepare(
      `INSERT OR IGNORE INTO enquiries (
        id, submitted_at, kind, first_name, last_name, email, phone, postcode,
        company, fleet_size, state, comments, consented_at, email_status, topic
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(...fieldsToSave, topic).run();

    const existing = await env.DB.prepare(
      'SELECT email_status FROM enquiries WHERE id = ?',
    ).bind(requestId).first<{ email_status: string }>();
    if (existing?.email_status === 'sent') return json({ ok: true }, 200, origin);
  } catch {
    return json({ error: 'Could not save your enquiry. Please try again.' }, 503, origin);
  }

  const kind = String(payload.kind);
  const labels: Record<string, string> = {
    kind: 'Enquiry type',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone',
    postcode: 'Postcode',
    company: 'Company',
    fleetSize: 'Current fleet size',
    state: 'State',
    comments: 'Comments',
  };
  const rows = Object.entries(fields)
    .filter(([, value]) => value.length > 0)
    .map(([name, value]) => `<p><strong>${labels[name]}:</strong> ${escapeHtml(value)}</p>`)
    .join('');
  const typeLabel = topic === 'brochure'
    ? 'Request Brochure'
    : kind === 'fleet-evaluation' ? 'Fleet Evaluation' : kind === 'eoi' ? 'Express Interest' : 'Website Enquiry';

  try {
    const mailResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.GOOGLE_APPS_SCRIPT_SHARED_SECRET,
        requestId,
        kind,
        topic,
        referer,
        submissionUrl,
        submittedAt,
        fields,
      }),
    });
    const mailResult = await mailResponse.json() as { ok?: boolean; requestId?: string };
    if (!mailResponse.ok || mailResult.ok !== true || mailResult.requestId !== requestId) {
      throw new Error('Email service rejected the request.');
    }
    await env.DB.prepare(
      "UPDATE enquiries SET email_status = 'sent' WHERE id = ?",
    ).bind(requestId).run();
  } catch {
    try {
      await env.DB.prepare(
        "UPDATE enquiries SET email_status = 'failed' WHERE id = ?",
      ).bind(requestId).run();
    } catch {
      // Preserve the original delivery failure response if status update fails.
    }
    return json({ error: 'Your enquiry was saved, but email notification failed. Please try again.' }, 502, origin);
  }

  return json({ ok: true }, 200, origin);
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/enquiry') return json({ error: 'Not found.' }, 404);

    const origin = request.headers.get('Origin') ?? '';
    const origins = allowedOrigins(env);
    if (!origin || !origins.includes(origin)) return json({ error: 'Origin not allowed.' }, 403);

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
          Vary: 'Origin',
        },
      });
    }
    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed.' }, 405, origin);
    }
    return handleEnquiry(request, env, origin);
  },
} satisfies ExportedHandler<AppEnv>;
