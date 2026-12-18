/**
 * Abstracted enquiry submission handler.
 * Supports VITE_FORM_MODE = "web3forms" (default) | "php"
 */
export async function submitEnquiry(payload) {
  const mode = (import.meta.env.VITE_FORM_MODE || 'web3forms').toLowerCase();

  // Client-side spam guard: honeypot & minimum fill time (2.5s)
  if (payload.website) {
    throw new Error('Spam check failed.');
  }
  if (typeof payload.elapsedMs === 'number' && payload.elapsedMs < 2500) {
    throw new Error('Please take a moment to review your details before submitting.');
  }

  const subject = `New lead: ${payload.fullName} (${payload.project})`;

  if (mode === 'php') {
    const endpoint = import.meta.env.VITE_PHP_ENDPOINT || '/server/enquiry.php';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, subject }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Unable to submit enquiry right now.');
    }
    return data;
  }

  // Default: Web3Forms
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
    throw new Error('Form service is not configured yet (missing VITE_WEB3FORMS_KEY).');
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject,
      from_name: 'Ram India Corp Website',
      full_name: payload.fullName,
      mobile: payload.mobile,
      email: payload.email || 'Not provided',
      project: payload.project,
      configuration: payload.configuration || 'Not specified',
      schedule_site_visit: payload.scheduleVisit ? 'Yes' : 'No',
      nri_whatsapp: payload.isNri ? 'Yes' : 'No',
      source: payload.source || 'Website Enquiry Form',
      botcheck: payload.website || '',
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Unable to submit enquiry right now.');
  }
  return data;
}

/** Newsletter signup, sent through the same service as enquiries. */
export async function submitNewsletter(email) {
  const mode = (import.meta.env.VITE_FORM_MODE || 'web3forms').toLowerCase();
  let endpoint = import.meta.env.VITE_PHP_ENDPOINT || '/server/enquiry.php';
  let body = { type: 'newsletter', email };

  if (mode !== 'php') {
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      throw new Error('Form service is not configured yet (missing VITE_WEB3FORMS_KEY).');
    }
    endpoint = 'https://api.web3forms.com/submit';
    body = {
      access_key: accessKey,
      subject: 'New newsletter signup',
      from_name: 'Ram India Corp Website',
      email,
    };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Unable to subscribe right now.');
  }
}
