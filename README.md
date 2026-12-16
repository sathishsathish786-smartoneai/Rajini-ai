# Rajini AI — Web Preview

This is a static, mobile-friendly product presentation prototype for **Rajini AI**.

## Included in this preview
- Futuristic Rajini AI home screen and service navigation
- Tamil / English interface toggle (basic UI translations)
- Interactive chat with clearly labelled sample responses
- Quick action cards for day planning, rides, food and movies
- Browser speech recognition where supported and permitted
- Responsive layout for Android phones, tablets and desktop browsers

## Important: preview, not production
This project does **not** connect to a live AI model, food delivery service, cab provider, ticketing platform, shopping merchant, payment gateway, Supabase account or notification service. It does not create real bookings, orders or payments. Do not collect customer personal or payment information through this demo.

## Test locally
Open `index.html` in a modern browser. For best results, use a local static server or deploy the folder to Netlify / Vercel.

## Deploy on Netlify
1. Extract the ZIP on your phone or computer.
2. Open Netlify and sign in.
3. Choose **Add new site → Deploy manually** (wording may vary).
4. Upload the extracted folder containing `index.html`, `style.css`, and `app.js`.
5. Wait for the deploy to finish and open the generated preview URL.

## Deploy on Vercel
1. Extract the ZIP.
2. Create a new project in Vercel and import the folder from a Git repository, or use Vercel's supported CLI workflow from a computer.
3. Framework preset: **Other** / static site.
4. Build command: leave blank. Output directory: `.` (project root).
5. Deploy and open the preview URL.

## Suggested next production milestones
1. Connect a real AI backend; keep API keys on the server, never in browser JavaScript.
2. Add authentication and user-owned data with secure access rules.
3. Add official partner APIs / commercial agreements for each booking category.
4. Integrate payments through an authorised payment provider. Never request or store a user's UPI PIN or OTP.
5. Add consent, privacy notice, data deletion, logging controls, abuse prevention and security testing.
6. Test failure cases, refunds, cancellations, customer support and provider outages before launch.
