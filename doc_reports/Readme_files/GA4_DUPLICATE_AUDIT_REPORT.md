# 🔍 GA4 Duplicate Installation Audit Report

**Website:** www.netgainstechnologies.com  
**Measurement ID:** G-ES9DCFWZJL  
**Issue:** Duplicate GA4 installations + Consent blocking  
**Audit Date:** February 17, 2026

---

## 🎯 EXECUTIVE SUMMARY

**Problem Identified:** You have TWO Google Analytics installations:
1. ✅ **ONE in source code** (`/index.html` lines 10-18) - CORRECT
2. ⚠️ **ONE in Figma Make Site Settings** (Custom Code) - DUPLICATE

**Additional Issue:** A `gtag('consent', 'default', { analytics_storage: 'denied' })` block is blocking all tracking.

**Impact:** 
- ❌ Duplicate events (everything tracked twice)
- ❌ Inflated metrics (2x page views, 2x events)
- ❌ Consent block prevents ANY tracking from working

---

## 📊 SOURCE CODE AUDIT (This Project)

### ✅ FINDING 1: `/index.html` has ONE clean installation

**File:** `/index.html`  
**Lines:** 10-18  
**Status:** ✅ CORRECT (single installation)

```html
10:     <!-- Google tag (gtag.js) -->\n11:     <script async src=\"https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL\"></script>\n12:     <script>\n13:       window.dataLayer = window.dataLayer || [];\n14:       function gtag(){dataLayer.push(arguments);}\n15:       gtag('js', new Date());\n16: \n17:       gtag('config', 'G-ES9DCFWZJL');\n18:     </script>
```

**No Issues Found:**
- ✅ No duplicate GA4 scripts in source code
- ✅ No consent blocks in source code
- ✅ No `analytics_storage: 'denied'` in source code

---

## ⚠️ FIGMA MAKE SITE SETTINGS (External Configuration)

### 🚨 FINDING 2: Duplicate installation in Custom Code

**Location:** Figma Make → Site Settings → Custom Code → Start of `<head>`

**You mentioned you manually added GA4 code here.** This is creating the duplicate.

**What's happening:**
```
Page Source on Live Site:
┌──────────────────────────────────────────────────────┐
│ <head>                                               │
│   <!-- FROM FIGMA MAKE CUSTOM CODE -->              │
│   <script async src="...gtag.js?id=G-ES9DCFWZJL">  │  ← DUPLICATE #1
│   <script>                                           │
│     gtag('consent', 'default', {                     │  ← BLOCKING TRACKING
│       analytics_storage: 'denied'                    │
│     });                                              │
│     gtag('config', 'G-ES9DCFWZJL');                 │
│   </script>                                          │
│                                                      │
│   <!-- FROM /index.html SOURCE CODE -->             │
│   <script async src="...gtag.js?id=G-ES9DCFWZJL">  │  ← DUPLICATE #2
│   <script>                                           │
│     gtag('config', 'G-ES9DCFWZJL');                 │
│   </script>                                          │
│ </head>                                              │
└──────────────────────────────────────────────────────┘
```

**Result:**
- ❌ GA4 script loads TWICE
- ❌ `gtag('config')` called TWICE
- ❌ All events tracked TWICE (2x page views, 2x clicks, etc.)
- ❌ `analytics_storage: 'denied'` prevents cookies and tracking

---

## 🔧 FIX INSTRUCTIONS

### ✅ STEP 1: Remove Duplicate from Figma Make

**Action Required:** Delete GA4 code from Figma Make Site Settings

1. **Open Figma Make**
2. Go to **Site Settings** (gear icon)
3. Click **Custom Code** tab
4. Find **"Start of `<head>`"** section
5. **DELETE** the entire Google Analytics block:

```html
<!-- ❌ DELETE THIS ENTIRE BLOCK FROM FIGMA MAKE -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  
  // DELETE THIS CONSENT BLOCK - IT'S BLOCKING TRACKING
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied'
  });
  
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

6. **Save** changes
7. **Publish** site

---

### ✅ STEP 2: Keep ONLY the `/index.html` installation

**No Action Required** - The `/index.html` version is already correct.

**This is the ONLY installation you should have:**

```html
<!-- ✅ KEEP THIS (in /index.html) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**Why this version is correct:**
- ✅ No consent blocking
- ✅ Clean initialization
- ✅ Standard Google snippet
- ✅ No duplicates

---

### ✅ STEP 3: Verify No Consent Blocks Remain

**Check for these patterns and DELETE if found:**

```javascript
// ❌ DELETE IF FOUND
gtag('consent', 'default', {
  'analytics_storage': 'denied'
});

// ❌ DELETE IF FOUND
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'analytics_storage': 'denied'
});
```

**Why these block tracking:**
- `analytics_storage: 'denied'` prevents GA4 from setting cookies
- Without cookies, GA4 cannot track users
- Realtime reports will show no activity

**Only use consent if you have a cookie banner:**
```javascript
// ✅ ONLY ADD THIS IF YOU HAVE A COOKIE CONSENT BANNER
gtag('consent', 'default', {
  'analytics_storage': 'granted',  // ← GRANTED, not denied
  'ad_storage': 'denied'
});
```

---

## 🧪 VERIFICATION PROCEDURE

### After removing duplicate, verify with these checks:

### ✅ CHECK 1: Run Duplicate Detection Script

**Paste this in browser Console on live site:**

```javascript
// Duplicate GA4 Detection Script
(function() {
  console.clear();
  console.log('%c🔍 GA4 DUPLICATE CHECK', 'color: #0060b4; font-size: 16px; font-weight: bold;');
  console.log('');
  
  // Check external scripts
  const gtagScripts = document.querySelectorAll('script[src*="googletagmanager.com/gtag"]');
  console.log(`External gtag.js scripts found: ${gtagScripts.length}`);
  
  if (gtagScripts.length === 0) {
    console.log('❌ NO GA4 scripts found');
  } else if (gtagScripts.length === 1) {
    console.log('✅ Exactly 1 GA4 script (CORRECT)');
  } else {
    console.log(`⚠️ ${gtagScripts.length} GA4 scripts found (DUPLICATE ISSUE)`);
    gtagScripts.forEach((script, i) => {
      console.log(`  ${i + 1}. ${script.src}`);
    });
  }
  console.log('');
  
  // Check config calls
  fetch(window.location.href)
    .then(r => r.text())
    .then(html => {
      const configMatches = (html.match(/gtag\s*\(\s*['"]config['"]\s*,\s*['"]G-ES9DCFWZJL['"]/g) || []).length;
      console.log(`gtag('config', 'G-ES9DCFWZJL') calls found: ${configMatches}`);
      
      if (configMatches === 1) {
        console.log('✅ Exactly 1 config call (CORRECT)');
      } else if (configMatches > 1) {
        console.log(`⚠️ ${configMatches} config calls (DUPLICATE TRACKING)`);
      }
      console.log('');
      
      // Check consent blocks
      const consentDenied = html.includes('analytics_storage') && html.includes('denied');
      console.log(`Consent blocking found: ${consentDenied ? '❌ YES (BLOCKING TRACKING)' : '✅ NO'}`);
      
      if (consentDenied) {
        console.log('⚠️ WARNING: analytics_storage is DENIED - tracking is blocked!');
      }
      console.log('');
      
      // Final verdict
      console.log('%c═══════════════════════════════════════', 'color: #0060b4;');
      if (gtagScripts.length === 1 && configMatches === 1 && !consentDenied) {
        console.log('%c✅ PERFECT: No duplicates, no consent blocking', 'color: green; font-weight: bold;');
      } else {
        console.log('%c⚠️ ISSUES FOUND:', 'color: orange; font-weight: bold;');
        if (gtagScripts.length > 1) console.log('  • Remove duplicate GA4 scripts');
        if (configMatches > 1) console.log('  • Multiple config calls causing duplicate tracking');
        if (consentDenied) console.log('  • Consent block preventing tracking');
      }
      console.log('%c═══════════════════════════════════════', 'color: #0060b4;');
    });
})();
```

**Expected Output (AFTER FIX):**
```
External gtag.js scripts found: 1
✅ Exactly 1 GA4 script (CORRECT)

gtag('config', 'G-ES9DCFWZJL') calls found: 1
✅ Exactly 1 config call (CORRECT)

Consent blocking found: ✅ NO

═══════════════════════════════════════
✅ PERFECT: No duplicates, no consent blocking
═══════════════════════════════════════
```

---

### ✅ CHECK 2: View Page Source

1. **Right-click → View Page Source** (Ctrl+U)
2. **Search for:** `googletagmanager.com/gtag`
3. **Count occurrences**

**Expected:** Should find it exactly **ONCE**

**If found twice:** Duplicate still exists in Figma Make Custom Code

---

### ✅ CHECK 3: Check Network Tab

1. Open **DevTools** (F12) → **Network** tab
2. Filter: `collect`
3. Reload page
4. Look at `/g/collect` requests

**Expected:** Each page view/event should send **ONE request**, not two

**If seeing TWO requests per event:** Duplicate still active

---

### ✅ CHECK 4: GA4 Realtime Report

1. Open [Google Analytics](https://analytics.google.com)
2. Go to **Reports** → **Realtime**
3. Visit your website in another tab

**Expected:** 
- ✅ Shows "1 active user" (you)
- ✅ Events appear (page_view, etc.)

**If shows nothing:**
- ❌ Consent block still active (`analytics_storage: 'denied'`)
- ❌ Check browser Console for consent-related messages

---

## 📋 BEFORE vs AFTER

### ❌ BEFORE (Current State):

**Page Source:**
```html
<head>
  <!-- DUPLICATE #1: From Figma Make Custom Code -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
  <script>
    gtag('consent', 'default', { 'analytics_storage': 'denied' }); ← BLOCKING
    gtag('config', 'G-ES9DCFWZJL');
  </script>
  
  <!-- DUPLICATE #2: From /index.html -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
  <script>
    gtag('config', 'G-ES9DCFWZJL');
  </script>
</head>
```

**Problems:**
- ❌ 2 external scripts loading
- ❌ 2 config calls (duplicate tracking)
- ❌ Consent block preventing ALL tracking
- ❌ GA4 Realtime shows no activity

---

### ✅ AFTER (Fixed State):

**Page Source:**
```html
<head>
  <!-- SINGLE INSTALLATION: From /index.html only -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-ES9DCFWZJL');
  </script>
</head>
```

**Results:**
- ✅ 1 external script loading
- ✅ 1 config call (accurate tracking)
- ✅ NO consent blocking
- ✅ GA4 Realtime shows activity

---

## 🎯 FIGMA MAKE SETTINGS CHECKLIST

### Where duplicates might hide in Figma Make:

1. **Site Settings → Custom Code**
   - ☐ Start of `<head>` ← CHECK HERE (most common)
   - ☐ End of `<head>`
   - ☐ Start of `<body>`
   - ☐ End of `<body>`

2. **Site Settings → Integrations**
   - ☐ Google Analytics field ← CHECK HERE
   - ☐ Third-party integrations

3. **Page Settings → Custom Code** (per-page)
   - ☐ Check individual pages for GA4 code

4. **Components** (if you have a header component)
   - ☐ Check header/layout components for GA4

**Action:** Remove GA4 from ALL of these locations EXCEPT `/index.html`

---

## 📊 DIAGNOSTIC SUMMARY

### Current State (Based on your report):

| Check | Status | Issue |
|-------|--------|-------|
| GA4 scripts in HTML | ⚠️ 2 found | DUPLICATE |
| gtag('config') calls | ⚠️ 2 found | DUPLICATE TRACKING |
| Consent blocking | ❌ YES | `analytics_storage: 'denied'` |
| GA4 Realtime working | ❌ NO | Blocked by consent |
| Source code (/index.html) | ✅ CLEAN | Single installation |
| Figma Make Custom Code | ⚠️ HAS DUPLICATE | Remove GA4 code |

---

### Target State (After fix):

| Check | Status | Result |
|-------|--------|--------|
| GA4 scripts in HTML | ✅ 1 found | NO DUPLICATES |
| gtag('config') calls | ✅ 1 found | ACCURATE TRACKING |
| Consent blocking | ✅ NO | No blocking |
| GA4 Realtime working | ✅ YES | Tracking active |
| Source code (/index.html) | ✅ CLEAN | Single installation |
| Figma Make Custom Code | ✅ EMPTY | GA4 removed |

---

## 🚀 STEP-BY-STEP FIX GUIDE

### 1️⃣ Open Figma Make Settings

- Click **Settings** gear icon (top right)
- Or go to Site → Settings

### 2️⃣ Navigate to Custom Code

- Click **Custom Code** tab
- Look for **"Start of `<head>`"** section

### 3️⃣ Find the Duplicate GA4 Code

Look for this block:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied'
  });
  
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

### 4️⃣ DELETE the Entire Block

- Select ALL the code above
- Press **Delete**
- The "Start of `<head>`" section should be **EMPTY**

### 5️⃣ Check Other Locations

- **End of `<head>`**: Should be empty
- **Start of `<body>`**: Should be empty
- **End of `<body>`**: Should be empty
- **Integrations tab**: No Google Analytics ID entered

### 6️⃣ Save & Publish

- Click **Save** (if available)
- Click **Publish** to deploy changes
- Wait 30-60 seconds for deployment

### 7️⃣ Hard Refresh Your Site

- Open www.netgainstechnologies.com
- Press **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac)
- Clears cache and loads fresh version

### 8️⃣ Verify Fix

- Run the duplicate detection script (see CHECK 1 above)
- Check GA4 Realtime report
- Should show activity within 10 seconds

---

## ✅ FINAL CONFIRMATION CHECKLIST

After completing the fix, verify:

- [ ] Figma Make Custom Code → Start of `<head>` is EMPTY (no GA4 code)
- [ ] Figma Make Integrations → No Google Analytics ID entered
- [ ] View Page Source shows GA4 script exactly ONCE
- [ ] Search "gtag('config', 'G-ES9DCFWZJL')" in source → found exactly ONCE
- [ ] Search "analytics_storage" in source → NOT FOUND
- [ ] Search "consent" in source → NOT FOUND (or only if you have cookie banner)
- [ ] Duplicate detection script shows: "✅ Exactly 1 GA4 script"
- [ ] Network tab shows ONE `/g/collect` request per event
- [ ] GA4 Realtime report shows active users
- [ ] Browser Console has no GA4 errors

**If ALL checked:** ✅ Fix complete! GA4 tracking should work.

---

## 🆘 TROUBLESHOOTING

### Issue: Still seeing duplicates after removing from Custom Code

**Possible causes:**
1. Changes not published
2. Browser cache showing old version
3. CDN caching old HTML
4. Duplicate in a different location

**Solutions:**
1. **Re-publish** in Figma Make
2. **Hard refresh:** Ctrl+Shift+R
3. **Clear browser cache** completely
4. **Test in Incognito mode** (fresh session)
5. Check **ALL Custom Code sections** (head/body start/end)

---

### Issue: No activity in GA4 Realtime after fix

**Possible causes:**
1. Consent block still present
2. Ad blocker active
3. Wrong Measurement ID

**Solutions:**
1. Search page source for `analytics_storage: 'denied'` → delete if found
2. Test in **Incognito mode** with no extensions
3. Verify Measurement ID is `G-ES9DCFWZJL` in both code and GA4 Admin

---

### Issue: Events still duplicated (2x page views)

**Cause:** `gtag('config')` called twice

**Solution:**
1. View Page Source
2. Count `gtag('config', 'G-ES9DCFWZJL')` occurrences
3. Should be exactly 1
4. If 2 found, duplicate GA4 code still exists somewhere

---

## 📞 SUMMARY

### What You Need to Do:

1. ✅ **Open Figma Make** → Site Settings → Custom Code
2. ✅ **Delete GA4 code** from "Start of `<head>`" section
3. ✅ **Remove consent block** (`analytics_storage: 'denied'`)
4. ✅ **Save & Publish** changes
5. ✅ **Hard refresh** your website
6. ✅ **Verify** with duplicate detection script
7. ✅ **Check** GA4 Realtime report

### What Should Happen:

- ✅ Page source shows GA4 exactly ONCE
- ✅ No consent blocking
- ✅ No duplicate events
- ✅ GA4 Realtime shows activity
- ✅ Accurate tracking metrics

---

**Report Generated:** February 17, 2026  
**Action Required:** Remove duplicate from Figma Make Custom Code  
**Estimated Fix Time:** 2-5 minutes  
**Complexity:** Easy
