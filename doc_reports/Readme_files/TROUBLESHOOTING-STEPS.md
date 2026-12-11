# 🚨 Contact Form Emails Not Being Received - Quick Fix Guide

## Current Situation

✅ Contact form submissions are being **saved to database**  
❌ But **NO emails** are being received  

---

## 🎯 Most Likely Cause

**The Node.js email server is NOT running.**

The new architecture requires you to run a separate Node.js server that polls the database and sends emails. If this server isn't running, emails won't be sent even though submissions are saved.

---

## ✅ Step-by-Step Fix

### Step 1: Navigate to Email Server Directory

```bash
cd nodejs-email-server
```

### Step 2: Install Dependencies (if not already done)

```bash
npm install
```

### Step 3: Configure Environment Variables

Check if `.env` file exists:
```bash
ls -la .env
```

If it doesn't exist, create it:
```bash
cp .env.example .env
```

Edit `.env` with your actual credentials:
```bash
nano .env
```

Required values:
```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SMTP_HOST=secure.netgains.in
SMTP_PORT=587
SMTP_USER=saleslead@netgainstechnologies.com
SMTP_PASS=your-smtp-password
```

**Where to get these:**
- **SUPABASE_URL**: Supabase Dashboard → Settings → API → Project URL
- **SUPABASE_SERVICE_ROLE_KEY**: Supabase Dashboard → Settings → API → service_role (secret key)
- **SMTP credentials**: From your email provider (or check Supabase secrets if already configured)

### Step 4: Run Diagnostic

```bash
npm run diagnose
```

This will tell you:
- ✓ If environment variables are configured
- ✓ If Supabase connection works
- ✓ How many submissions are waiting to be processed
- ✓ If the email server is running

**Expected output if server is NOT running:**
```
⚠️  DIAGNOSIS: Submissions waiting to be processed

You have 3 submission(s) with status='new'
These have NOT been emailed yet.

POSSIBLE CAUSES:
1. Node.js email server is NOT running  ← THIS IS YOUR ISSUE
```

### Step 5: Test Connections

```bash
npm test
```

This verifies:
- ✓ Supabase connection
- ✓ SMTP configuration
- ✓ Database access

**Expected output:**
```
✅ All tests passed! The email service is ready to run.
```

If tests fail, fix those issues first before proceeding.

### Step 6: Start the Email Server

```bash
npm start
```

**Expected output:**
```
=== NetGains Email Service Starting ===
Checking environment variables...
✓ All environment variables configured
✓ SMTP transporter configured
  Host: secure.netgains.in
  Port: 587
  User: saleslead@netgainstechnologies.com

=== Email Service Ready ===
Polling Supabase every 10 seconds for new submissions...
Press Ctrl+C to stop

✓ HTTP server listening on port 3001
  Health check: http://localhost:3001/health
  Statistics: http://localhost:3001/stats
```

### Step 7: Watch for Processing

Within 10 seconds, you should see pending submissions being processed:

```
✓ Found 3 contact submission(s) in database

🆕 New submission detected: contact_1234567890_abc123

=== Processing Contact Submission contact_1234567890_abc123 ===
  Name: John Doe
  Email: john@example.com
  Service: googleworkspace

→ Sending confirmation email to user...
  → Attempt 1/3 to send email to john@example.com
  ✓ Email sent successfully on attempt 1
    Message ID: <abc123@secure.netgains.in>
    Response: 250 OK
✓ Confirmation email sent to john@example.com

→ Sending notification to sales team...
  → Attempt 1/3 to send email to saleslead@netgainstechnologies.com
  ✓ Email sent successfully on attempt 1
    Message ID: <def456@secure.netgains.in>
    Response: 250 OK
✓ Sales notification sent to saleslead@netgainstechnologies.com

✓ Successfully processed submission contact_1234567890_abc123

✓ Updated submission contact_1234567890_abc123 status to 'emailed'
```

### Step 8: Verify Emails Arrived

1. **Check user email** (the person who submitted the form)
   - Look in inbox
   - Check spam/junk folder
   - Should receive professional confirmation email

2. **Check sales team email** (saleslead@netgainstechnologies.com)
   - Look in inbox
   - Check spam/junk folder
   - Should receive lead notification email

---

## 🔄 For Future Submissions

The email server must keep running to process new submissions. You have several options:

### Option 1: Keep Terminal Open (Development)

Leave the terminal window open with `npm start` running.

**Pros:** Simple, immediate logs  
**Cons:** Stops when you close terminal

### Option 2: PM2 (Recommended for Production)

```bash
# Install PM2 globally
npm install -g pm2

# Start the service
pm2 start server.js --name netgains-email-service

# Set up auto-restart on server reboot
pm2 startup
pm2 save

# View logs
pm2 logs netgains-email-service

# Stop/restart
pm2 restart netgains-email-service
pm2 stop netgains-email-service
```

**Pros:** Auto-restart, runs in background, monitors health  
**Cons:** Requires PM2 installation

### Option 3: Docker

```bash
# Build and run
docker-compose up -d

# View logs
docker logs -f netgains-email-service

# Stop
docker-compose down
```

**Pros:** Containerized, portable  
**Cons:** Requires Docker installed

---

## 🐛 Troubleshooting

### Problem: "Missing required environment variables"

**Solution:** Edit `.env` file and add all required variables

```bash
nano .env
```

### Problem: "Error fetching submissions"

**Solution:** Check your SUPABASE_SERVICE_ROLE_KEY

1. Go to Supabase Dashboard → Settings → API
2. Copy the **service_role** key (NOT the anon key)
3. Update `.env` file

### Problem: "SMTP connection failed" or "Authentication failed"

**Solution:** Verify SMTP credentials

1. Check `SMTP_USER` and `SMTP_PASS` in `.env`
2. Test with: `npm test`
3. If test fails, credentials are wrong

### Problem: "Email sent successfully" but not received

**Solutions:**

1. **Check spam folder** (both user and sales email)
2. **Wait 1-2 minutes** (sometimes delayed)
3. **Verify email address** in submission is correct
4. **Check SMTP server logs** with your email provider

### Problem: Server crashes or stops

**Solution:** Use PM2 for auto-restart

```bash
pm2 start server.js --name netgains-email-service
pm2 startup
pm2 save
```

---

## 📊 Monitoring

### Check if server is running:

```bash
curl http://localhost:3001/health
```

Response:
```json
{
  "status": "ok",
  "service": "NetGains Email Service",
  "uptime": 1234.56,
  "processedCount": 10
}
```

### Check how many emails sent:

```bash
curl http://localhost:3001/stats
```

Response:
```json
{
  "processedSubmissions": 10,
  "uptime": 1234.56,
  "smtpConfig": {
    "host": "secure.netgains.in",
    "port": "587",
    "user": "saleslead@netgainstechnologies.com"
  }
}
```

The `processedCount` should increase with each submission.

---

## 🎯 Quick Checklist

Before asking for help, verify:

- [ ] `.env` file exists with all 6 required variables
- [ ] `npm test` passes all connection tests
- [ ] `npm run diagnose` shows submissions in database
- [ ] Email server is running (`npm start`)
- [ ] Server logs show "Email sent successfully"
- [ ] Checked spam folder in both user and sales email
- [ ] Waited at least 2-3 minutes for email delivery

---

## 📞 Getting Help

If still having issues:

1. **Run diagnostic and share output:**
   ```bash
   npm run diagnose > diagnostic-output.txt
   ```

2. **Share server logs (last 50 lines):**
   ```bash
   npm start > server-log.txt
   ```

3. **Check these files:**
   - `/nodejs-email-server/TROUBLESHOOTING.md` - Comprehensive troubleshooting
   - `/nodejs-email-server/README.md` - Full documentation
   - `/MIGRATION-SUMMARY.md` - Architecture overview

---

## ⚡ Quick Start Commands

```bash
# Navigate to email server
cd nodejs-email-server

# Install dependencies
npm install

# Configure environment
cp .env.example .env
nano .env  # Edit with your credentials

# Test everything
npm test

# Diagnose current state
npm run diagnose

# Start the server
npm start

# OR start with PM2 (production)
npm install -g pm2
pm2 start server.js --name netgains-email-service
pm2 logs netgains-email-service
```

---

**TL;DR:** The email server is a separate process that needs to be running. Start it with `npm start` in the `/nodejs-email-server/` directory and keep it running to process emails.
