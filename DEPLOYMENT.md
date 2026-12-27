# Production deployment

The site is a static project. Its production build writes only the files used by the page to `dist/`, injects a public HTTPS URL into the canonical and social preview metadata, and gives the card QR/share actions that same permanent URL.

## Deploy with Vercel

1. Put this project directory in a Git repository and push it to GitHub, GitLab, or Bitbucket. Keep `package.json`, `vercel.json`, `index.html`, `script.js`, `style.css`, `scripts/`, and `images/` at the repository root.
2. In Vercel, choose **Add New → Project**, import that repository, and leave the project root set to the directory containing `vercel.json`.
3. Vercel uses `npm run build` and serves the generated `dist/` directory from `vercel.json`. The build uses Vercel's production project URL; it does not need a guessed domain or a manually hardcoded URL.
4. Deploy the production branch. Open the production URL Vercel assigns and confirm it loads with HTTPS.
5. Optionally add a custom domain under **Project → Settings → Domains**. After Vercel reports it is configured for HTTPS, redeploy. The build uses `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel documents as the project's production domain and makes available during builds. To force a specific production domain, add a `SITE_URL` environment variable containing its complete HTTPS URL, then redeploy.
6. Share the production URL. On an HTTPS deployment the card QR, QR modal, QR PNG download, Web Share, and copy-link actions use the configured canonical URL. On local HTTP previews those actions remain disabled.

Vercel documents its production and deployment URL environment variables in [System Environment Variables](https://vercel.com/docs/environment-variables/system-environment-variables) and its build/output settings in [Configuring a Build](https://vercel.com/docs/builds/configure-a-build).

## Build for another static host

Use Node.js 20 or newer. Supply the actual public HTTPS URL selected for the host; the build rejects local, HTTP, placeholder, and invalid URLs.

```sh
npm run build -- --site-url https://THE-REAL-PUBLIC-URL/
```

Upload the contents of `dist/` as the host's static site root, configure the host to serve `index.html` at `/`, and enable its HTTPS option. Use the URL's exact origin and any required project subpath in `--site-url`. Rebuild after changing the domain so canonical, Open Graph, and Twitter image URLs match the live host.

## Verify after deployment

1. Open the production URL and confirm the browser address starts with `https://`.
2. Inspect the page source (not only the live DOM) for `rel="canonical"`, `og:url`, and `og:image`. Their values should point to the production URL and the deployed `images/og-cover.jpg`.
3. Use **View QR** and scan it with a phone camera. Confirm it opens the production card URL.
4. Download the QR PNG and scan the downloaded file. Try **Share card** and **Copy link** on a secure browser context.
5. Check call, WhatsApp, email, website, Maps, and the Google Business profile links from a phone. Confirm the Google Business QR image appears.
6. Check the deployed page at desktop and mobile widths and review the browser console.
7. Submit the production URL to the relevant social platform link preview debugger if it shows a cached or missing preview; social platforms can cache old metadata.

The QR library is loaded from the pinned `qrcode` package through esm.sh when the deployed HTTPS page generates a QR code, so visitors need network access to that CDN.

The payment card reads the official image from `assets/upi-qr.png` and can optionally generate a payment QR from `BUSINESS_PROFILE.upiId`. That image is not present yet and the UPI ID remains blank, so the payment section shows `YOUR_UPI_ID` and leaves View/Download disabled until an official QR image or verified UPI ID is supplied. If the image is added, the production build copies it into `dist/assets/`.

This project has not been deployed. Its permanent URL can only be finalized after choosing a host and completing the first production deployment.
