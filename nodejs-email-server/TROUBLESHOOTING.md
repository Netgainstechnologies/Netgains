# 🔧 Troubleshooting Guide - No Emails Being Received

## Quick Diagnosis

Run this command first to identify the problem:

```bash
npm run diagnose
```

This will check:
- ✅ Environment variables
- ✅ Supabase connection
- ✅ Contact submissions in database
- ✅ Submission statuses (new vs emailed)
- ✅ Whether email server is running

---

## Common Issues & Solutions

### Issue 1: "No contact submissions found in database"

**Symptoms:**
- Form submits successfully
- But no data in database
- Diagnostic shows 0 submissions

**Causes:**
- Supabase Edge Function not saving to database
- Frontend not calling correct endpoint
- Database table doesn't exist

**Solutions:**

1. **Check Supabase Edge Function logs:**
   - Go to Supabase Dashboard
   - Navigate to Edge Functions → Logs
   - Look for errors in `/make-server-db37aaf0/contact-submissions`

2. **Verify frontend is calling correct endpoint:**
   - Open browser DevTools → Network tab
   - Submit contact form
   - Check the POST request URL
   - Should be: `https://[project].supabase.co/functions/v1/make-server-db37aaf0/contact-submissions`

3. **Manually check database:**
   - Supabase Dashboard → Table Editor
   - Open `kv_store_db37aaf0` table
   - Look for rows where `key` starts with `contact_submission:`

---

### Issue 2: "Submissions have status='new' but no emails sent"

**Symptoms:**
- Submissions saved to database ✅
- Status is 'new' (not 'emailed')
- No emails received
- Diagnostic shows: "X submission(s) waiting to be processed"

**Cause:**
Node.js email server is NOT running

**Solution:**

```bash
# Navigate to email server directory
cd nodejs-email-server

# Start the server
npm start
```

**What you should see:**
```
=== NetGains Email Service Starting ===
✓ All environment variables configured
✓ SMTP transporter configured

=== Email Service Ready ===
Polling Supabase every 10 seconds for new submissions...

✓ HTTP server listening on port 3001
```

Within 10 seconds, you should see:
```
🆕 New submission detected: contact_1234567890_abc123

=== Processing Contact Submission contact_1234567890_abc123 ===
  Name: John Doe
  Email: john@example.com
  Service: googleworkspace

→ Sending confirmation email to user...
  → Attempt 1/3 to send email to john@example.com
  ✓ Email sent successfully on attempt 1
✓ Confirmation email sent to john@example.com

→ Sending notification to sales team...
  → Attempt 1/3 to send email to saleslead@netgainstechnologies.com
  ✓ Email sent successfully on attempt 1
✓ Sales notification sent to saleslead@netgainstechnologies.com

✓ Successfully processed submission contact_1234567890_abc123
✓ Updated submission contact_1234567890_abc123 status to 'emailed'
```

---

### Issue 3: "Email server is running but still no emails"

**Symptoms:**
- Server is running
- Submissions detected
- But email sending fails

**Diagnostic output:**
```
✗ Attempt 1/3 failed: Connection timeout
✗ Attempt 2/3 failed: Connection timeout
✗ Attempt 3/3 failed: Connection timeout
❌ Failed to process submission
```

**Causes:**
- SMTP credentials incorrect
- Firewall blocking port 587
- Network connectivity issues

**Solutions:**

1. **Verify SMTP credentials in `.env`:**
   ```bash
   cat .env
   ```
   
   Check:
   - `SMTP_HOST=secure.netgains.in`
   - `SMTP_PORT=587`
   - `SMTP_USER=saleslead@netgainstechnologies.com`
   - `SMTP_PASS=your_actual_password` (correct password?)

2. **Test SMTP connection:**
   ```bash
   npm test
   ```
   
   If this fails, your SMTP credentials are wrong.

3. **Check firewall/network:**
   ```bash
   # Test if port 587 is reachable
   telnet secure.netgains.in 587
   
   # Or use nc (netcat)
   nc -zv secure.netgains.in 587
   ```
   
   If connection fails, your firewall or network is blocking SMTP.

4. **Try manual SMTP test:**
   Edit `test-connection.js` and uncomment the sendMail section, then:
   ```bash
   npm test
   ```

---

### Issue 4: "Emails sent successfully but not received"

**Symptoms:**
- Server logs show: "✓ Email sent successfully"
- Server logs show: "Message ID: <abc123@...>"
- But no email in inbox

**Causes:**
- Emails in spam/junk folder
- Email address typo
- SMTP server delivered but recipient server rejected
- Delay in email delivery

**Solutions:**

1. **Check spam/junk folder:**
   - Both for user email and sales team email
   - Mark as "Not Spam" if found

2. **Verify email addresses:**
   - Check the submission in database
   - Ensure email addresses are correct
   - No typos in `SMTP_USER` in `.env`

3. **Check SMTP server logs:**
   - Contact your SMTP provider
   - Ask for delivery logs for the Message ID
   - They can tell you if email was delivered or bounced

4. **Test with known working email:**
   Submit form with a Gmail/Outlook address you control

5. **Wait a few minutes:**
   Sometimes email delivery is delayed (especially with spam filters)

---

### Issue 5: "Missing required environment variables"

**Symptoms:**
```
❌ Missing required environment variables:
  - SUPABASE_URL
  - SMTP_PASS
```

**Solution:**

1. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` with correct values:**
   ```bash
   nano .env
   # or
   vim .env
   # or open in your text editor
   ```

3. **Get Supabase credentials:**
   - Supabase Dashboard → Settings → API
   - Copy "Project URL" → `SUPABASE_URL`
   - Copy "service_role" secret → `SUPABASE_SERVICE_ROLE_KEY`

4. **Get SMTP credentials:**
   - From your SMTP provider
   - Or from Supabase secrets (if already configured)

---

## Step-by-Step Debugging

### Step 1: Run Diagnostic
```bash
npm run diagnose
```

### Step 2: Check if submissions exist
If diagnostic shows "No contact submissions found":
- Submit a test form
- Run diagnostic again
- If still no submissions, check Supabase Edge Function

### Step 3: Check submission status
If diagnostic shows submissions with `status='new'`:
- Email server is not running OR
- Email sending is failing

### Step 4: Start email server
```bash
npm start
```

Watch the output carefully. You should see:
1. Server startup messages
2. Within 10 seconds: "New submission detected"
3. Email sending attempts
4. Success or error messages

### Step 5: Check server logs
Look for these patterns:

**Success pattern:**
```
✓ Email sent successfully on attempt 1
✓ Confirmation email sent to user@example.com
✓ Sales notification sent to saleslead@netgainstechnologies.com
✓ Successfully processed submission
```

**Failure pattern:**
```
✗ Attempt 1/3 failed: [error message]
✗ Attempt 2/3 failed: [error message]
✗ Attempt 3/3 failed: [error message]
❌ Failed to process submission
```

### Step 6: Fix errors
Based on error messages:
- "Connection timeout" → Firewall/network issue
- "Authentication failed" → Wrong SMTP credentials
- "ENOTFOUND" → Wrong SMTP host
- "ECONNREFUSED" → SMTP server not accepting connections

---

## Testing Email Delivery

### Manual Test

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Submit test form:**
   - Go to your website
   - Fill out contact form with YOUR email
   - Click Submit

3. **Watch server logs:**
   - Should see "New submission detected" within 10 seconds
   - Should see email sending attempts
   - Should see success messages

4. **Check your email:**
   - Wait 30-60 seconds
   - Check inbox for confirmation email
   - Check spam/junk folder if not in inbox

5. **Check sales email:**
   - Login to `saleslead@netgainstechnologies.com`
   - Look for "Lead: [Your Name]" email
   - Check spam folder

---

## Common Error Messages

### "Error fetching submissions: relation 'kv_store_db37aaf0' does not exist"
**Cause:** Database table doesn't exist  
**Solution:** Check Supabase project, table should be auto-created

### "Error: Invalid login: 535 Authentication failed"
**Cause:** Wrong SMTP username or password  
**Solution:** Verify `SMTP_USER` and `SMTP_PASS` in `.env`

### "Error: Connection timeout"
**Cause:** Network/firewall blocking SMTP  
**Solution:** Check firewall rules, allow outbound port 587

### "Error: Mail command failed: 550 Relay not permitted"
**Cause:** SMTP server doesn't allow sending from this address  
**Solution:** Verify `SMTP_USER` is authorized to send emails

---

## Logs to Check

### 1. Email Server Logs
```bash
# If running with npm start
# Just watch the terminal output

# If running with PM2
pm2 logs netgains-email-service --lines 100

# If running with systemd
sudo journalctl -u netgains-email -f -n 100

# If running with Docker
docker logs -f netgains-email-service
```

### 2. Supabase Edge Function Logs
- Supabase Dashboard
- Edge Functions → server
- Click "Logs" tab
- Look for POST /make-server-db37aaf0/contact-submissions

### 3. Frontend Browser Console
- Open DevTools (F12)
- Console tab
- Look for errors when submitting form
- Network tab to see API calls

---

## Health Checks

### Check if server is running:
```bash
curl http://localhost:3001/health
```

**Expected response:**
```json
{
  "status": "ok",
  "service": "NetGains Email Service",
  "uptime": 123.45,
  "processedCount": 5
}
```

### Check statistics:
```bash
curl http://localhost:3001/stats
```

**Expected response:**
```json
{
  "processedSubmissions": 5,
  "uptime": 123.45,
  "smtpConfig": {
    "host": "secure.netgains.in",
    "port": "587",
    "user": "saleslead@netgainstechnologies.com"
  }
}
```

---

## Still Having Issues?

### 1. Enable Debug Mode

Edit `server.js` and change:
```javascript
debug: false,
logger: false,
```

To:
```javascript
debug: true,
logger: true,
```

Then restart the server. You'll see detailed SMTP communication.

### 2. Collect Information

Before asking for help, collect:
- Output of `npm run diagnose`
- Server logs (last 50 lines)
- Error messages
- Supabase Edge Function logs
- Your `.env` file (with passwords redacted)

### 3. Create Minimal Test

Try sending a simple test email:
```javascript
// test-email.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

transporter.sendMail({
  from: process.env.SMTP_USER,
  to: 'your-email@example.com',
  subject: 'Test Email',
  text: 'This is a test email from NetGains email service.'
}).then(info => {
  console.log('Email sent:', info.messageId);
}).catch(error => {
  console.error('Failed to send:', error);
});
```

Run:
```bash
node test-email.js
```

If this works, the problem is with the polling/processing logic.  
If this fails, the problem is with SMTP configuration.

---

## Prevention

### Regular Monitoring

1. **Set up health check monitoring:**
   ```bash
   # Add to crontab
   */5 * * * * curl -f http://localhost:3001/health || echo "Email server is down!"
   ```

2. **Monitor logs regularly:**
   ```bash
   pm2 logs netgains-email-service
   ```

3. **Check processed count:**
   ```bash
   curl http://localhost:3001/stats
   ```

   Should increase with each submission.

### Automated Restart

Use PM2 to auto-restart on crash:
```bash
pm2 start server.js --name netgains-email-service
pm2 startup
pm2 save
```

---

**Need more help? Run `npm run diagnose` and share the output!**
