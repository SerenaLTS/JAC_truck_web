const RECIPIENT = 'jactrucks@ltsauto.com.au';
const PRIVACY_CONSENT_TEXT =
  'I agree that my information will be handled by JAC Trucks in accordance with their Privacy Policy.';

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

    const allowedKinds = ['quick', 'fleet-evaluation', 'eoi'];
    const topic = payload.topic || '';
    if (
      !allowedKinds.includes(payload.kind) ||
      !payload.requestId ||
      (topic && topic !== 'brochure') ||
      (topic === 'brochure' && payload.kind !== 'eoi')
    ) {
      return jsonResponse({ ok: false, error: 'invalid-request' });
    }

    const fields = payload.fields || {};
    if (!fields.firstName || !fields.lastName || !fields.email || !fields.phone) {
      return jsonResponse({ ok: false, error: 'missing-fields' });
    }

    const formName = getFormName(payload.kind, topic);
    const subject = 'Website Lead :: ' + formName;
    const submittedAt = formatSubmittedAt(payload.submittedAt);
    const referer = safeLine(payload.referer, 2048) || 'https://www.jactrucksaustralia.com.au';
    const submissionUrl = safeLine(payload.submissionUrl, 2048) || referer;
    const headerRows = [
      ['Lead ID', safeLine(payload.requestId, 100)],
      ['Referer', referer],
      ['Submission URL', submissionUrl],
      ['Time', submittedAt],
      ['Dealer', 'JAC Trucks Australia'],
      ['Form', formName],
    ];
    const fieldRows = getFieldRows(payload.kind, topic, fields);
    fieldRows.push(['Privacy Checkbox', PRIVACY_CONSENT_TEXT]);

    const body =
      'A lead has been received via your website\n\n' +
      headerRows.map(function (row) { return row[0] + ': ' + row[1]; }).join('\n') +
      '\n\nField | Value\n' +
      fieldRows.map(function (row) { return row[0] + ' | ' + row[1]; }).join('\n');

    const htmlRows = fieldRows.map(function (row) {
      return '<tr><th style="padding:8px 12px;text-align:left;border:1px solid #ddd;background:#f6f6f6">' +
        escapeHtml(row[0]) +
        '</th><td style="padding:8px 12px;border:1px solid #ddd">' +
        escapeHtml(row[1]) + '</td></tr>';
    }).join('');
    const htmlBody =
      '<p>A lead has been received via your website</p>' +
      '<p>' + headerRows.map(function (row) {
        return '<strong>' + escapeHtml(row[0]) + ':</strong> ' + escapeHtml(row[1]);
      }).join('<br>') + '</p>' +
      '<table style="border-collapse:collapse;width:100%;max-width:720px">' +
      '<thead><tr><th style="padding:8px 12px;text-align:left;border:1px solid #ddd">Field</th>' +
      '<th style="padding:8px 12px;text-align:left;border:1px solid #ddd">Value</th></tr></thead>' +
      '<tbody>' + htmlRows + '</tbody></table>';

    MailApp.sendEmail({
      to: RECIPIENT,
      subject: subject,
      body: body,
      htmlBody: htmlBody,
      replyTo: fields.email,
      name: 'JAC Trucks Website',
    });

    return jsonResponse({ ok: true, requestId: payload.requestId });
  } catch (error) {
    return jsonResponse({ ok: false, error: 'send-failed' });
  }
}

function getFormName(kind, topic) {
  if (topic === 'brochure') return 'Request Brochure';
  if (kind === 'fleet-evaluation') return 'Fleet Evaluation';
  if (kind === 'eoi') return 'Express Interest';
  return 'Website Enquiry';
}

function getFieldRows(kind, topic, fields) {
  let keys;
  if (kind === 'fleet-evaluation') {
    keys = [
      ['firstName', 'First Name'],
      ['lastName', 'Last Name'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['postcode', 'Postcode'],
      ['company', 'Company Name'],
      ['fleetSize', 'Current Fleet Size'],
      ['comments', 'Comments'],
    ];
  } else if (kind === 'eoi') {
    keys = [
      ['firstName', 'First Name'],
      ['lastName', 'Last Name'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['postcode', 'Postcode'],
      ['company', 'Company Name'],
      ['comments', 'Comments'],
    ];
  } else {
    keys = [
      ['firstName', 'First Name'],
      ['lastName', 'Last Name'],
      ['company', 'Company Name'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['state', 'State'],
    ];
  }

  return keys.filter(function (entry) {
    return entry[0] !== 'company' || Boolean(fields.company);
  }).map(function (entry) {
    return [entry[1], safeLine(fields[entry[0]], 3000)];
  });
}

function formatSubmittedAt(value) {
  const date = value ? new Date(value) : new Date();
  if (isNaN(date.getTime())) throw new Error('Invalid submission time.');
  const localTime = Utilities.formatDate(date, 'Australia/Sydney', 'h:mma - dd/MM/yy')
    .replace(/AM|PM/g, function (marker) { return marker.toLowerCase(); });
  return localTime + ' (NSW time)';
}

function safeLine(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
