# CyberFront

Modern React + Vite rebuild of the CyberFront marketing site and training enrollment flow. UI, branding, and content match the original static HTML pages.

## Stack

- React 19
- Vite 6
- React Router 6
- Custom SEO meta management

## Prerequisites

- Node.js 18+
- npm 9+

## Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Copy the environment example and set your Google Apps Script web app URL:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

3. Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

## Routes

| Route       | Page                          |
| ----------- | ----------------------------- |
| `/`         | Main marketing site           |
| `/training` | Online training enrollment    |

## Form submissions

Both forms POST JSON to `VITE_GOOGLE_SCRIPT_URL`.

**Booking** (`type: 'booking'`):

```json
{
  "type": "booking",
  "name": "",
  "business": "",
  "email": "",
  "phone": "",
  "website": ""
}
```

**Training** (`type: 'training'`):

```json
{
  "type": "training",
  "fullName": "",
  "phone": "",
  "email": "",
  "status": "",
  "course": "",
  "year": ""
}
```

Inputs are sanitized and validated client-side before submission.

## Build

```bash
npm run build
npm run preview
```

Output is in `dist/`.

## Deployment

### Vercel

1. Import the repo in [Vercel](https://vercel.com).
2. Framework preset: **Vite**.
3. Add environment variable `VITE_GOOGLE_SCRIPT_URL`.
4. Deploy. `vercel.json` handles SPA routing.

### Netlify

1. Connect the repo in [Netlify](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add `VITE_GOOGLE_SCRIPT_URL` under Site settings → Environment variables.
5. `netlify.toml` and `public/_redirects` handle SPA routing.

## Project structure

```
src/
  components/   # Reusable UI (Navbar, Hero, FAQ, forms, etc.)
  pages/        # Route-level pages
  styles/       # Modular CSS
  utils/        # api.js, validation, sanitize
  context/      # Booking modal & toast state
  data/         # Static content
```

## Legacy HTML

Original files are kept for reference:

- `cyberfront-website.html`
- `training-enroll.html`

The React app is the source of truth for new work.
