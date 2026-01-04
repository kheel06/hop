# Quick Setup Guide - Backend Email Integration

## Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

## Step 2: Set Up Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Enable **2-Step Verification** (if not already enabled)
3. Go to **App Passwords**: https://myaccount.google.com/apppasswords
4. Select "Mail" and your device
5. Click "Generate"
6. Copy the 16-character password (you'll use this in Step 3)

## Step 3: Create Environment File

Create a file named `.env` in the `server` directory:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
PORT=3001
```

**Important:** Replace:
- `your-email@gmail.com` with your Gmail address
- `your-16-character-app-password` with the App Password from Step 2

## Step 4: Start the Backend Server

```bash
cd server
npm start
```

You should see: `Server is running on port 3001`

## Step 5: Start the Frontend (in a new terminal)

```bash
npm run dev
```

## Step 6: Test the Form

1. Open your browser to the frontend (usually http://localhost:5173)
2. Go to the Contact section
3. Fill out the form
4. Submit it
5. Check `michaelpetras123@gmail.com` for the email

## Troubleshooting

### Email not sending?
- Verify your `.env` file has correct credentials
- Make sure 2-Step Verification is enabled
- Double-check the App Password is correct (no spaces)
- Check the server console for error messages

### CORS errors?
- Make sure the backend is running on port 3001
- Check that `VITE_API_URL` in frontend `.env.local` matches the backend URL

### Port already in use?
- Change `PORT` in `server/.env` to a different port (e.g., 3002)
- Update `VITE_API_URL` in frontend `.env.local` to match

