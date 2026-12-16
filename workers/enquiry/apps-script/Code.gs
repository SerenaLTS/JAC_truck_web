const RECIPIENT = 'jactrucks@ltsauto.com.au';

function authorizeMailSending() {
  MailApp.getRemainingDailyQuota();
}

function doPost(event) {
  const properties = PropertiesService.getScriptProperties();
  const expectedSecret = properties.getProperty('WORKER_SHARED_SECRET');

  try {
    const payload = JSON.parse(event.postData.contents);
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: 'unauthorized' });
    }

    const fields = payload.fields || {};
    const allowedKinds = ['quick', 'fleet-evaluation', 'eoi'];
    if (!allowedKinds.includes(payload.kind) || !payload.requestId) {
      return jsonResponse({ ok: false, error: 'invalid-request' });
    }
    if (!fields.firstName || !fields.lastName || !fields.email || !fields.phone) {
      return jsonResponse({ ok: false, error: 'missing-fields' });
    }

    const labels = {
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
    const values = Object.keys(labels)
      .filter(function (key) { return fields[key]; })
      .map(function (key) { return labels[key] + ': ' + fields[key]; });
    const kindLabel = payload.topic === 'brochure'
      ? 'Request Brochure'
      : payload.kind === 'fleet-evaluation'
      ? 'Fleet Evaluation'
      : payload.kind === 'eoi' ? 'Express Interest' : 'Website Enquiry';
    const subject = 'JAC Trucks ' + kindLabel + ': ' + fields.firstName + ' ' + fields.lastName;
    const body = kindLabel + '\n\n' + values.join('\n');

    MailApp.sendEmail({
      to: RECIPIENT,
      subject: subject,
      body: body,
      replyTo: fields.email,
      name: 'JAC Trucks Website',
    });

    return jsonResponse({ ok: true, requestId: payload.requestId });
  } catch (error) {
    return jsonResponse({ ok: false, error: 'send-failed' });
  }
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
