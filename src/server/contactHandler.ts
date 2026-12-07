/**
 * Secure Contact Form Processing Engine
 * Handles validation, anti-spam (honeypot + timing), rate limiting, HTML templating,
 * and delivery via Gmail SMTP (primary) or Resend API (fallback).
 *
 * Target Recipient: chauhansanjeet887@gmail.com
 */
import { ALLOWED_CATEGORIES, type InquiryCategory } from '../config/contact.js'

export { ALLOWED_CATEGORIES, type InquiryCategory }

export interface ContactPayload {
  name?: string
  email?: string
  category?: string
  subject?: string
  message?: string
  _gotcha?: string
  _timestamp?: number | string
  _elapsedMs?: number
}

export interface ValidationResult {
  valid: boolean
  errors: Record<string, string>
  sanitized?: {
    name: string
    email: string
    category: string
    subject: string
    message: string
  }
}

// In-memory rate limiting: 5 requests per 10 minutes per IP
const rateLimitMap = new Map<string, number[]>()
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5

export function isRateLimited(ip: string): boolean {
  if (!ip) return false
  const now = Date.now()
  for (const [key, times] of rateLimitMap.entries()) {
    const active = times.filter((time) => now - time < RATE_LIMIT_WINDOW_MS)
    if (active.length === 0) rateLimitMap.delete(key)
    else rateLimitMap.set(key, active)
  }

  const timestamps = rateLimitMap.get(ip) || []

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true
  }

  timestamps.push(now)
  rateLimitMap.set(ip, timestamps)
  return false
}

// HTML Entity escape for safe insertion in email body
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// Strip \r and \n to prevent email header injection
export function sanitizeHeader(str: string): string {
  return str.replace(/[\r\n]+/g, ' ').trim()
}

export function validateContactSubmission(data: ContactPayload): ValidationResult {
  const errors: Record<string, string> = {}

  // 1. Honeypot check: automated spam bot trap
  if (data._gotcha && data._gotcha.trim() !== '') {
    return {
      valid: false,
      errors: { bot: 'Automated submission rejected.' },
    }
  }

  // 2. Sub-second bot submission check (prefers client elapsed ms to stay immune to clock skew)
  if (typeof data._elapsedMs === 'number' && !Number.isNaN(data._elapsedMs)) {
    if (data._elapsedMs >= 0 && data._elapsedMs < 800) {
      return {
        valid: false,
        errors: { bot: 'Submission was submitted too rapidly. Please wait a second and retry.' },
      }
    }
  } else if (data._timestamp) {
    const elapsed = Date.now() - Number(data._timestamp)
    if (!Number.isNaN(elapsed) && elapsed >= 0 && elapsed < 800) {
      return {
        valid: false,
        errors: { bot: 'Submission was submitted too rapidly. Please wait a second and retry.' },
      }
    }
  }

  // 3. Name validation
  const name = sanitizeHeader(data.name || '')
  if (!name) {
    errors.name = 'Your name is required.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  } else if (name.length > 100) {
    errors.name = 'Name cannot exceed 100 characters.'
  }

  // 4. Email validation
  const email = sanitizeHeader(data.email || '').toLowerCase()
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
  if (!email) {
    errors.email = 'Email address is required.'
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please provide a valid email address.'
  } else if (email.length > 120) {
    errors.email = 'Email cannot exceed 120 characters.'
  }

  // 5. Category validation
  const category = sanitizeHeader(data.category || '')
  if (!category) {
    errors.category = 'Please select an inquiry category.'
  } else if (!ALLOWED_CATEGORIES.includes(category as InquiryCategory)) {
    errors.category = 'Invalid category selected.'
  }

  // 6. Subject validation
  const subject = sanitizeHeader(data.subject || '')
  if (!subject) {
    errors.subject = 'Subject is required.'
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  } else if (subject.length > 200) {
    errors.subject = 'Subject cannot exceed 200 characters.'
  }

  // 7. Message validation
  const message = (data.message || '').trim()
  if (!message) {
    errors.message = 'Message is required.'
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.'
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors }
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      category,
      subject,
      message,
    },
  }
}

export function buildEmailTemplate({
  name,
  email,
  category,
  subject,
  message,
  timestamp,
}: {
  name: string
  email: string
  category: string
  subject: string
  message: string
  timestamp: string
}): { html: string; text: string } {
  const escName = escapeHtml(name)
  const escEmail = escapeHtml(email)
  const escCategory = escapeHtml(category)
  const escSubject = escapeHtml(subject)
  const escMessage = escapeHtml(message)

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfolio Inquiry: ${escSubject}</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #18181b;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden;">
    <tr>
      <td style="padding: 20px 24px; border-bottom: 1px solid #e4e4e7; border-left: 4px solid #ff3b4e;">
        <p style="margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #e11d48; font-weight: 600;">
          New Portfolio Message · ${escCategory}
        </p>
        <h1 style="margin: 6px 0 0; font-size: 19px; font-weight: 600; line-height: 1.35; color: #09090b;">
          ${escSubject}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5; color: #71717a; width: 110px;">From</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5; color: #18181b; font-weight: 600;">${escName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5; color: #71717a;">Email</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5;">
              <a href="mailto:${escEmail}" style="color: #e11d48; text-decoration: none; font-weight: 500;">${escEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5; color: #71717a;">Category</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f4f4f5; color: #18181b;">${escCategory}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #71717a;">Submitted</td>
            <td style="padding: 8px 0; color: #52525b; font-size: 12px;">${timestamp}</td>
          </tr>
        </table>

        <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #71717a; font-weight: 600;">
          Message
        </p>
        <div style="padding: 16px; background-color: #fafafa; border: 1px solid #e4e4e7; border-radius: 6px; color: #18181b; font-size: 14px; line-height: 1.6; white-space: pre-wrap; word-break: break-word;">${escMessage}</div>

        <p style="margin: 20px 0 0; font-size: 13px; color: #52525b;">
          Reply directly to this email to respond to <strong>${escName}</strong> (${escEmail}).
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `Portfolio Contact Submission

From: ${name}
Email: ${email}
Category: ${category}
Subject: ${subject}
Submitted At: ${timestamp}

Message:
${message}

--------------------------------------------------
Reply directly to this email to respond to ${name} (${email}).
`

  return { html, text }
}

export async function handleContactRequest(
  data: ContactPayload,
  clientIp = ''
): Promise<{ status: number; body: Record<string, unknown> }> {
  // 1. Rate Limiting Check
  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      body: {
        error: 'Too many submissions from your connection. Please wait a few minutes before trying again or email directly.',
      },
    }
  }

  // 2. Validate & Sanitize Input
  const validation = validateContactSubmission(data)
  if (!validation.valid || !validation.sanitized) {
    return {
      status: 400,
      body: {
        error: 'Please fix the errors in the form.',
        fields: validation.errors,
      },
    }
  }

  const { name, email, category, subject, message } = validation.sanitized
  const timestamp = new Date().toUTCString()
  const recipientEmail = (process.env.CONTACT_EMAIL_TO || 'chauhansanjeet887@gmail.com').trim()
  const fromEmail = (process.env.CONTACT_EMAIL_FROM || 'Portfolio Contact <onboarding@resend.dev>').trim()
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const gmailUser = (process.env.GMAIL_USER || recipientEmail).trim()
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim().replace(/\s+/g, '')

  const { html, text } = buildEmailTemplate({
    name,
    email,
    category,
    subject,
    message,
    timestamp,
  })

  // 3A. Primary Delivery via Gmail SMTP (Lands directly in Gmail Primary Inbox)
  if (gmailUser && gmailAppPassword) {
    try {
      const nodemailer = (await import('nodemailer')).default
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      })

      const safeDisplayName = name.replace(/["\\<>]/g, '').trim() || 'Portfolio Visitor'
      const info = await transporter.sendMail({
        from: `"${safeDisplayName} via Portfolio" <${gmailUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `Portfolio Inquiry — [${category}] — ${subject}`,
        html,
        text,
      })

      return {
        status: 200,
        body: {
          success: true,
          provider: 'gmail',
          message: "Message sent successfully! I'll get back to you soon.",
          id: info.messageId,
        },
      }
    } catch (err: unknown) {
      console.error('Failed to dispatch email via Gmail SMTP:', err)
      if (!resendApiKey) {
        return {
          status: 502,
          body: {
            error: 'Email delivery service failed to authenticate or connect. Please email directly.',
          },
        }
      }
    }
  }

  // 3B. Fallback / Custom Domain Delivery via Resend
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(10000),
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: `Portfolio Inquiry — [${category}] — ${subject}`,
          html,
          text,
        }),
      })

      const rawRes = await response.text()
      let resData: { id?: string; message?: string; name?: string } = {}
      if (rawRes) {
        try {
          resData = JSON.parse(rawRes) as { id?: string; message?: string; name?: string }
        } catch {
          resData = { message: rawRes }
        }
      }

      if (!response.ok) {
        console.error('Resend API returned error:', resData)
        return {
          status: 502,
          body: {
            error: resData.message || 'Email delivery provider rejected the message. Please contact via email directly.',
          },
        }
      }

      return {
        status: 200,
        body: {
          success: true,
          message: "Message sent successfully! I'll get back to you soon.",
          id: resData.id,
        },
      }
    } catch (err: unknown) {
      console.error('Failed to dispatch email via Resend:', err)
      return {
        status: 500,
        body: {
          error: 'An internal network error occurred while sending your message. Please try again or email directly.',
        },
      }
    }
  }

  // 4. Missing Credentials Handling
  const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1'

  if (isProduction) {
    console.error('CRITICAL: Neither GMAIL_APP_PASSWORD nor RESEND_API_KEY is configured in production.')
    return {
      status: 503,
      body: {
        error: 'Email delivery service is currently being configured. Please email chauhansanjeet887@gmail.com directly.',
      },
    }
  }

  // Local development simulated response with clear status
  console.log(`[Local Dev] Contact form received submission from ${name} <${email}>: "${subject}".`)
  console.log(`[Local Dev] Note: GMAIL_APP_PASSWORD and RESEND_API_KEY are not set in .env. Live email delivery to ${recipientEmail} is pending configuration.`)

  return {
    status: 200,
    body: {
      success: true,
      simulated: true,
      message: "Message received in local dev mode! (Add GMAIL_APP_PASSWORD or RESEND_API_KEY to your .env to deliver real emails).",
    },
  }
}
