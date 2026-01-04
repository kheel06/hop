import express from "express"
import cors from "cors"
import nodemailer from "nodemailer"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Email transporter configuration
// Using Gmail SMTP - you'll need to set up an App Password in your Gmail account
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App Password from Gmail
  },
})

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.log("Email transporter error:", error)
  } else {
    console.log("Email server is ready to send messages")
  }
})

// Form submission endpoint
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, projectType, message } = req.body

    // Validation
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "michaelpetras123@gmail.com",
      subject: `New Quote Request from ${name} - HOP Fabrication`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #C19220; border-bottom: 2px solid #C19220; padding-bottom: 10px;">
            New Quote Request - HOP Fabrication
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #2F2E37;">Contact Information</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Project Type:</strong> ${projectType}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #C19220; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #2F2E37;">Project Details</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #7A7A7C; font-size: 12px;">
            <p>This email was sent from the HOP Fabrication contact form.</p>
            <p>Submitted at: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
      text: `
New Quote Request - HOP Fabrication

Contact Information:
Name: ${name}
Email: ${email}
Phone: ${phone}
Project Type: ${projectType}

Project Details:
${message}

Submitted at: ${new Date().toLocaleString()}
      `,
    }

    // Send email
    await transporter.sendMail(mailOptions)

    res.json({ success: true, message: "Email sent successfully" })
  } catch (error) {
    console.error("Error sending email:", error)
    res.status(500).json({ error: "Failed to send email. Please try again later." })
  }
})

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

