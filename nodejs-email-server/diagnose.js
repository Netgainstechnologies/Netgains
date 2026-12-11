/**
 * Diagnostic Script for NetGains Email Service
 * This script helps identify why emails aren't being sent
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

console.log('\n╔═══════════════════════════════════════════════════════════════╗');
console.log('║                                                               ║');
console.log('║         NetGains Email Service - Diagnostic Tool             ║');
console.log('║                                                               ║');
console.log('╚═══════════════════════════════════════════════════════════════╝\n');

// Check environment variables
console.log('1️⃣  Checking Environment Variables...');
const requiredVars = [
  'SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS'
];

let envOk = true;
requiredVars.forEach(varName => {
  if (process.env[varName]) {
    console.log(`   ✓ ${varName} is set`);
  } else {
    console.log(`   ✗ ${varName} is MISSING`);
    envOk = false;
  }
});

if (!envOk) {
  console.log('\n❌ Fix missing environment variables before proceeding.\n');
  process.exit(1);
}

console.log('\n2️⃣  Testing Supabase Connection...');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function diagnose() {
  try {
    // Test basic connectivity
    console.log('   → Connecting to Supabase...');
    const { data: testData, error: testError } = await supabase
      .from('kv_store_db37aaf0')
      .select('count')
      .limit(1);

    if (testError) {
      console.log(`   ✗ Connection failed: ${testError.message}`);
      console.log('   → Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
      process.exit(1);
    }

    console.log('   ✓ Connected to Supabase successfully');

    // Fetch all contact submissions
    console.log('\n3️⃣  Checking Contact Submissions...');
    console.log('   → Querying database for contact submissions...');
    
    const { data, error } = await supabase
      .from('kv_store_db37aaf0')
      .select('key, value')
      .like('key', 'contact_submission:%');

    if (error) {
      console.log(`   ✗ Query failed: ${error.message}`);
      process.exit(1);
    }

    if (!data || data.length === 0) {
      console.log('   ⚠️  No contact submissions found in database');
      console.log('\n┌─────────────────────────────────────────────────────────────┐');
      console.log('│ DIAGNOSIS: No submissions in database                      │');
      console.log('│                                                             │');
      console.log('│ This means:                                                 │');
      console.log('│ • The contact form has not been submitted yet, OR          │');
      console.log('│ • Submissions are not being saved to the database          │');
      console.log('│                                                             │');
      console.log('│ ACTION REQUIRED:                                            │');
      console.log('│ 1. Go to your website contact form                         │');
      console.log('│ 2. Submit a test form                                      │');
      console.log('│ 3. Run this diagnostic again                               │');
      console.log('│                                                             │');
      console.log('│ If submissions still don\'t appear, check:                  │');
      console.log('│ • Supabase Edge Function logs for errors                   │');
      console.log('│ • Contact form is posting to correct endpoint              │');
      console.log('└─────────────────────────────────────────────────────────────┘\n');
      process.exit(0);
    }

    console.log(`   ✓ Found ${data.length} contact submission(s)`);

    // Analyze submissions
    console.log('\n4️⃣  Analyzing Submissions...\n');

    let newCount = 0;
    let emailedCount = 0;
    let otherCount = 0;

    const submissions = data.map(record => {
      const value = typeof record.value === 'string' 
        ? JSON.parse(record.value) 
        : record.value;
      return { key: record.key, ...value };
    });

    // Sort by date (newest first)
    submissions.sort((a, b) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    console.log('   Recent submissions:');
    console.log('   ─────────────────────────────────────────────────────────────');

    submissions.slice(0, 10).forEach((sub, index) => {
      const status = sub.status || 'unknown';
      const statusIcon = status === 'new' ? '🆕' : status === 'emailed' ? '✅' : '❓';
      
      if (status === 'new') newCount++;
      else if (status === 'emailed') emailedCount++;
      else otherCount++;

      const date = new Date(sub.submittedAt).toLocaleString();
      console.log(`   ${index + 1}. ${statusIcon} ${sub.name} (${sub.email})`);
      console.log(`      Status: ${status}`);
      console.log(`      Service: ${sub.service || 'Not specified'}`);
      console.log(`      Submitted: ${date}`);
      if (sub.emailSentAt) {
        console.log(`      Email sent: ${new Date(sub.emailSentAt).toLocaleString()}`);
      }
      console.log('');
    });

    // Summary
    console.log('\n5️⃣  Summary & Diagnosis...\n');
    console.log('   Status Breakdown:');
    console.log(`   • New (waiting for email): ${newCount}`);
    console.log(`   • Emailed (processed): ${emailedCount}`);
    console.log(`   • Other: ${otherCount}`);
    console.log(`   • Total: ${data.length}\n`);

    // Provide diagnosis
    if (newCount > 0) {
      console.log('┌─────────────────────────────────────────────────────────────┐');
      console.log('│ ⚠️  DIAGNOSIS: Submissions waiting to be processed          │');
      console.log('│                                                             │');
      console.log(`│ You have ${newCount} submission(s) with status='new'             │`);
      console.log('│ These have NOT been emailed yet.                           │');
      console.log('│                                                             │');
      console.log('│ POSSIBLE CAUSES:                                            │');
      console.log('│ 1. Node.js email server is NOT running                     │');
      console.log('│ 2. Email server started BEFORE these submissions           │');
      console.log('│ 3. Email sending is failing (check server logs)            │');
      console.log('│                                                             │');
      console.log('│ RECOMMENDED ACTIONS:                                        │');
      console.log('│ 1. Start the email server: npm start                       │');
      console.log('│ 2. Watch the logs for processing messages                  │');
      console.log('│ 3. New submissions should be processed within 10 seconds   │');
      console.log('│                                                             │');
      console.log('│ TO START THE SERVER:                                        │');
      console.log('│   cd nodejs-email-server                                   │');
      console.log('│   npm start                                                 │');
      console.log('│                                                             │');
      console.log('└─────────────────────────────────────────────────────────────┘\n');
    } else if (emailedCount > 0 && newCount === 0) {
      console.log('┌─────────────────────────────────────────────────────────────┐');
      console.log('│ ✅ DIAGNOSIS: System is working correctly!                  │');
      console.log('│                                                             │');
      console.log(`│ All ${emailedCount} submission(s) have been emailed successfully.   │`);
      console.log('│                                                             │');
      console.log('│ If you\'re not receiving emails, check:                     │');
      console.log('│ 1. Spam/Junk folder in your email client                   │');
      console.log('│ 2. Email addresses are correct                             │');
      console.log('│ 3. SMTP_USER email address can send emails                 │');
      console.log('│                                                             │');
      console.log('│ To submit a NEW test:                                       │');
      console.log('│ 1. Go to the contact form on your website                  │');
      console.log('│ 2. Submit with a different email address                   │');
      console.log('│ 3. Email should arrive within 10-30 seconds                │');
      console.log('│                                                             │');
      console.log('└─────────────────────────────────────────────────────────────┘\n');
    } else {
      console.log('┌─────────────────────────────────────────────────────────────┐');
      console.log('│ ℹ️  DIAGNOSIS: Unknown status detected                      │');
      console.log('│                                                             │');
      console.log('│ Some submissions have unexpected status values.            │');
      console.log('│ This could indicate database corruption or manual edits.   │');
      console.log('│                                                             │');
      console.log('│ Please review the submission list above and check:         │');
      console.log('│ • Each submission should have status: \'new\' or \'emailed\'   │');
      console.log('│ • If status is missing or different, manually update it    │');
      console.log('│                                                             │');
      console.log('└─────────────────────────────────────────────────────────────┘\n');
    }

    // Additional checks
    console.log('6️⃣  Additional Checks...\n');

    // Check if server is running
    const http = require('http');
    const PORT = process.env.PORT || 3001;
    
    console.log(`   → Checking if email server is running on port ${PORT}...`);
    
    const checkServer = new Promise((resolve) => {
      const req = http.get(`http://localhost:${PORT}/health`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const health = JSON.parse(data);
            console.log('   ✓ Email server IS running');
            console.log(`      Uptime: ${Math.floor(health.uptime)} seconds`);
            console.log(`      Processed: ${health.processedCount} submissions`);
            resolve(true);
          } catch (e) {
            console.log('   ✗ Server responded but with invalid data');
            resolve(false);
          }
        });
      });
      
      req.on('error', () => {
        console.log('   ✗ Email server is NOT running');
        console.log('      Start it with: npm start');
        resolve(false);
      });
      
      req.setTimeout(2000, () => {
        console.log('   ✗ Server health check timed out');
        req.destroy();
        resolve(false);
      });
    });

    await checkServer;

    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('Diagnostic complete!\n');

  } catch (error) {
    console.error('\n❌ Diagnostic failed:', error.message);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
}

diagnose();
