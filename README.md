# THE.FRAMEZEN — website starter

A responsive, futuristic 3D-style portfolio website for a video editing studio.

## Run locally

You can open `index.html` directly in a modern browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Before publishing — required setup

Open `script.js` and edit the `SITE_CONFIG` values:

- `whatsappNumber`: international number with country code, digits only (India example format: `91XXXXXXXXXX`).
- `instagramUrl`: your actual Instagram profile URL.
- `contactEmail`: an email address you can receive inquiries at.

The inquiry form currently opens a prefilled WhatsApp message. If the WhatsApp number is still the placeholder, it falls back to a prefilled email draft. For a production website, connect a server-side form service if you want submissions stored without opening a messaging app.

## Add your real portfolio videos

Each project card in `index.html` has a `data-video=""` attribute. Put a relative video path there, for example `data-video="assets/reel-one.mp4"`, then add the MP4 file to `assets/`. The preview modal will play it. Replace the sample artwork and project names with your own work before launch.

## Replace the logo

Your existing logo is included at `assets/logo.png`. Replace that file with an updated transparent PNG or SVG using the same filename, or change the image path in `index.html`.

## Hosting

This is a static site. Upload the complete folder to Netlify, Vercel, GitHub Pages, or any static web host. Keep the `assets` folder alongside `index.html`.

## Notes

- The hero includes CSS 3D artwork plus a Three.js particle layer loaded from a CDN.
- If the Three.js CDN is unavailable, the CSS artwork still displays.
- The sample portfolio entries are design placeholders, not claimed client work.
- No customer testimonials, awards, or performance claims have been fabricated.


## Portfolio links and assets updated
- Instagram Reel reference: supplied Instagram URL.
- Motion graphics, storytelling and color-grading cards open their supplied Instagram Reel URLs.
- The Formats showcase section has been removed.
- The color comparison uses the two uploaded reference stills.
- The final animated transparent logo sign-off is credited to RE1NTH_.
