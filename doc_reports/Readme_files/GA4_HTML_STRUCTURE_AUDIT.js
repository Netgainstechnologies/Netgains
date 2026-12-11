/**
 * ===================================================================
 * GA4 HTML Structure Audit Script
 * ===================================================================
 * 
 * Purpose: Verify GA4 script placement in the HTML structure
 * 
 * Instructions:
 * 1. Open www.netgainstechnologies.com in browser
 * 2. Press F12 → Console tab
 * 3. Copy/paste this ENTIRE script
 * 4. Press Enter
 * 5. Copy the generated report
 * 
 * ===================================================================
 */

(function() {
  console.clear();
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4; font-weight: bold;');
  console.log('%c🔍 GA4 HTML STRUCTURE AUDIT', 'color: #0060b4; font-size: 18px; font-weight: bold;');
  console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4; font-weight: bold;');
  console.log('');
  console.log('Website: ' + window.location.href);
  console.log('Audit Date: ' + new Date().toISOString());
  console.log('');

  const results = {
    url: window.location.href,
    auditDate: new Date().toISOString(),
    checks: {}
  };

  // ===================================================================
  // CRITICAL: Fetch Original HTML Source (Not Modified DOM)
  // ===================================================================
  console.log('%c⚠️  IMPORTANT: Fetching ORIGINAL HTML source...', 'color: orange; font-weight: bold;');
  console.log('(This may take a few seconds)');
  console.log('');

  fetch(window.location.href)
    .then(response => response.text())
    .then(html => {
      console.log('✅ Original HTML fetched successfully');
      console.log('');
      
      // Parse HTML as text (not DOM) to see original structure
      const htmlLower = html.toLowerCase();
      
      // ===================================================================
      // CHECK 1: Locate GA4 Script in Original HTML
      // ===================================================================
      console.log('%c📋 CHECK 1: GA4 Script Location', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const gtagScriptPattern = /googletagmanager\.com\/gtag\/js\?id=g-[a-z0-9]+/i;
      const gtagMatch = html.match(gtagScriptPattern);
      
      results.checks.scriptFound = !!gtagMatch;
      
      if (!gtagMatch) {
        console.log('❌ GA4 script NOT FOUND in HTML source');
        results.checks.location = 'NOT_FOUND';
        results.checks.inHead = false;
        results.checks.inBody = false;
        results.checks.dynamic = 'UNKNOWN';
      } else {
        console.log('✅ GA4 script FOUND: ' + gtagMatch[0]);
        
        // Find position of gtag script
        const gtagIndex = html.indexOf(gtagMatch[0]);
        
        // Find <head> and </head> positions
        const headStartIndex = htmlLower.indexOf('<head');
        const headEndIndex = htmlLower.indexOf('</head>');
        
        // Find <body> position
        const bodyStartIndex = htmlLower.indexOf('<body');
        
        // Determine location
        const inHead = gtagIndex > headStartIndex && gtagIndex < headEndIndex;
        const inBody = gtagIndex > bodyStartIndex;
        
        results.checks.inHead = inHead;
        results.checks.inBody = inBody && !inHead;
        results.checks.location = inHead ? 'HEAD' : (inBody ? 'BODY' : 'UNKNOWN');
        
        if (inHead) {
          console.log('✅ Location: INSIDE <head> (CORRECT ✓)');
        } else if (inBody) {
          console.log('⚠️ Location: INSIDE <body> (INCORRECT ✗)');
          console.log('   WARNING: Script should be in <head> for optimal tracking');
        } else {
          console.log('⚠️ Location: UNKNOWN (needs manual verification)');
        }
        
        // Calculate position within head
        if (inHead) {
          const headContent = html.substring(headStartIndex, headEndIndex);
          const scriptPosition = gtagIndex - headStartIndex;
          const headLength = headEndIndex - headStartIndex;
          const percentagePosition = Math.round((scriptPosition / headLength) * 100);
          
          console.log(`   Position in <head>: ${percentagePosition}% from start`);
          
          if (percentagePosition < 30) {
            console.log('   ✅ Positioned in EARLY <head> (OPTIMAL)');
          } else if (percentagePosition < 70) {
            console.log('   ⚠️ Positioned in MIDDLE <head> (ACCEPTABLE)');
          } else {
            console.log('   ⚠️ Positioned in LATE <head> (SUBOPTIMAL)');
          }
        }
      }
      console.log('');

      // ===================================================================
      // CHECK 2: dataLayer Initialization
      // ===================================================================
      console.log('%c📋 CHECK 2: dataLayer Initialization', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const dataLayerPattern = /window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\]/i;
      const dataLayerMatch = html.match(dataLayerPattern);
      
      results.checks.dataLayerFound = !!dataLayerMatch;
      
      if (!dataLayerMatch) {
        console.log('❌ dataLayer initialization NOT FOUND');
        results.checks.dataLayerPlacement = 'NOT_FOUND';
      } else {
        console.log('✅ dataLayer initialization FOUND');
        
        const dataLayerIndex = html.indexOf(dataLayerMatch[0]);
        
        if (gtagMatch) {
          const gtagIndex = html.indexOf(gtagMatch[0]);
          
          if (dataLayerIndex < gtagIndex) {
            console.log('✅ Placement: BEFORE gtag.js load (CORRECT ✓)');
            results.checks.dataLayerPlacement = 'BEFORE_GTAG';
          } else {
            console.log('⚠️ Placement: AFTER gtag.js load (INCORRECT ✗)');
            console.log('   WARNING: dataLayer should be initialized BEFORE gtag.js');
            results.checks.dataLayerPlacement = 'AFTER_GTAG';
          }
        }
        
        // Check if in same script block as gtag config
        const gtagConfigPattern = /gtag\s*\(\s*['"]config['"]/i;
        const gtagConfigMatch = html.match(gtagConfigPattern);
        
        if (gtagConfigMatch) {
          const configIndex = html.indexOf(gtagConfigMatch[0]);
          const sameScriptBlock = Math.abs(configIndex - dataLayerIndex) < 500; // Within 500 chars
          
          if (sameScriptBlock) {
            console.log('✅ dataLayer and gtag() config in SAME inline <script> (OPTIMAL)');
          } else {
            console.log('ℹ️ dataLayer and gtag() config in SEPARATE scripts');
          }
        }
      }
      console.log('');

      // ===================================================================
      // CHECK 3: gtag() Function Definition
      // ===================================================================
      console.log('%c📋 CHECK 3: gtag() Function Definition', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const gtagFunctionPattern = /function\s+gtag\s*\(\s*\)\s*\{.*?dataLayer\.push\s*\(\s*arguments\s*\)/is;
      const gtagFunctionMatch = html.match(gtagFunctionPattern);
      
      results.checks.gtagFunctionFound = !!gtagFunctionMatch;
      
      if (!gtagFunctionMatch) {
        console.log('❌ gtag() function definition NOT FOUND in HTML');
        console.log('   This function should be defined in inline <script>');
      } else {
        console.log('✅ gtag() function definition FOUND');
        
        const gtagFuncIndex = html.indexOf(gtagFunctionMatch[0]);
        
        // Check if defined before gtag.js external script
        if (gtagMatch) {
          const gtagScriptIndex = html.indexOf(gtagMatch[0]);
          
          if (gtagFuncIndex < gtagScriptIndex) {
            console.log('✅ Defined BEFORE gtag.js loads (CORRECT ✓)');
          } else {
            console.log('⚠️ Defined AFTER gtag.js (INCORRECT ✗)');
            console.log('   WARNING: Function should be defined before external script');
          }
        }
      }
      console.log('');

      // ===================================================================
      // CHECK 4: gtag('config') Call
      // ===================================================================
      console.log('%c📋 CHECK 4: gtag("config") Call', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const configPattern = /gtag\s*\(\s*['"]config['"]\s*,\s*['"]G-ES9DCFWZJL['"]\s*\)/i;
      const configMatch = html.match(configPattern);
      
      results.checks.gtagConfigFound = !!configMatch;
      
      if (!configMatch) {
        console.log('❌ gtag("config", "G-ES9DCFWZJL") NOT FOUND');
        console.log('   The measurement ID initialization is missing');
      } else {
        console.log('✅ gtag("config", "G-ES9DCFWZJL") FOUND');
        console.log('   Measurement ID: G-ES9DCFWZJL ✓');
      }
      console.log('');

      // ===================================================================
      // CHECK 5: Script Loading Order (Runtime Files)
      // ===================================================================
      console.log('%c📋 CHECK 5: Script Loading Order', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      // Find all script tags
      const scriptTagPattern = /<script[^>]*>/gi;
      const allScriptTags = [...html.matchAll(scriptTagPattern)];
      
      let gtagScriptPosition = -1;
      let mainAppScriptPosition = -1;
      
      allScriptTags.forEach((match, index) => {
        const scriptTag = match[0];
        
        if (scriptTag.includes('googletagmanager.com/gtag')) {
          gtagScriptPosition = index;
        }
        if (scriptTag.includes('main.tsx') || scriptTag.includes('main.js') || scriptTag.includes('runtime')) {
          mainAppScriptPosition = index;
        }
      });
      
      console.log(`Total <script> tags found: ${allScriptTags.length}`);
      
      if (gtagScriptPosition >= 0) {
        console.log(`GA4 script position: #${gtagScriptPosition + 1}`);
      }
      
      if (mainAppScriptPosition >= 0) {
        console.log(`Main app script position: #${mainAppScriptPosition + 1}`);
      }
      
      if (gtagScriptPosition >= 0 && mainAppScriptPosition >= 0) {
        if (gtagScriptPosition < mainAppScriptPosition) {
          console.log('✅ GA4 loads BEFORE main app script (CORRECT ✓)');
          results.checks.loadOrder = 'CORRECT';
        } else {
          console.log('⚠️ GA4 loads AFTER main app script (RISKY ⚠️)');
          console.log('   This may cause race conditions');
          results.checks.loadOrder = 'RISKY';
        }
      }
      console.log('');

      // ===================================================================
      // CHECK 6: Dynamic Injection Detection
      // ===================================================================
      console.log('%c📋 CHECK 6: Dynamic Injection Detection', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      // Check if gtag script is in original HTML or added by JS
      const gtagInOriginalHTML = gtagMatch !== null;
      const gtagInCurrentDOM = document.querySelectorAll('script[src*="googletagmanager.com/gtag"]').length > 0;
      
      results.checks.gtagInOriginalHTML = gtagInOriginalHTML;
      results.checks.gtagInCurrentDOM = gtagInCurrentDOM;
      
      if (gtagInOriginalHTML) {
        console.log('✅ GA4 script in ORIGINAL HTML (CORRECT ✓)');
        console.log('   Script is server-rendered, not dynamically injected');
        results.checks.injectionMethod = 'STATIC';
      } else if (gtagInCurrentDOM) {
        console.log('⚠️ GA4 script NOT in original HTML but EXISTS in DOM');
        console.log('   Script was DYNAMICALLY INJECTED by JavaScript (RISKY ⚠️)');
        console.log('   This can cause tracking delays and race conditions');
        results.checks.injectionMethod = 'DYNAMIC';
      } else {
        console.log('❌ GA4 script NOT FOUND anywhere');
        results.checks.injectionMethod = 'NOT_FOUND';
      }
      console.log('');

      // ===================================================================
      // CHECK 7: Figma Make / Component-Level Injection
      // ===================================================================
      console.log('%c📋 CHECK 7: Figma Make Component Injection', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      // Check if GA4 is in a React component file instead of index.html
      const reactComponentPattern = /<GoogleAnalytics|useEffect.*gtag/i;
      const componentMatch = html.match(reactComponentPattern);
      
      if (componentMatch) {
        console.log('⚠️ WARNING: Detected possible component-level GA4 injection');
        console.log('   GA4 should be in index.html, not in React components');
        results.checks.componentInjection = true;
      } else {
        console.log('✅ No component-level injection detected');
        results.checks.componentInjection = false;
      }
      console.log('');

      // ===================================================================
      // CHECK 8: Multiple GA4 Instances
      // ===================================================================
      console.log('%c📋 CHECK 8: Duplicate GA4 Scripts', 'color: #0060b4; font-weight: bold;');
      console.log('─────────────────────────────────────────────────────────────');
      
      const allGtagMatches = [...html.matchAll(/googletagmanager\.com\/gtag\/js/gi)];
      const gtagScriptCount = allGtagMatches.length;
      
      results.checks.duplicateScripts = gtagScriptCount > 1;
      results.checks.scriptCount = gtagScriptCount;
      
      if (gtagScriptCount === 0) {
        console.log('❌ No GA4 scripts found');
      } else if (gtagScriptCount === 1) {
        console.log('✅ Exactly 1 GA4 script found (CORRECT ✓)');
      } else {
        console.log(`⚠️ ${gtagScriptCount} GA4 scripts found (DUPLICATE WARNING ⚠️)`);
        console.log('   Multiple GA4 scripts cause duplicate tracking');
      }
      console.log('');

      // ===================================================================
      // GENERATE DIAGNOSIS
      // ===================================================================
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('%c📊 DIAGNOSIS', 'color: #0060b4; font-size: 16px; font-weight: bold;');
      console.log('%c═══════════════════════════════════════════════════════════', 'color: #0060b4;');
      console.log('');

      let rootCause = '';
      let recommendedFix = '';
      let severity = 'MINOR';
      let diagnosis = '';

      // Determine issues
      if (!results.checks.scriptFound) {
        diagnosis = 'CRITICAL: GA4 script not found in HTML';
        rootCause = 'The gtag.js script is completely missing from the HTML source';
        recommendedFix = 'Add GA4 script to /index.html in the <head> section';
        severity = 'CRITICAL';
      } else if (results.checks.injectionMethod === 'DYNAMIC') {
        diagnosis = 'WARNING: GA4 script dynamically injected';
        rootCause = 'GA4 script is added by JavaScript after page load, not in original HTML';
        recommendedFix = 'Move GA4 script to /index.html <head> for static server-side rendering';
        severity = 'MEDIUM';
      } else if (!results.checks.inHead) {
        diagnosis = 'WARNING: GA4 script not in <head>';
        rootCause = 'GA4 script is in <body> instead of <head>, causing delayed initialization';
        recommendedFix = 'Move <script async src="...gtag.js"> to inside <head> section';
        severity = 'MEDIUM';
      } else if (results.checks.dataLayerPlacement === 'AFTER_GTAG') {
        diagnosis = 'WARNING: dataLayer initialized after gtag.js';
        rootCause = 'dataLayer initialization comes after gtag.js load, risking race conditions';
        recommendedFix = 'Move dataLayer initialization before gtag.js script tag';
        severity = 'MEDIUM';
      } else if (results.checks.duplicateScripts) {
        diagnosis = 'WARNING: Multiple GA4 scripts detected';
        rootCause = `Found ${results.checks.scriptCount} instances of gtag.js, causing duplicate tracking`;
        recommendedFix = 'Remove duplicate GA4 script tags, keep only one in <head>';
        severity = 'MEDIUM';
      } else {
        diagnosis = 'GA4 script placement is CORRECT';
        rootCause = 'Script is properly placed in <head> with correct initialization order';
        recommendedFix = 'No action needed - structure is correct';
        severity = 'MINOR';
      }

      console.log('Root Cause: ' + rootCause);
      console.log('Diagnosis: ' + diagnosis);
      console.log('Severity: ' + severity);
      console.log('Recommended Fix: ' + recommendedFix);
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
GA4 SCRIPT PLACEMENT AUDIT REPORT
═══════════════════════════════════════════════════════════

Website: ${results.url}
Audit Date: ${results.auditDate}
Measurement ID: G-ES9DCFWZJL

───────────────────────────────────────────────────────────
STRUCTURAL ANALYSIS
───────────────────────────────────────────────────────────

GA4 Script Found: ${results.checks.scriptFound ? 'YES ✓' : 'NO ✗'}

Location:
  ☐ Inside <head>: ${results.checks.inHead ? 'YES ✓' : 'NO ✗'}
  ☐ Inside <body>: ${results.checks.inBody ? 'YES (INCORRECT) ✗' : 'NO ✓'}
  ☐ Injected dynamically: ${results.checks.injectionMethod === 'DYNAMIC' ? 'YES (RISKY) ⚠️' : 'NO ✓'}

dataLayer Initialization Placement:
  ${results.checks.dataLayerFound ? '✓ Found' : '✗ Not Found'}
  ${results.checks.dataLayerPlacement === 'BEFORE_GTAG' ? '✓ Correctly placed BEFORE gtag.js' : 
    results.checks.dataLayerPlacement === 'AFTER_GTAG' ? '✗ INCORRECTLY placed AFTER gtag.js' : 
    'ℹ️ Could not determine'}

Script Execution Order Status:
  Total scripts: ${allScriptTags.length}
  GA4 position: ${gtagScriptPosition >= 0 ? `#${gtagScriptPosition + 1}` : 'Not found'}
  Load order: ${results.checks.loadOrder || 'N/A'}

Runtime Conflict Detected: ${results.checks.loadOrder === 'RISKY' ? 'YES ⚠️' : 'NO ✓'}

Duplicate Scripts: ${results.checks.duplicateScripts ? `YES - ${results.checks.scriptCount} found ⚠️` : 'NO ✓'}

Component Injection: ${results.checks.componentInjection ? 'DETECTED ⚠️' : 'NOT DETECTED ✓'}

───────────────────────────────────────────────────────────
DIAGNOSIS
───────────────────────────────────────────────────────────

Root Cause: ${rootCause}

Final Diagnosis: ${diagnosis}

Recommended Fix: ${recommendedFix}

Severity: ${severity}

${severity === 'CRITICAL' || severity === 'MEDIUM' ? `
⚠️ IMPACT ON REAL-TIME TRACKING:
${!results.checks.scriptFound ? '→ NO tracking possible - script missing' :
  results.checks.injectionMethod === 'DYNAMIC' ? '→ Delayed tracking - script loads late' :
  !results.checks.inHead ? '→ Suboptimal tracking - script in wrong location' :
  results.checks.duplicateScripts ? '→ Duplicate events - multiple scripts firing' :
  '→ Tracking should work but may have timing issues'}
` : '✅ No impact - structure is correct'}

───────────────────────────────────────────────────────────
RECOMMENDED STRUCTURE (CORRECT IMPLEMENTATION)
───────────────────────────────────────────────────────────

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>NetGains Technologies</title>
    
    <!-- ✅ GA4 Script - EARLY in <head> -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ES9DCFWZJL');
    </script>
    
    <!-- Other <head> content -->
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

───────────────────────────────────────────────────────────
NEXT STEPS
───────────────────────────────────────────────────────────

${severity === 'CRITICAL' ? `
1. URGENT: Add GA4 script to /index.html in <head>
2. Deploy immediately
3. Test in GA4 Realtime report
` : severity === 'MEDIUM' ? `
1. Fix identified issue: ${recommendedFix}
2. Redeploy website
3. Verify with this script again
4. Check GA4 Realtime report
` : `
1. Structure is correct - no changes needed
2. If tracking still not working, issue is elsewhere
3. Run /GA4_DIAGNOSTIC_SCRIPT.js for full diagnostic
`}

═══════════════════════════════════════════════════════════
Generated by: GA4 HTML Structure Audit Script v1.0
NetGains Technologies Pvt. Ltd.
═══════════════════════════════════════════════════════════
`;

      console.log(report);

      // Save to window for easy copy
      window.GA4_HTML_AUDIT_REPORT = report;
      window.GA4_HTML_AUDIT_DATA = results;

      console.log('');
      console.log('%c💾 Report saved to: window.GA4_HTML_AUDIT_REPORT', 'color: green; font-weight: bold;');
      console.log('%c💾 Raw data saved to: window.GA4_HTML_AUDIT_DATA', 'color: green; font-weight: bold;');
      console.log('');
      console.log('%c✅ AUDIT COMPLETE', 'color: green; font-size: 18px; font-weight: bold;');
      console.log('');

    })
    .catch(error => {
      console.error('❌ ERROR: Failed to fetch HTML source');
      console.error(error);
      console.log('');
      console.log('Alternative: View Page Source manually (Ctrl+U or Cmd+Option+U)');
    });

})();
