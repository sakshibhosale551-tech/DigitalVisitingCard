# Customize this card

Edit `BUSINESS_PROFILE` near the top of `script.js`. The existing AASHA-SM values are the template defaults. The page renders company identity, logos, hero artwork, service items, gallery cards, contact details, and social links from this object.

## Company and images

- `companyName`, `brandName`, and `brandDescriptor` control the legal name, brand, and header descriptor.
- `logoUrl` and `logoAlt` control the header and footer logo.
- `socialPreviewImage` controls the Open Graph and Twitter preview image.
- `tagline`, `intro`, and `about` control the main card copy. `heroImage`, `heroAlt`, and `heroCaption` control the large intro image.
- Local image files may be placed under `images/` or `assets/`; update the corresponding path in the profile. The build copies referenced local images into `dist/`.

## Contacts and links

- Set `primaryPhone`, `secondaryPhone`, `primaryWhatsApp`, and `secondaryWhatsApp` independently. Phone values become `tel:` links; WhatsApp values become `wa.me` links.
- `email`, `websiteUrl`, `address`, and optional `mapsUrl` control contact details. If `mapsUrl` is blank, the site builds a Google Maps search link from `address`.
- Add, remove, or change social profile entries in `socials`. Known networks use their matching icon; other entries use a generic link icon.

## Services, gallery, and payment

- `services` is an array of names or `{ name, icon }` entries. Supported service icon keys are `code`, `mobile`, `cloud`, `design`, and `consulting`.
- `gallery` is an array of `{ image, alt, caption }` entries. Give each image a useful alt description. Gallery buttons and enlarged views render from this array.
- `upiId` must contain a verified UPI ID before the payment QR can be generated. `upiQrImage` may point to an official image under `assets/` or `images/`. No UPI ID or payment QR is included by default.
- `googleBusinessUrl` and `googleBusinessQrImage` continue to configure the Google Business profile card.

For a production build, set `SITE_URL` or pass the actual public HTTPS URL to the build command as described in `DEPLOYMENT.md`.
