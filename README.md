# HOP Fabrication Inc. — Landing Page (React + Vite + TS + Tailwind)

Single-page, scrolling landing site designed for high-converting B2B leads (carts, kiosks, custom fabrication).

## Run locally

```bash
npm install
npm run dev
```

## Where to update content
- **Primary content model**: `src/content/siteContent.ts`
- **Facebook placeholders / TODOs**: `src/content/facebook.todo.md`

## Where to replace images
Current “project” images are **SVG placeholders** in `public/images/`.

- Replace them with real photos (recommended):
  - Put files in `public/images/projects/`
  - Update paths in `src/content/siteContent.ts` (`projects[].image.src`)

## Dark mode
- Toggle in the navbar
- Persists to `localStorage` key `theme`
- Applies `dark` class on `<html>`

## Backend Setup (Contact Form)

The contact form sends emails to `michaelpetras123@gmail.com` via a Node.js backend.

### Quick Start

1. **Set up the backend server:**
   ```bash
   cd server
   npm install
   ```

2. **Configure email (Gmail):**
   - Create a `.env` file in the `server` directory:
     ```env
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASS=your-gmail-app-password
     PORT=3001
     ```
   - Get a Gmail App Password:
     - Enable 2-Step Verification in your Google Account
     - Go to [App Passwords](https://myaccount.google.com/apppasswords)
     - Generate a password for "Mail"
     - Use that 16-character password as `EMAIL_PASS`

3. **Start the backend:**
   ```bash
   cd server
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

4. **Configure frontend (optional):**
   - Create `.env.local` in the project root:
     ```env
     VITE_API_URL=http://localhost:3001
     ```
   - If not set, defaults to `http://localhost:3001`

5. **Run both servers:**
   - Backend: `cd server && npm start` (runs on port 3001)
   - Frontend: `npm run dev` (runs on port 5173)

See `server/README.md` for detailed backend documentation.
