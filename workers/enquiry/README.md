# Enquiry backend

The Cloudflare Worker validates each submission, saves it in D1, then calls a
Google Apps Script Web App. The script sends a notification from the account
that owns it. No enquiry data is automatically deleted; manage deletion in D1.

## 1. Create the Cloudflare D1 database

Create a D1 database named `jac-truck-enquiries` and bind it as `DB`. From the
project root, Wrangler can create it and update the Worker config:

```sh
npx wrangler d1 create jac-truck-enquiries --binding DB --update-config --config workers/enquiry/wrangler.jsonc
```

If creating it in the dashboard, replace `PENDING_D1_DATABASE_ID` in
`wrangler.jsonc` with the database ID and keep the name and binding shown above.
Apply the schema:

```sh
npx wrangler d1 migrations apply jac-truck-enquiries --remote --config workers/enquiry/wrangler.jsonc
```

The stored fields include name, email, phone, postcode, company, fleet size,
state, comments, enquiry topic, consent time, submission time, enquiry type,
and email status. Brochure requests store the `brochure` topic and use a clear
`JAC Trucks Request Brochure: Name` email subject.
Records are kept until manually deleted. The website has no public endpoint for
reading stored enquiries; view them through the Cloudflare D1 console or an
authenticated admin tool added separately.

Notification emails follow `Enquiry form.docx`: the subject is `Website Lead ::`
plus the form name, followed by lead ID, source URL, Sydney submission time,
dealer, and a field/value table. Fleet Evaluation, Express Interest, and Request
Brochure each use their own field order. The brochure form is an Express Interest
submission with the `brochure` topic. Quick contact submissions use the
`Website Enquiry` label.

## 2. Set up Google Apps Script

1. Sign in at `script.google.com` as `jactrucks@ltsauto.com.au` and create a
   project.
2. Copy `apps-script/Code.gs` into the editor. Enable `appsscript.json` in the
   project settings and copy the included manifest.
3. In **Project Settings → Script Properties**, add
   `WORKER_SHARED_SECRET`. Generate a long random secret and keep it private.
4. Select `authorizeMailSending` and click **Run**. Approve the permission to
   send mail. This authorization belongs to the script owner; website visitors
   do not authorize Google.
5. Deploy as a **Web app**, set **Execute as** to the owner, and access to
   **Anyone** so the Worker can call it. Copy the `/exec` URL. A Workspace
   administrator may restrict public Web Apps.

## 3. Configure and deploy the Worker

1. Set `vars.GOOGLE_APPS_SCRIPT_URL` in `wrangler.jsonc` to the Web App `/exec`
   URL and set `ALLOWED_ORIGINS` to the site origins that may submit forms.
2. Create a Turnstile widget in Cloudflare using Managed mode. Allow the active
   site hostnames (`jactrucksaustralia.com.au`, `www.jactrucksaustralia.com.au`,
   and `jac-truck-web.pages.dev`). Store its secret key as the encrypted Worker
   secret `TURNSTILE_SECRET`; never put the secret in frontend code or this
   repository. Set the public site key as `VITE_TURNSTILE_SITE_KEY` in the
   Cloudflare Pages project variables.
3. Add both server-side credentials to Cloudflare as encrypted Worker secrets:

   ```sh
   npx wrangler secret put GOOGLE_APPS_SCRIPT_SHARED_SECRET --config workers/enquiry/wrangler.jsonc
   npx wrangler secret put TURNSTILE_SECRET --config workers/enquiry/wrangler.jsonc
   ```

4. Deploy the Worker:

   ```sh
   npx wrangler deploy --config workers/enquiry/wrangler.jsonc
   ```

5. The website forms include Turnstile and send the token with each enquiry.
   The Worker validates the token with Cloudflare Siteverify and checks the
   returned action and hostname before saving any enquiry.
6. In the Cloudflare Pages project, set `VITE_ENQUIRY_API_URL` to the Worker
   origin (without `/api/enquiry`) and `VITE_TURNSTILE_SITE_KEY` to the public
   Turnstile site key. Save and trigger a production build so Vite embeds these
   values in the frontend.

The site's privacy policy should describe Cloudflare D1 storage, Google email
delivery, who can access enquiry data, and the manual deletion process.
