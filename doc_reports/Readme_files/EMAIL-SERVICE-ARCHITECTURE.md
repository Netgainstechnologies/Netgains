# 📧 NetGains Contact Form Email Architecture

## 🎯 Overview

This document describes the complete email architecture for the NetGains contact form system, which has been migrated from a failing Supabase Edge Function implementation to a reliable Node.js Express server.

---

## 🏗️ System Architecture

### High-Level Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        1. User Interaction                          │
│                                                                     │
│  User visits website → Fills contact form → Clicks Submit          │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    2. Frontend Processing                           │
│                                                                     │
│  • React form validation                                           │
│  • POST to Supabase Edge Function                                  │
│  • URL: /functions/v1/make-server-db37aaf0/contact-submissions    │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│              3. Supabase Edge Function (Hono)                       │
│              /supabase/functions/server/index.tsx                   │
│                                                                     │
│  • Validates required fields (name, email, message)                │
│  • Generates unique submission ID                                  │
│  • Creates submission object                                       │
│  • Stores in KV Store (kv_store_db37aaf0 table)                    │
│  • Returns success response immediately                            │
│                                                                     │
│  ✅ EMAIL SENDING REMOVED - Handled by Node.js server              │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  4. Database (Supabase KV Store)                    │
│                      Table: kv_store_db37aaf0                       │
│                                                                     │
│  Key: "contact_submission:contact_1234567890_abc123"                │
│  Value: {                                                           │
│    id: "contact_1234567890_abc123",                                 │
│    name: "John Doe",                                                │
│    email: "john@example.com",                                       │
│    phone: "+91 1234567890",                                         │
│    company: "Example Corp",                                         │
│    service: "googleworkspace",                                      │
│    message: "I'm interested...",                                    │
│    status: "new",  ← 🔑 Important for email processing             │
│    submittedAt: "2026-03-06T10:30:00.000Z"                          │
│  }                                                                  │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         │ (Polling every 10 seconds)
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│            5. Node.js Email Service ⭐ NEW COMPONENT                │
│               /nodejs-email-server/server.js                        │
│                                                                     │
│  POLLING LOOP (every 10 seconds):                                  │
│  • Query: SELECT * FROM kv_store_db37aaf0                           │
│           WHERE key LIKE 'contact_submission:%'                     │
│  • Filter: Only process if status === 'new'                         │
│  • Track: Skip if already in processedSubmissions Set              │
│                                                                     │
│  FOR EACH NEW SUBMISSION:                                           │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ 1. Extract data and service details                        │    │
│  │ 2. Generate user confirmation email (HTML)                 │    │
│  │ 3. Send to user with retry logic (3 attempts)              │    │
│  │ 4. Generate sales notification email (HTML)                │    │
│  │ 5. Send to sales team with retry logic (3 attempts)        │    │
│  │ 6. Update database: status → 'emailed'                     │    │
│  │ 7. Add timestamp: emailSentAt                              │    │
│  │ 8. Mark as processed in memory                             │    │
│  └────────────────────────────────────────────────────────────┘    │
│                                                                     │
│  RETRY LOGIC:                                                       │
│  • Attempt 1 → Wait 2s → Attempt 2 → Wait 4s → Attempt 3           │
│  • Exponential backoff                                             │
│  • Log all attempts and errors                                     │
└────────────────────────┬────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     6. SMTP Server                                  │
│                  secure.netgains.in:587                             │
│                                                                     │
│  Configuration:                                                     │
│  • Host: secure.netgains.in                                         │
│  • Port: 587 (STARTTLS)                                             │
│  • Security: TLS 1.2+                                               │
│  • Auth: saleslead@netgainstechnologies.com                         │
│                                                                     │
│  Sends two emails:                                                  │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ Email 1: User Confirmation                                 │    │
│  │ • To: john@example.com                                     │    │
│  │ • Subject: Thank you for your interest in [Service]        │    │
│  │ • Content: Professional HTML with branding, resources      │    │
│  └────────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ Email 2: Sales Team Notification                           │    │
│  │ • To: saleslead@netgainstechnologies.com                   │    │
│  │ • Subject: Lead: John – [Service]                          │    │
│  │ • Content: Structured lead details with contact info       │    │
│  └────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Component Details

### 1. Frontend (React)
**Location:** `/src/app/components/contact/ContactPage.tsx`

**Responsibilities:**
- Form validation
- User input collection
- API call to Supabase Edge Function
- Success/error UI feedback

**API Call:**
```javascript
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/contact-submissions`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`
    },
    body: JSON.stringify({
      name,
      email,
      phone,
      company,
      serviceOfInterest,
      message
    })
  }
);
```

### 2. Supabase Edge Function (Hono)
**Location:** `/supabase/functions/server/index.tsx`

**Endpoint:** `POST /make-server-db37aaf0/contact-submissions`

**Responsibilities:**
- ✅ Input validation
- ✅ Generate unique submission ID
- ✅ Store in database
- ✅ Return success response
- ❌ Email sending (REMOVED - now handled by Node.js)

**Code Changes:**
```typescript
// BEFORE (Old - Broken)
await sendContactFormEmails(submission);  // ❌ Failed with ESOCKET errors

// AFTER (New - Working)
// Email sending removed from Edge Function
// Node.js server handles this asynchronously
```

**Response:**
```json
{
  "success": true,
  "submissionId": "contact_1234567890_abc123",
  "message": "Thank you! Your enquiry has been submitted successfully."
}
```

### 3. Database (Supabase KV Store)
**Table:** `kv_store_db37aaf0`

**Schema:**
```sql
CREATE TABLE kv_store_db37aaf0 (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Data Structure:**
```json
{
  "key": "contact_submission:contact_1234567890_abc123",
  "value": {
    "id": "contact_1234567890_abc123",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 1234567890",
    "company": "Example Corp",
    "service": "googleworkspace",
    "message": "I'm interested in Google Workspace for my company",
    "status": "new",
    "submittedAt": "2026-03-06T10:30:00.000Z",
    "emailSentAt": "2026-03-06T10:30:15.000Z"  // Added by Node.js
  }
}
```

**Status Flow:**
```
new → emailed
```

### 4. Node.js Email Service
**Location:** `/nodejs-email-server/server.js`

**Technology Stack:**
- Express.js - HTTP server
- @supabase/supabase-js - Database client
- Nodemailer - SMTP email sending
- dotenv - Environment configuration

**Key Functions:**

#### `pollForNewSubmissions()`
```javascript
// Runs every 10 seconds
// Queries database for new submissions
// Processes only status === 'new'
// Skips already processed IDs
```

#### `processContactSubmission(submission)`
```javascript
// 1. Extract first name
// 2. Format date
// 3. Get service details from SERVICE_MAP
// 4. Generate user confirmation email HTML
// 5. Send email with retry logic
// 6. Generate sales notification email HTML
// 7. Send email with retry logic
// 8. Update database status to 'emailed'
```

#### `sendEmailWithRetry(mailOptions, maxRetries, retryDelay)`
```javascript
// Attempt 1 → Success ✓ or Fail ✗
// If fail: Wait 2 seconds
// Attempt 2 → Success ✓ or Fail ✗
// If fail: Wait 4 seconds
// Attempt 3 → Success ✓ or Fail ✗
// If all fail: Throw error
```

**SMTP Configuration:**
```javascript
{
  host: 'secure.netgains.in',
  port: 587,
  secure: false,           // STARTTLS, not SSL
  requireTLS: true,        // Force encryption
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false,  // Accept self-signed certs
    minVersion: 'TLSv1.2',      // Minimum TLS version
    ciphers: 'HIGH:MEDIUM:!aNULL:!eNULL:@STRENGTH'
  },
  connectionTimeout: 60000,
  greetingTimeout: 60000,
  socketTimeout: 60000,
  pool: false,              // No pooling (serverless-safe)
  maxConnections: 1         // Single connection
}
```

**HTTP Endpoints:**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | Health check (returns status, uptime, processed count) |
| `/stats` | GET | Statistics (processed count, uptime, SMTP config) |

**Environment Variables:**
```bash
SUPABASE_URL                # Supabase project URL
SUPABASE_SERVICE_ROLE_KEY   # Service role key (NOT anon key)
SMTP_HOST                   # secure.netgains.in
SMTP_PORT                   # 587
SMTP_USER                   # saleslead@netgainstechnologies.com
SMTP_PASS                   # SMTP password
PORT                        # 3001 (optional)
```

---

## 📧 Email Templates

### User Confirmation Email

**Subject:** `Thank you for your interest in [Service Name]`

**Key Elements:**
- NetGains branding and logo
- Personalized greeting with first name
- Service-specific thank you message
- Resource links (brochure, product page, demo)
- About NetGains section
- Full contact information
- Professional HTML design
- Mobile-responsive layout

**Example:**
```
Dear John,

Thank you for your interest in Google Workspace.

We have received your enquiry and truly appreciate you taking the time 
to explore our SaaS offering. Google Workspace is designed to help 
organizations like yours with cloud-based productivity suite, real-time 
collaboration tools, and enterprise-grade security.

Resources:
• Product Brochure
• Product Page
• Overview / Demo

[Company info, contact details, address]
```

### Sales Team Notification Email

**Subject:** `Lead: [First Name] – [Service Name]`

**Key Elements:**
- Lead notification header
- Structured contact details
- Company information
- Service of interest
- Full message content
- Submission timestamp
- Submission ID for tracking

**Example:**
```
🎯 New Lead Submission

Full Name: John Doe
Company: Example Corp
Business Email: john@example.com
Phone: +91 1234567890
Service of Interest: Google Workspace

Message:
I'm interested in Google Workspace for my company...

Submitted: March 6, 2026 at 10:30 AM
Submission ID: contact_1234567890_abc123
```

---

## 🔄 Data Flow Timeline

### Typical Submission Timeline

```
00:00.000 - User clicks "Submit" on contact form
00:00.100 - Frontend validates input
00:00.200 - POST request sent to Supabase Edge Function
00:00.350 - Edge Function validates and saves to database
00:00.400 - Success response returned to frontend
00:00.450 - User sees "Thank you" message

[ASYNCHRONOUS PROCESSING BEGINS]

00:05.000 - Node.js server polls database (scheduled check)
00:05.100 - Detects new submission (status: 'new')
00:05.150 - Begins email processing
00:05.200 - Generates user confirmation email HTML
00:05.250 - Attempt 1: Sends email to user
00:06.500 - ✓ User email sent successfully
00:06.550 - Generates sales notification email HTML
00:06.600 - Attempt 1: Sends email to sales team
00:07.800 - ✓ Sales email sent successfully
00:07.850 - Updates database: status → 'emailed'
00:07.900 - Marks submission as processed in memory

Total user wait time: ~400ms (instant)
Total email processing: ~2.9 seconds (asynchronous)
```

---

## 🎯 Why This Architecture?

### Problems with Old Architecture

#### 1. **ESOCKET write UNKNOWN Errors**
Supabase Edge Functions have network restrictions that cause socket errors with SMTP connections.

#### 2. **Connection Timeout Issues**
Edge Functions have strict timeout limits that conflict with SMTP connection establishment.

#### 3. **transporter.verify() Incompatibility**
The verification step fails in the Deno runtime environment of Edge Functions.

#### 4. **No Retry Logic**
Failed email sends had no automatic retry mechanism.

#### 5. **Blocking User Experience**
Form submission waited for email sending, causing delays and timeouts.

### Benefits of New Architecture

#### 1. **Decoupled Processing** ✅
- User gets instant feedback (form saved)
- Email sending happens asynchronously
- No blocking or timeouts

#### 2. **Native Node.js Environment** ✅
- Nodemailer works perfectly in Node.js
- No Deno runtime incompatibilities
- Full access to npm ecosystem

#### 3. **Robust Retry Logic** ✅
- 3 automatic retries per email
- Exponential backoff (2s, 4s, 6s)
- Detailed error logging

#### 4. **Status Tracking** ✅
- Database tracks email status
- Prevents duplicate sends
- Easy monitoring and debugging

#### 5. **Scalability** ✅
- Can handle high volume
- Polling interval adjustable
- Easy to add more email workers

#### 6. **Monitoring** ✅
- Health check endpoint
- Statistics endpoint
- Comprehensive logging
- Process count tracking

#### 7. **Deployment Flexibility** ✅
- Run on any Node.js environment
- PM2, Docker, Systemd support
- Easy to maintain and update

---

## 🔐 Security Considerations

### Authentication Flow

```
Website → Supabase Edge Function
   ↓
Uses: SUPABASE_ANON_KEY (public)
Purpose: Limited database write access

Node.js Server → Supabase Database
   ↓
Uses: SUPABASE_SERVICE_ROLE_KEY (private)
Purpose: Full database read/write access
```

### Security Measures

1. **Environment Variables**
   - All credentials in `.env` file
   - `.env` in `.gitignore`
   - Never committed to repository

2. **SMTP Encryption**
   - Port 587 with STARTTLS
   - TLS 1.2+ required
   - Encrypted connection enforced

3. **Database Access**
   - Service role key for Node.js
   - Anon key for frontend
   - Proper access control

4. **Server Security**
   - Run as non-root user
   - Firewall rules for port 3001
   - Regular dependency updates

5. **Email Security**
   - SMTP authentication required
   - Sender verification
   - No user-supplied email content in headers

---

## 📊 Monitoring & Metrics

### Key Metrics to Track

1. **Processing Rate**
   - Submissions per hour/day
   - Email send success rate
   - Average processing time

2. **Error Rates**
   - Failed email sends
   - SMTP connection errors
   - Database query errors

3. **System Health**
   - Server uptime
   - Memory usage
   - CPU usage

4. **Email Delivery**
   - User confirmations sent
   - Sales notifications sent
   - Retry attempts needed

### Monitoring Tools

**Health Check:**
```bash
curl http://localhost:3001/health
```

**Statistics:**
```bash
curl http://localhost:3001/stats
```

**Logs (PM2):**
```bash
pm2 logs netgains-email-service --lines 100
```

**Logs (Docker):**
```bash
docker logs -f netgains-email-service
```

---

## 🚀 Deployment Scenarios

### Development
```bash
cd nodejs-email-server
npm install
npm run dev  # Auto-reload on changes
```

### Production - PM2
```bash
npm install -g pm2
pm2 start server.js --name netgains-email-service
pm2 startup
pm2 save
```

### Production - Docker
```bash
docker-compose up -d
```

### Production - Systemd
```bash
sudo systemctl enable netgains-email
sudo systemctl start netgains-email
```

---

## 📈 Future Enhancements

### Planned Improvements

1. **Webhook Support**
   - Real-time processing instead of polling
   - Instant email sending
   - Lower database load

2. **Persistent Processed IDs**
   - Database storage for processed submissions
   - Survives server restarts
   - Better duplicate prevention

3. **Email Queue System**
   - Redis/Bull queue for email jobs
   - Better scalability
   - Priority handling

4. **Analytics Dashboard**
   - Web UI for monitoring
   - Charts and graphs
   - Email delivery reports

5. **Multiple Templates**
   - Different templates per service
   - A/B testing support
   - Template customization

6. **Attachment Support**
   - PDF brochures
   - Company info sheets
   - Service catalogs

---

## 📞 Support & Resources

### Documentation Files
- `/nodejs-email-server/README.md` - Complete server documentation
- `/nodejs-email-server/SETUP-GUIDE.md` - Step-by-step setup
- `/MIGRATION-SUMMARY.md` - Migration details
- `/EMAIL-SERVICE-ARCHITECTURE.md` - This file

### Quick Commands
```bash
npm test        # Test connections
npm start       # Start server
npm run dev     # Development mode
pm2 logs        # View logs
```

### Troubleshooting
See `SETUP-GUIDE.md` for detailed troubleshooting steps.

---

## ✅ Success Checklist

Your email service is working correctly when:

- [x] Server starts without errors
- [x] `/health` returns status "ok"
- [x] Contact form submissions are saved
- [x] New submissions are detected by polling
- [x] User receives confirmation email
- [x] Sales team receives notification email
- [x] Submission status updates to 'emailed'
- [x] No errors in server logs
- [x] Statistics show increasing processed count

---

**Architecture Version:** 2.0  
**Last Updated:** March 6, 2026  
**Status:** ✅ Production Ready
