# OldSilks.com

A single-page Next.js App Router website written in JavaScript.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and `npm start` on a Node.js host that permits outbound SMTP and requests of at least 4.03 MB. Allow at least 15 seconds for SMTP delivery.

## Business details and email

Copy `.env.example` to `.env.local`. Set `BUSINESS_EMAIL` to the inbox that should receive enquiries. It will also appear in the footer. Set `SMTP_USER` and `SMTP_PASS` to the sender account and SMTP credential. The default host and port are for Gmail. For a Gmail account with App Passwords enabled, use an App Password. For another provider, set its SMTP host and port and use an authorized sender account. Keep credentials server-side. Restart or rebuild after updating the settings.

Set `INSTAGRAM_URL` and `FACEBOOK_URL` to your profile links to show those icons. WhatsApp, phone and the T. Nagar address are configured in `app/page.js`. Replace `public/logo.svg` with your final logo if needed. Illustrative saree images are stored locally under `public/images`.

The enquiry form accepts up to five optional JPEG, PNG or WebP photos, with 4 MB combined. It attaches them to the email and shows a SweetAlert after the SMTP server accepts the message. The app does not persist uploads. Submit a test enquiry to your own inbox after configuring SMTP.
