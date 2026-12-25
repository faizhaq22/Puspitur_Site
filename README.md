# Turkiya Scholar Hub (PUSPITUR)

Dashboard pemetaan mahasiswa pascasarjana (S2 & S3) Indonesia di Turki dengan sinkronisasi Google Form & Google Sheets secara real-time.

## Local Development

```bash
npm install
npm run dev
```

The app and Express API run together on `http://localhost:3000`.

## Push to GitHub

If exporting or downloading this project to your computer, initialize Git and push to a new GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit: Turkiya Scholar Hub ready for Vercel"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

## Deploy to Vercel

This project includes `vercel.json` and `api/index.ts` so both the React/Vite frontend (`dist/`) and the Express `/api/*` backend run automatically on Vercel.

1. Go to [Vercel](https://vercel.com) → **Add New Project** → import your GitHub repository.
2. Keep the default settings (Vercel reads `vercel.json` automatically):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Under **Settings → Environment Variables**, add:
   - `GOOGLE_SHEET_CSV_URL`: Published Google Sheet CSV URL (`.../pub?output=csv`) for server-side syncing (never prefixed with `VITE_`).
   - `ADMIN_EMAILS`: Comma-separated list of verified Google emails allowed to access Sheet links and run sync/upload/disconnect actions (for example, `you@gmail.com`).
4. Click **Deploy**.
5. To attach a custom domain, go to **Project Settings → Domains** in Vercel and add your domain (`puspitur.org` or similar) + DNS records.

> **Security Tip:** Keep your GitHub repository **Private** if `src/data/students.json` or `data/scholars-db.json` contain real scholar contact data or fallback Sheet URLs. The app never bundles `students.json` into the public browser JS, removes phone numbers from `/api/students`, hides Sheet links from unauthenticated visitors, and requires Google Sign-In for admin sync/upload/disconnect routes.

### Important: Enable Google Sign-In on Your Vercel / Custom Domain

If you use the **Sign in with Google** Workspace Sheet Picker inside the Sync modal on Vercel or a custom domain:

1. Open [Firebase Console](https://console.firebase.google.com/) → project `silent-lattice-vxjsq`.
2. Go to **Authentication → Settings → Authorized domains**.
3. Add your Vercel domain (e.g. `<your-project>.vercel.app`) and your custom domain so Google OAuth popup sign-in is allowed.
