<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/196f800c-c808-4684-92a0-aaa002edc57e

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## CMS setup

The site CMS manages blog/news posts, events, gallery uploads, and Facebook/YouTube links through Neon Auth, Functions, Lakebase Postgres, and Object Storage.

1. Copy the branch's `NEON_AUTH_BASE_URL` into `VITE_NEON_AUTH_URL` and the `cmsapi` invocation URL into `VITE_CMS_API_URL`. These are public endpoint URLs, not credentials.
2. Set `CMS_ADMIN_EMAIL` in the ignored `.env.local` file to the one administrator account. Keep `CMS_ALLOWED_ORIGINS` limited to the production site and required local development origins.
3. Review the infrastructure changes with `neon config plan --env .env.local`, then apply with `neon deploy --env .env.local`.
4. Configure the linked Neon Auth branch with `neon neon-auth config email-password update --enabled --require-email-verification --email-verification-method otp`. Add `https://tlgsec.com` and any active `www` or preview origins with `neon neon-auth domain add <origin>`.
5. Apply the additive CMS tables with `npm run db:migrate:cms`.
6. Configure `VITE_CMS_API_URL` and `VITE_NEON_AUTH_URL` in the frontend host before building/deploying the Vite site.

Use `/admin` to sign in, create drafts or published posts, upload media, manage events and gallery items, and update social links. Facebook sharing uses share URLs; videos remain hosted on YouTube. Media uploads accept JPEG, PNG, WebP, MP4, and WebM files up to 25 MB.

Run the focused checks with `npm run test:cms`, `npm run lint`, and `npm run build`.
