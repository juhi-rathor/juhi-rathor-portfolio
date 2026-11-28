import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import dns from 'dns';
import path from 'path';
import { fileURLToPath } from 'url';
import Message from './models/Message.js';

// Ensure reliable DNS resolution for MongoDB SRV records across networks
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {
  // Use system default DNS
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env explicitly from backend directory
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: '*', // Allows requests from Vite local dev (http://localhost:5173) and production deployments
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log('✅ Connected to MongoDB successfully.');
    })
    .catch((err) => {
      console.warn('⚠️ MongoDB connection error:', err.message);
      console.log('ℹ️ Server will continue running in fallback mode.');
    });
} else {
  console.log('ℹ️ No MONGO_URI provided in .env — server running in fallback mode (messages will be logged to console).');
}

// Nodemailer Transporter Setup
let transporter = null;
const isEmailConfigured =
  process.env.EMAIL_USER &&
  process.env.EMAIL_PASS &&
  process.env.EMAIL_PASS !== 'your_16_character_app_password';

if (isEmailConfigured) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS.replace(/\s+/g, '') // Removes any accidental spaces from Google 16-char password
    },
    connectionTimeout: 4000,
    greetingTimeout: 4000,
    socketTimeout: 4000
  });
  console.log(`📧 Nodemailer configured for: ${process.env.EMAIL_USER}`);

  transporter.verify((error) => {
    if (error) {
      console.warn('⚠️ Nodemailer SMTP verification notice:', error.message);
    } else {
      console.log('✅ Nodemailer Gmail SMTP connection verified and ready to send emails!');
    }
  });
} else {
  console.log('ℹ️ Nodemailer: EMAIL_PASS not yet set in backend/.env — email notifications disabled until configured.');
}

// Routes
// 1. Root Welcome Route
app.get('/', (req, res) => {
  res.json({
    name: 'Juhi Rathor Portfolio API',
    status: 'online',
    emailConfigured: !!isEmailConfigured,
    endpoints: {
      health: 'GET /api/health',
      contact: 'POST /api/contact'
    }
  });
});

// 2. Health Check
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({
    status: 'ok',
    database: dbStatus,
    emailReady: !!isEmailConfigured,
    timestamp: new Date().toISOString()
  });
});

// 3. Contact Form Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required fields.'
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // A. Save to MongoDB if connected
    if (mongoose.connection.readyState === 1) {
      try {
        const savedMessage = await Message.create({
          name: name.trim(),
          email: email.trim(),
          subject: subject ? subject.trim() : 'Portfolio Contact Inquiry',
          message: message.trim()
        });
        console.log(`📩 [DB SAVED] New inquiry from: ${savedMessage.name} (${savedMessage.email})`);
      } catch (dbErr) {
        console.warn('⚠️ Could not save to DB:', dbErr.message);
      }
    } else {
      console.log('📩 [CONTACT INQUIRY RECEIVED]:', {
        name,
        email,
        subject: subject || 'Portfolio Contact Inquiry',
        message,
        receivedAt: new Date().toLocaleString()
      });
    }

    // B. Send Email Notification via Resend (HTTPS Port 443 - Guaranteed delivery to Gmail on Render)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const recipientEmail = process.env.EMAIL_TO || 'iamjuhirathor@gmail.com';
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: 'Juhi Portfolio <onboarding@resend.dev>',
          to: recipientEmail,
          reply_to: email, // Direct reply button goes to the sender!
          subject: `💼 New Portfolio Message from ${name}: ${subject || 'Inquiry'}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #38bdf8; border-radius: 16px; background-color: #0b0f19; color: #f1f5f9;">
              <h2 style="color: #38bdf8; margin-top: 0; border-bottom: 1px solid #1e293b; padding-bottom: 12px;">New Portfolio Contact Inquiry</h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600; width: 90px;">Name:</td>
                  <td style="padding: 8px 0; color: #ffffff; font-weight: bold;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Email:</td>
                  <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #38bdf8; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Subject:</td>
                  <td style="padding: 8px 0; color: #ffffff;">${subject || 'Portfolio Inquiry'}</td>
                </tr>
              </table>
              <div style="background-color: #111827; border-left: 4px solid #38bdf8; border-radius: 8px; padding: 16px; margin: 16px 0;">
                <p style="margin: 0; color: #e2e8f0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 24px; text-align: center;">
                Sent via Juhi Rathor's Portfolio Contact Form &bull; ${new Date().toLocaleString()}
              </p>
            </div>
          `
        })
      })
      .then(r => r.json())
      .then(data => console.log('✉️ [RESEND] Email successfully dispatched to Gmail:', data.id))
      .catch(err => console.warn('⚠️ [RESEND] Dispatch note:', err.message));
    }

    // Also support local Nodemailer if configured and available
    if (transporter) {
      const recipientEmail = process.env.EMAIL_TO || process.env.EMAIL_USER;
      const mailOptions = {
        from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `💼 New Portfolio Message from ${name}: ${subject || 'Inquiry'}`,
        html: `...`
      };
      transporter.sendMail(mailOptions).catch(() => {});
    }

    // Immediately return success response to user!
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received successfully.'
    });
  } catch (error) {
    console.error('❌ Error handling contact submission:', error);
    return res.status(500).json({
      success: false,
      message: 'An internal error occurred while processing your message. Please try again or email directly.'
    });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Juhi Rathor Portfolio Server running on http://localhost:${PORT}`);
});
