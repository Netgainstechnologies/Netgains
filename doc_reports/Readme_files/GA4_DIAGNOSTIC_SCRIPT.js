/**
 * ===================================================================
 * Google Analytics 4 (GA4) Diagnostic Script
 * ===================================================================
 * 
 * Instructions:
 * 1. Open www.netgainstechnologies.com in your browser
 * 2. Open Developer Tools (F12 or Right-click → Inspect)
 * 3. Go to the "Console" tab
 * 4. Copy and paste this ENTIRE script
 * 5. Press Enter to run
 * 6. Copy the generated report
 * 
 * ===================================================================
 */

(function() {
  console.clear();
  console.log('%c🔍 GA4 DIAGNOSTIC AUDIT STARTING...', 'color: #0060b4; font-size: 18px; font-weight: bold;');
  console.log('Website: ' + window.location.href);
  console.log('Audit Date: ' + new Date().toISOString());
  console.log('═══════════════════════════════════════════════════════════\n');

  const results = {
    url: window.location.href,
    auditDate: new Date().toISOString(),
    checks: {}
  };

  // ===================================================================
  // CHECK 1: Script Presence in HTML
  // ===================================================================
  console.log('%c📋 CHECK 1: GA4 Script Presence', 'color: #0060b4; font-weight: bold;');
  
  const gtagScripts = Array.from(document.querySelectorAll('script')).filter(s => 
    s.src && s.src.includes('googletagmanager.com/gtag/js')
  );
  
  results.checks.scriptPresence = {
    installed: gtagScripts.length > 0,
    count: gtagScripts.length,
    urls: gtagScripts.map(s => s.src)
  };

  if (gtagScripts.length === 0) {
    console.log('❌ GA4 Script NOT FOUND in HTML');
  } else if (gtagScripts.length === 1) {
    console.log('✅ GA4 Script FOUND: ' + gtagScripts[0].src);
  } else {
    console.warn('⚠️ DUPLICATE GA4 Scripts FOUND (' + gtagScripts.length + ' instances)');
    gtagScripts.forEach((s, i) => console.log(`   ${i+1}. ${s.src}`));
  }
  console.log('');

  // ===================================================================
  // CHECK 2: Measurement ID Verification
  // ===================================================================
  console.log('%c🔑 CHECK 2: Measurement ID Verification', 'color: #0060b4; font-weight: bold;');
  
  const measurementIds = gtagScripts.map(s => {
    const match = s.src.match(/id=(G-[A-Z0-9]+)/);
    return match ? match[1] : null;
  }).filter(Boolean);

  results.checks.measurementId = {
    found: measurementIds.length > 0,
    ids: measurementIds,
    expected: 'G-ES9DCFWZJL'
  };

  if (measurementIds.length === 0) {
    console.log('❌ NO Measurement ID found in scripts');
  } else {
    measurementIds.forEach(id => {
      if (id === 'G-ES9DCFWZJL') {
        console.log('✅ Correct Measurement ID: ' + id);
      } else {
        console.warn('⚠️ Unexpected Measurement ID: ' + id + ' (Expected: G-ES9DCFWZJL)');
      }
    });
  }
  console.log('');

  // ===================================================================
  // CHECK 3: gtag() Function Status
  // ===================================================================
  console.log('%c⚙️ CHECK 3: gtag() Function Status', 'color: #0060b4; font-weight: bold;');
  
  results.checks.gtagFunction = {
    defined: typeof window.gtag === 'function',
    dataLayerExists: Array.isArray(window.dataLayer),
    dataLayerLength: window.dataLayer ? window.dataLayer.length : 0
  };

  if (typeof window.gtag !== 'function') {
    console.log('❌ gtag() function is NOT DEFINED');
    console.log('   This means the GA4 script did not load or execute properly');
  } else {
    console.log('✅ gtag() function is DEFINED and ready');
  }

  if (!Array.isArray(window.dataLayer)) {
    console.log('❌ dataLayer is NOT DEFINED');
  } else {
    console.log('✅ dataLayer exists with ' + window.dataLayer.length + ' items');
  }
  console.log('');

  // ===================================================================
  // CHECK 4: Console Errors
  // ===================================================================
  console.log('%c🐛 CHECK 4: JavaScript Console Errors', 'color: #0060b4; font-weight: bold;');
  console.log('Check the Console tab for any RED error messages');
  console.log('Common issues to look for:');
  console.log('  • CSP (Content Security Policy) violations');
  console.log('  • Network errors loading gtag.js');
  console.log('  • JavaScript errors before GA4 initialization');
  console.log('');

  // ===================================================================
  // CHECK 5: Network Request Verification
  // ===================================================================
  console.log('%c🌐 CHECK 5: Network Request Verification', 'color: #0060b4; font-weight: bold;');
  console.log('📌 MANUAL STEP REQUIRED:');
  console.log('1. Go to the Network tab in DevTools');
  console.log('2. Filter by "google-analytics" or "collect"');
  console.log('3. Reload the page');
  console.log('4. Look for requests to:');
  console.log('   • https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL');
  console.log('   • https://www.google-analytics.com/g/collect?...');
  console.log('');
  console.log('✅ If you see these requests with Status 200, GA4 is working');
  console.log('❌ If Status is 0, blocked, or 4xx/5xx, there\'s a network issue');
  console.log('');

  // ===================================================================
  // CHECK 6: Test Event Firing
  // ===================================================================
  console.log('%c🎯 CHECK 6: Test Event Firing', 'color: #0060b4; font-weight: bold;');
  
  if (typeof window.gtag === 'function') {
    console.log('Sending test event...');
    try {
      window.gtag('event', 'diagnostic_test', {
        test_type: 'manual_diagnostic',
        timestamp: Date.now()
      });
      console.log('✅ Test event sent successfully');
      console.log('   Event name: diagnostic_test');
      console.log('   Check GA4 DebugView in 5-10 seconds');
      results.checks.testEvent = { sent: true, error: null };
    } catch (error) {
      console.error('❌ Error sending test event:', error);
      results.checks.testEvent = { sent: false, error: error.message };
    }
  } else {
    console.log('⚠️ Cannot test - gtag() not available');
    results.checks.testEvent = { sent: false, error: 'gtag not defined' };
  }
  console.log('');

  // ===================================================================
  // CHECK 7: Content Security Policy (CSP)
  // ===================================================================
  console.log('%c🛡️ CHECK 7: Content Security Policy Check', 'color: #0060b4; font-weight: bold;');
  
  const cspMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  const cspHeader = '(Check Network tab → Response Headers → content-security-policy)';
  
  results.checks.csp = {
    metaTagPresent: !!cspMeta,
    metaContent: cspMeta ? cspMeta.getAttribute('content') : null
  };

  if (cspMeta) {
    console.log('⚠️ CSP Meta Tag FOUND:');
    console.log('   ' + cspMeta.getAttribute('content'));
    console.log('   Verify it allows:');
    console.log('   • script-src: https://www.googletagmanager.com');
    console.log('   • connect-src: https://www.google-analytics.com');
  } else {
    console.log('✅ No CSP meta tag found (check HTTP headers in Network tab)');
  }
  console.log('');

  // ===================================================================
  // CHECK 8: Cookie Consent / Ad Blockers
  // ===================================================================
  console.log('%c🍪 CHECK 8: Cookie Consent & Ad Blockers', 'color: #0060b4; font-weight: bold;');
  
  const gaCookies = document.cookie.split(';').filter(c => c.trim().startsWith('_ga'));
  
  results.checks.cookies = {
    gasCookiesFound: gaCookies.length > 0,
    count: gaCookies.length
  };

  if (gaCookies.length === 0) {
    console.log('⚠️ NO Google Analytics cookies found (_ga, _ga_*)');
    console.log('   Possible causes:');
    console.log('   1. Cookie consent banner blocking cookies');
    console.log('   2. Ad blocker installed (uBlock Origin, AdBlock, etc.)');
    console.log('   3. Browser privacy settings blocking 3rd party cookies');
    console.log('   4. GA4 script not executing properly');
  } else {
    console.log('✅ Google Analytics cookies found (' + gaCookies.length + '):');
    gaCookies.forEach(c => console.log('   ' + c.trim()));
  }
  console.log('');

  // ===================================================================
  // CHECK 9: SPA Page Tracking (usePageTracking hook)
  // ===================================================================
  console.log('%c📱 CHECK 9: SPA Page Tracking Hook', 'color: #0060b4; font-weight: bold;');
  console.log('This is a React SPA, so page views must be tracked manually');
  console.log('The usePageTracking hook should call:');
  console.log('  gtag("config", "G-ES9DCFWZJL", { page_path: "/path" })');
  console.log('');
  console.log('To verify:');
  console.log('1. Navigate to different pages on the site');
  console.log('2. Check Network tab for /g/collect requests after each navigation');
  console.log('3. Check GA4 Realtime report for page view events');
  console.log('');

  // ===================================================================
  // CHECK 10: Browser Extension Interference
  // ===================================================================
  console.log('%c🧩 CHECK 10: Browser Extension Check', 'color: #0060b4; font-weight: bold;');
  console.log('Common extensions that block GA4:');
  console.log('  • uBlock Origin');
  console.log('  • AdBlock / AdBlock Plus');
  console.log('  • Privacy Badger');
  console.log('  • Ghostery');
  console.log('  • Brave Browser (built-in blocker)');
  console.log('');
  console.log('🔧 FIX: Test in Incognito/Private mode with extensions disabled');
  console.log('');

  // ===================================================================
  // FINAL SUMMARY
  // ===================================================================
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
  console.log('%c📊 DIAGNOSTIC SUMMARY', 'color: #0060b4; font-size: 16px; font-weight: bold;');
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
  console.log('');

  // Generate diagnosis
  let diagnosis = '';
  let severity = 'MINOR';
  let rootCause = '';
  let recommendedFix = '';

  if (!results.checks.scriptPresence.installed) {
    diagnosis = 'CRITICAL: GA4 script not installed';
    severity = 'CRITICAL';
    rootCause = 'The gtag.js script is missing from the HTML';
    recommendedFix = 'Add the GA4 script to index.html in the <head> section';
  } else if (!results.checks.gtagFunction.defined) {
    diagnosis = 'CRITICAL: gtag() function not loaded';
    severity = 'CRITICAL';
    rootCause = 'The GA4 script loaded but gtag() is not defined. Likely a JavaScript error or CSP blocking execution.';
    recommendedFix = 'Check Console for errors. Verify CSP headers allow googletagmanager.com. Test in Incognito mode.';
  } else if (results.checks.scriptPresence.count > 1) {
    diagnosis = 'WARNING: Duplicate GA4 installations detected';
    severity = 'MEDIUM';
    rootCause = `Found ${results.checks.scriptPresence.count} GA4 scripts. This causes duplicate tracking.`;
    recommendedFix = 'Remove duplicate GA4 scripts. Keep only ONE instance in index.html.';
  } else if (!results.checks.cookies.gasCookiesFound) {
    diagnosis = 'WARNING: No GA cookies found';
    severity = 'MEDIUM';
    rootCause = 'Ad blocker, cookie consent, or privacy settings blocking GA4';
    recommendedFix = 'Test in Incognito mode without ad blockers. Check cookie consent implementation.';
  } else {
    diagnosis = 'GA4 appears to be installed correctly';
    severity = 'MINOR';
    rootCause = 'Script is present and gtag() is defined';
    recommendedFix = 'Check Network tab for /g/collect requests. Verify events in GA4 DebugView. Wait 24-48h for reports.';
  }

  console.log('🔍 Final Diagnosis:', diagnosis);
  console.log('⚠️ Severity Level:', severity);
  console.log('🎯 Root Cause:', rootCause);
  console.log('🔧 Recommended Fix:', recommendedFix);
  console.log('');

  // ===================================================================
  // FORMATTED REPORT
  // ===================================================================
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
  console.log('%c📋 COPY THIS REPORT:', 'color: #0060b4; font-size: 16px; font-weight: bold;');
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
  console.log('');

  const report = `
═══════════════════════════════════════════════════════════
GA4 INTEGRATION AUDIT REPORT
═══════════════════════════════════════════════════════════

Website URL: ${results.url}
Audit Date: ${results.auditDate}
Expected Measurement ID: G-ES9DCFWZJL

───────────────────────────────────────────────────────────
DIAGNOSTIC RESULTS
───────────────────────────────────────────────────────────

✓ Script Presence: ${results.checks.scriptPresence.installed ? 'INSTALLED' : 'NOT INSTALLED'}
  └─ Found ${results.checks.scriptPresence.count} GA4 script(s)
  └─ URLs: ${results.checks.scriptPresence.urls.join(', ') || 'None'}

✓ Measurement ID Verified: ${results.checks.measurementId.found ? 'YES' : 'NO'}
  └─ Found IDs: ${results.checks.measurementId.ids.join(', ') || 'None'}
  └─ Expected: ${results.checks.measurementId.expected}
  └─ Match: ${results.checks.measurementId.ids.includes('G-ES9DCFWZJL') ? 'YES ✓' : 'NO ✗'}

✓ gtag() Status: ${results.checks.gtagFunction.defined ? 'DEFINED ✓' : 'NOT DEFINED ✗'}
  └─ dataLayer exists: ${results.checks.gtagFunction.dataLayerExists ? 'YES' : 'NO'}
  └─ dataLayer items: ${results.checks.gtagFunction.dataLayerLength}

✓ Test Event: ${results.checks.testEvent.sent ? 'SENT ✓' : 'FAILED ✗'}
  ${results.checks.testEvent.error ? `└─ Error: ${results.checks.testEvent.error}` : ''}

✓ GA Cookies: ${results.checks.cookies.gasCookiesFound ? 'FOUND ✓' : 'NOT FOUND ✗'}
  └─ Count: ${results.checks.cookies.count}

✓ CSP Meta Tag: ${results.checks.csp.metaTagPresent ? 'PRESENT ⚠️' : 'NOT PRESENT ✓'}
  ${results.checks.csp.metaContent ? `└─ Content: ${results.checks.csp.metaContent}` : ''}

✓ Duplicate Tags: ${results.checks.scriptPresence.count > 1 ? 'YES ⚠️ (' + results.checks.scriptPresence.count + ' found)' : 'NO ✓'}

───────────────────────────────────────────────────────────
DIAGNOSIS
───────────────────────────────────────────────────────────

Root Cause Identified: ${rootCause}

Final Diagnosis: ${diagnosis}

Recommended Fix: ${recommendedFix}

Severity Level: ${severity}

───────────────────────────────────────────────────────────
NEXT STEPS
───────────────────────────────────────────────────────────

1. Check Network Tab:
   • Filter: "google-analytics" or "collect"
   • Look for: https://www.google-analytics.com/g/collect
   • Status should be: 200 OK

2. Check GA4 DebugView:
   • Go to: Admin → DebugView in GA4
   • Wait: 5-10 seconds after page load
   • Look for: "diagnostic_test" event

3. Check Realtime Reports:
   • Go to: Reports → Realtime in GA4
   • Should show: Active users (you)
   • Page: Current page title

4. Wait 24-48 hours for full reports to populate

5. If still not working, test in:
   • Incognito/Private browsing mode
   • Different browser
   • With all extensions disabled

═══════════════════════════════════════════════════════════
Generated by: GA4 Diagnostic Script v1.0
NetGains Technologies Pvt. Ltd.
═══════════════════════════════════════════════════════════
`;

  console.log(report);

  // Also return the report for programmatic access
  window.GA4_AUDIT_REPORT = report;
  window.GA4_AUDIT_DATA = results;

  console.log('');
  console.log('%c💾 Report saved to: window.GA4_AUDIT_REPORT', 'color: green; font-weight: bold;');
  console.log('%c💾 Raw data saved to: window.GA4_AUDIT_DATA', 'color: green; font-weight: bold;');
  console.log('');
  console.log('%c✅ AUDIT COMPLETE', 'color: green; font-size: 18px; font-weight: bold;');
  console.log('');

})();
