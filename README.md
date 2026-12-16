# Rajini AI — Web Preview

This is the browser-based presentation prototype for Rajini AI. It is intended for UI review and demo testing on a phone or desktop browser.

## Files

- `index.html` — the complete single-page prototype (HTML, CSS and JavaScript).
- `netlify.toml` — static publishing configuration for Netlify.
- `vercel.json` — static-site configuration for Vercel.

## Run locally

Open `index.html` in a modern browser. An internet connection is required for the Tailwind CSS, Lucide icons and Google Fonts loaded from their CDNs.

## Deploy to Netlify

1. Extract this ZIP on a computer, or place the files in a GitHub repository.
2. In Netlify, choose **Add new site** / **Deploy manually** for a manual deploy, or import the GitHub repository.
3. For a Git-based deploy, leave the build command empty and set the publish directory to `.` (the repository root).
4. Deploy and open the generated HTTPS URL on your Android phone.

## Deploy to Vercel

1. Put these files in a GitHub repository.
2. In Vercel, import that repository.
3. Choose **Other** as the framework preset if asked. Leave the build command and output directory empty/default for a static HTML project (or use the repository root as the output directory if prompted).
4. Deploy and open the generated HTTPS URL on your Android phone.

## Demo limitations and safety

- This is a UI prototype. It does not connect to live food, cab, movie, travel, shopping, banking or UPI services.
- Booking and payment confirmations are simulated locally in the browser. The demo confirmation PIN is `1234`; do not use a real PIN or payment credential.
- Voice input and speech output depend on browser support and permissions. HTTPS is recommended for microphone access.
- Do not add API keys, passwords, payment credentials or private customer data to this static frontend. Real AI and partner integrations must be implemented through a secure backend with proper authentication and authorization.
