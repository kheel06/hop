# HOP Fabrication Backend Server

Backend API server for handling contact form submissions and sending emails.

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Email Settings

Create a `.env` file in the `server` directory:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
PORT=3001
```

### 3. Gmail App Password Setup

To use Gmail for sending emails:

1. Go to your Google Account settings
2. Enable **2-Step Verification** (if not already enabled)
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate a new App Password for "Mail"
5. Copy the 16-character password and use it as `EMAIL_PASS` in your `.env` file
6. Use your Gmail address as `EMAIL_USER`

### 4. Start the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The server will run on `http://localhost:3001` by default.

## API Endpoints

### POST `/api/contact`

Submit a contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+63 912 345 6789",
  "projectType": "Mall Kiosk",
  "message": "I need a custom kiosk for my retail store..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

### GET `/api/health`

Health check endpoint.

## Frontend Configuration

In your frontend `.env` file (or `.env.local`), add:

```env
VITE_API_URL=http://localhost:3001
```

For production, update this to your deployed backend URL.

## Production Deployment

For production, consider:
- Using a service like SendGrid, Mailgun, or AWS SES instead of Gmail
- Setting up proper CORS configuration
- Using environment variables for sensitive data
- Adding rate limiting
- Setting up proper error logging

