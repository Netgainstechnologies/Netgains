/**
 * ═══════════════════════════════════════════════════════════
 * GA4 DUPLICATE & CONSENT BLOCK CHECKER
 * ═══════════════════════════════════════════════════════════
 * 
 * Purpose: Detect duplicate GA4 installations and consent blocking
 * 
 * Instructions:
 * 1. Open www.netgainstechnologies.com
 * 2. Press F12 → Console
 * 3. Paste this ENTIRE script
 * 4. Press Enter
 * 5. Follow the fix instructions
 * 
 * ═══════════════════════════════════════════════════════════
 */

(function() {
  console.clear();
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4; font-weight: bold;');
  console.log('%c🔍 GA4 DUPLICATE & CONSENT AUDIT', 'color: #0060b4; font-size: 18px; font-weight: bold;');
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4; font-weight: bold;');
  console.log('');
  console.log('Website: ' + window.location.href);
  console.log('Audit Date: ' + new Date().toISOString());
  console.log('');

  const results = {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    issues: [],
    fixes: []
  };

  // ═══════════════════════════════════════════════════════════
  // CHECK 1: Count External gtag.js Scripts
  // ═══════════════════════════════════════════════════════════
  console.log('%c📋 CHECK 1: External GA4 Scripts', 'color: #0060b4; font-weight: bold;');
  console.log('─────────────────────────────────────────────────────────────');
  
  const gtagScripts = document.querySelectorAll('script[src*="googletagmanager.com/gtag"]');
  const scriptCount = gtagScripts.length;
  
  results.externalScripts = scriptCount;
  
  console.log(`Found: ${scriptCount} external gtag.js script(s)`);
  
  if (scriptCount === 0) {
    console.log('❌ NO GA4 scripts found - not installed');
    results.issues.push('GA4 not installed');
  } else if (scriptCount === 1) {
    console.log('✅ Exactly 1 external script (CORRECT)');
    gtagScripts.forEach(script => {
      console.log('   URL: ' + script.src);
    });
  } else {
    console.log(`⚠️ ${scriptCount} external scripts found (DUPLICATE ISSUE)`);
    gtagScripts.forEach((script, i) => {
      console.log(`   ${i + 1}. ${script.src}`);
    });
    results.issues.push(`Duplicate external scripts (${scriptCount} found)`);
    results.fixes.push('Remove GA4 from Figma Make Custom Code → Start of <head>');
  }
  console.log('');

  // ═══════════════════════════════════════════════════════════
  // CHECK 2: Count gtag('config') Calls in HTML Source
  // ═══════════════════════════════════════════════════════════
  console.log('%c📋 CHECK 2: gtag("config") Calls', 'color: #0060b4; font-weight: bold;');
  console.log('─────────────────────────────────────────────────────────────');
  console.log('Fetching original HTML source...');
  
  fetch(window.location.href)
    .then(response => response.text())
    .then(html => {
      
      // Count config calls
      const configPattern = /gtag\s*\(\s*['"]config['"]\s*,\s*['"]G-ES9DCFWZJL['"]/gi;
      const configMatches = html.match(configPattern) || [];
      const configCount = configMatches.length;
      
      results.configCalls = configCount;
      
      console.log(`Found: ${configCount} gtag('config', 'G-ES9DCFWZJL') call(s)`);
      
      if (configCount === 0) {
        console.log('❌ NO config calls found');
      } else if (configCount === 1) {
        console.log('✅ Exactly 1 config call (CORRECT)');
      } else {
        console.log(`⚠️ ${configCount} config calls found (DUPLICATE TRACKING)`);
        console.log('   This means ALL events are tracked ' + configCount + ' times!');
        results.issues.push(`Duplicate config calls (${configCount} found)`);
        results.fixes.push('Each event/page view is being sent ' + configCount + ' times to GA4');
      }
      console.log('');

      // ═══════════════════════════════════════════════════════════
      // CHECK 3: Detect Consent Blocking
      // ═══════════════════════════════════════════════════════════
      console.log('%c📋 CHECK 3: Consent Blocking Detection', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      // Check for consent blocks
      const hasConsentCode = html.includes('gtag') && html.includes('consent');
      const analyticsStorageDenied = html.includes('analytics_storage') && html.includes('denied');
      const adStorageDenied = html.includes('ad_storage') && html.includes('denied');
      
      results.hasConsentCode = hasConsentCode;
      results.analyticsBlocked = analyticsStorageDenied;
      results.adBlocked = adStorageDenied;
      
      if (!hasConsentCode) {
        console.log('✅ No consent blocks found (GOOD)');
      } else {
        console.log('⚠️ Consent code detected');
        
        if (analyticsStorageDenied) {
          console.log('❌ CRITICAL: analytics_storage is DENIED');
          console.log('   This BLOCKS all GA4 tracking!');
          console.log('   No cookies can be set, no data collected');
          results.issues.push('analytics_storage: denied (blocking ALL tracking)');
          results.fixes.push('Remove gtag("consent", "default", { analytics_storage: "denied" })');
        } else {
          console.log('✅ analytics_storage is NOT denied');
        }
        
        if (adStorageDenied) {
          console.log('ℹ️ ad_storage is denied (affects remarketing, not basic tracking)');
        }
      }
      console.log('');

      // ═══════════════════════════════════════════════════════════
      // CHECK 4: Extract Consent Block Code
      // ═══════════════════════════════════════════════════════════
      if (hasConsentCode && analyticsStorageDenied) {
        console.log('%c📋 CHECK 4: Consent Block Code', 'color: #0060b4; font-weight: bold;');
        console.log('─────────────────────────────────────────────────────────────');
        
        // Try to extract the consent block
        const consentPattern = /gtag\s*\(\s*['"]consent['"]\s*,\s*['"]default['"]\s*,\s*\{[^}]+\}\s*\)/gi;
        const consentMatches = html.match(consentPattern);
        
        if (consentMatches) {
          console.log('Found consent block(s):');
          consentMatches.forEach((match, i) => {
            console.log(`\n${i + 1}. ${match}`);
          });
          console.log('\n❌ DELETE THIS ENTIRE CODE BLOCK');
        }
        console.log('');
      }

      // ═══════════════════════════════════════════════════════════
      // CHECK 5: Test gtag() Availability
      // ═══════════════════════════════════════════════════════════
      console.log('%c📋 CHECK 5: gtag() Function Status', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      if (typeof window.gtag !== 'function') {
        console.log('❌ gtag() is NOT defined');
        console.log('   GA4 script did not load or execute');
        results.issues.push('gtag() not defined');
      } else {
        console.log('✅ gtag() is defined and available');
        
        // Check dataLayer
        if (Array.isArray(window.dataLayer)) {
          console.log('✅ dataLayer exists (' + window.dataLayer.length + ' items)');
        } else {
          console.log('❌ dataLayer is not defined');
        }
      }
      console.log('');

      // ═══════════════════════════════════════════════════════════
      // CHECK 6: GA Cookies
      // ═══════════════════════════════════════════════════════════
      console.log('%c📋 CHECK 6: Google Analytics Cookies', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const allCookies = document.cookie;
      const gaCookies = allCookies.split(';').filter(c => c.trim().startsWith('_ga'));
      
      results.gaCookies = gaCookies.length;
      
      if (gaCookies.length === 0) {
        console.log('❌ NO Google Analytics cookies found');
        console.log('   Possible causes:');
        console.log('   1. analytics_storage: denied (consent blocking)');
        console.log('   2. Ad blocker active');
        console.log('   3. Browser privacy settings');
        results.issues.push('No GA cookies (tracking not working)');
      } else {
        console.log('✅ Google Analytics cookies found (' + gaCookies.length + '):');
        gaCookies.forEach(c => console.log('   ' + c.trim()));
      }
      console.log('');

      // ═══════════════════════════════════════════════════════════
      // FINAL DIAGNOSIS
      // ═══════════════════════════════════════════════════════════
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('%c📊 DIAGNOSIS & FIX INSTRUCTIONS', 'color: #0060b4; font-size: 16px; font-weight: bold;');
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('');

      // Determine severity
      let severity = 'MINOR';
      let diagnosis = '';
      
      if (results.issues.length === 0) {
        severity = 'NONE';
        diagnosis = '✅ NO ISSUES FOUND - GA4 is configured correctly!';
      } else if (analyticsStorageDenied) {
        severity = 'CRITICAL';
        diagnosis = '🚨 CRITICAL: Consent block is preventing ALL tracking';
      } else if (scriptCount > 1 || configCount > 1) {
        severity = 'HIGH';
        diagnosis = '⚠️ DUPLICATE installations causing 2x tracking';
      } else {
        severity = 'MEDIUM';
        diagnosis = '⚠️ Issues found but tracking may work';
      }

      console.log('Severity: ' + severity);
      console.log('Diagnosis: ' + diagnosis);
      console.log('');

      if (results.issues.length > 0) {
        console.log('%c🐛 ISSUES FOUND:', 'color: red; font-weight: bold;');
        results.issues.forEach((issue, i) => {
          console.log(`  ${i + 1}. ${issue}`);
        });
        console.log('');
      }

      if (results.fixes.length > 0 || analyticsStorageDenied || scriptCount > 1) {
        console.log('%c🔧 FIX INSTRUCTIONS:', 'color: orange; font-weight: bold;');
        console.log('');
        
        let stepNum = 1;
        
        // Fix duplicates
        if (scriptCount > 1 || configCount > 1) {
          console.log(`${stepNum}. REMOVE DUPLICATE FROM FIGMA MAKE:`);
          console.log('   a. Open Figma Make → Site Settings');
          console.log('   b. Go to Custom Code tab');
          console.log('   c. Find "Start of <head>" section');
          console.log('   d. DELETE the entire GA4 code block');
          console.log('   e. Save and Publish');
          stepNum++;
          console.log('');
        }
        
        // Fix consent
        if (analyticsStorageDenied) {
          console.log(`${stepNum}. REMOVE CONSENT BLOCKING:`);
          console.log('   DELETE this code:');
          console.log('   ┌──────────────────────────────────────────┐');
          console.log('   │ gtag("consent", "default", {            │');
          console.log('   │   "analytics_storage": "denied"         │');
          console.log('   │ });                                     │');
          console.log('   └──────────────────────────────────────────┘');
          stepNum++;
          console.log('');
        }
        
        console.log(`${stepNum}. VERIFY FIX:`);
        console.log('   a. Hard refresh: Ctrl+Shift+R');
        console.log('   b. Run this script again');
        console.log('   c. Check GA4 Realtime report');
        console.log('');
      }

      // ═══════════════════════════════════════════════════════════
      // EXPECTED CONFIGURATION
      // ═══════════════════════════════════════════════════════════
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('%c✅ CORRECT CONFIGURATION (TARGET STATE)', 'color: green; font-weight: bold;');
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('');
      console.log('After fixing, you should have:');
      console.log('');
      console.log('✅ External GA4 scripts: 1 (not ' + scriptCount + ')');
      console.log('✅ gtag("config") calls: 1 (not ' + configCount + ')');
      console.log('✅ analytics_storage: NOT denied');
      console.log('✅ GA cookies: Present');
      console.log('✅ GA4 Realtime: Shows activity');
      console.log('');
      console.log('ONLY keep GA4 in /index.html:');
      console.log('┌──────────────────────────────────────────────────────────┐');
      console.log('│ <script async src="...gtag.js?id=G-ES9DCFWZJL">        │');
      console.log('│ <script>                                                 │');
      console.log('│   window.dataLayer = window.dataLayer || [];            │');
      console.log('│   function gtag(){dataLayer.push(arguments);}           │');
      console.log('│   gtag("js", new Date());                               │');
      console.log('│   gtag("config", "G-ES9DCFWZJL");                       │');
      console.log('│ </script>                                                │');
      console.log('└──────────────────────────────────────────────────────────┘');
      console.log('');

      // ═══════════════════════════════════════════════════════════
      // SUMMARY TABLE
      // ═══════════════════════════════════════════════════════════
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('%c📋 SUMMARY TABLE', 'color: #0060b4; font-weight: bold;');
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('');
      
      const summary = {
        'External Scripts': scriptCount === 1 ? '✅ 1' : `❌ ${scriptCount}`,
        'Config Calls': configCount === 1 ? '✅ 1' : `❌ ${configCount}`,
        'Consent Blocking': analyticsStorageDenied ? '❌ YES' : '✅ NO',
        'gtag() Available': typeof window.gtag === 'function' ? '✅ YES' : '❌ NO',
        'GA Cookies': gaCookies.length > 0 ? '✅ YES' : '❌ NO',
        'Status': results.issues.length === 0 ? '✅ WORKING' : '❌ BROKEN'
      };
      
      console.table(summary);
      console.log('');

      // Save to window
      window.GA4_DUPLICATE_AUDIT = results;
      window.GA4_DUPLICATE_SUMMARY = summary;

      console.log('%c💾 Results saved to: window.GA4_DUPLICATE_AUDIT', 'color: green;');
      console.log('%c💾 Summary saved to: window.GA4_DUPLICATE_SUMMARY', 'color: green;');
      console.log('');
      console.log('%c✅ AUDIT COMPLETE', 'color: green; font-size: 16px; font-weight: bold;');
      console.log('');

      // Final recommendation
      if (severity === 'CRITICAL' || severity === 'HIGH') {
        console.log('%c⚠️ ACTION REQUIRED: Fix the issues above before deploying', 'background: red; color: white; padding: 5px; font-weight: bold;');
      } else if (severity === 'NONE') {
        console.log('%c✅ NO ACTION NEEDED: GA4 is configured correctly!', 'background: green; color: white; padding: 5px; font-weight: bold;');
      }
      
    })
    .catch(error => {
      console.error('❌ ERROR: Could not fetch page source');
      console.error(error);
    });

})();
