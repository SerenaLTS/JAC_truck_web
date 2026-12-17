export type EnquiryKind = 'quick' | 'fleet-evaluation' | 'eoi';

type EnquirySubmission = {
  kind: EnquiryKind;
  topic?: string;
  turnstileToken: string;
  [key: string]: string | boolean;
};

export function enquiryEndpoint(): string {
  return import.meta.env.VITE_ENQUIRY_API_URL?.trim() ?? '';
}

export async function sendEnquiry(
  form: HTMLFormElement,
  kind: EnquiryKind,
): Promise<void> {
  const endpoint = enquiryEndpoint();
  if (!endpoint) throw new Error('not-configured');

  const formData = new FormData(form);
  const fields: Record<string, string | boolean> = {};
  const turnstileToken = formData.get('turnstileToken');
  if (typeof turnstileToken !== 'string' || !turnstileToken) {
    throw new Error('turnstile-required');
  }
  for (const [key, value] of formData.entries()) {
    if (key !== 'turnstileToken' && typeof value === 'string') fields[key] = value;
  }
  fields.privacyConsent = formData.get('privacyConsent') === 'on';
  const requestId = form.dataset.enquiryRequestId ?? crypto.randomUUID();
  form.dataset.enquiryRequestId = requestId;
  const currentUrl = new URL(window.location.href);
  const submissionUrl = new URL(currentUrl.pathname, currentUrl.origin);
  for (const key of ['tab', 'topic', 'model']) {
    const value = currentUrl.searchParams.get(key);
    if (value) submissionUrl.searchParams.set(key, value);
  }

  const response = await fetch(`${endpoint.replace(/\/$/, '')}/api/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...fields,
      kind,
      requestId,
      submissionUrl: submissionUrl.toString(),
      turnstileToken,
    } satisfies EnquirySubmission),
  });
  if (!response.ok) throw new Error('send-failed');
  delete form.dataset.enquiryRequestId;
}
