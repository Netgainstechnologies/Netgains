# 🔍 GA4 Complete Diagnostic Audit Guide

## For Website: www.netgainstechnologies.com

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Run the Automated Diagnostic Script

1. **Open the live website**: [www.netgainstechnologies.com](https://www.netgainstechnologies.com)
2. **Open Browser DevTools**: Press `F12` or Right-click → Inspect
3. **Go to Console Tab**
4. **Copy and paste** the entire content of `/GA4_DIAGNOSTIC_SCRIPT.js`
5. **Press Enter** to run
6. **Copy the generated report** (it will be displayed in the console)

### Step 2: Share the Report

Copy the formatted report and send it to your development team or use it to identify issues.

---

## 📋 Manual Audit Checklist (If Script Doesn't Work)

If you cannot run the JavaScript diagnostic, perform these manual checks:

### ✅ CHECK 1: View Page Source

1. Go to www.netgainstechnologies.com
2. Right-click → **View Page Source** (or press `Ctrl+U` / `Cmd+Option+U`)
3. Search for: `googletagmanager.com/gtag/js`
4. Search for: `G-ES9DCFWZJL`

**Expected Result:**
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**✓ PASS:** Both scripts are present in `<head>` section  
**✗ FAIL:** Scripts are missing or in wrong location

---

### ✅ CHECK 2: Network Requests

1. Open DevTools (F12) → **Network Tab**
2. Check **Disable cache**
3. Reload the page (`Ctrl+R` / `Cmd+R`)
4. Filter by: `google`

**Look for these requests:**

| Request URL | Status | Type | Expected |
|------------|--------|------|----------|
| `https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL` | 200 | script | ✅ Should load |
| `https://www.google-analytics.com/g/collect?...` | 200 | xhr/fetch | ✅ Should fire |

**✓ PASS:** Both requests show Status 200 (green)  
**✗ FAIL:** Status is 0, blocked, or 4xx/5xx (red)

**Common Issues:**
- **Status 0 or "blocked"**: Ad blocker is active
- **Status 403**: CSP (Content Security Policy) blocking
- **Status 404**: Wrong script URL
- **No requests at all**: Script not executing

---

### ✅ CHECK 3: Console Errors

1. Open DevTools (F12) → **Console Tab**
2. Reload the page
3. Look for **RED error messages**

**Common Errors:**

| Error Message | Cause | Fix |
|--------------|-------|-----|
| `Refused to load script from 'googletagmanager.com'` | CSP blocking | Update CSP headers |
| `gtag is not defined` | Script didn't load | Check network blocking |
| `ERR_BLOCKED_BY_CLIENT` | Ad blocker | Test in Incognito mode |
| Any JavaScript error BEFORE GA4 script | Breaks page execution | Fix other JS errors first |

**✓ PASS:** No errors related to Google Analytics  
**✗ FAIL:** Red error messages mentioning `gtag`, `google-analytics`, or `googletagmanager`

---

### ✅ CHECK 4: Test gtag() Function

1. Open DevTools (F12) → **Console Tab**
2. Type: `typeof gtag`
3. Press Enter

**Expected Result:** `"function"`

If you get `"undefined"`, the script didn't load properly.

**Next, test event firing:**
```javascript
gtag('event', 'test_event', { test_parameter: 'manual_test' });
```

If no error appears, the event was sent.

---

### ✅ CHECK 5: Check Google Analytics Cookies

1. Open DevTools (F12) → **Application Tab** (Chrome) or **Storage Tab** (Firefox)
2. Go to **Cookies** → `www.netgainstechnologies.com`
3. Look for cookies starting with `_ga`

**Expected Cookies:**
- `_ga` (main GA cookie)
- `_ga_ES9DCFWZJL` (specific to this measurement ID)

**✓ PASS:** Both cookies are present  
**✗ FAIL:** No `_ga` cookies

**Possible Causes:**
- Ad blocker blocking cookies
- Browser privacy settings (e.g., "Block all cookies")
- Cookie consent banner preventing GA from running
- GA4 script not executing

---

### ✅ CHECK 6: Google Analytics Realtime Report

1. Go to [Google Analytics](https://analytics.google.com)
2. Select your property with ID `G-ES9DCFWZJL`
3. Go to **Reports** → **Realtime**
4. Open www.netgainstechnologies.com in another tab

**Expected Result:** You should see "1 active user" in Realtime report within 5-10 seconds

**✓ PASS:** You appear in Realtime report  
**✗ FAIL:** No activity shows up

---

### ✅ CHECK 7: DebugView (Advanced)

1. Go to Google Analytics → **Admin** → **DebugView**
2. Open www.netgainstechnologies.com
3. Events should appear in DebugView in real-time

**Expected Events:**
- `page_view` (on initial load)
- `session_start`
- `first_visit` (if first time)

**Note:** DebugView only works if:
- You've enabled debug mode: `gtag('config', 'G-ES9DCFWZJL', { debug_mode: true });`
- OR you're using Google Analytics Debugger extension

---

### ✅ CHECK 8: Content Security Policy (CSP)

1. Open DevTools (F12) → **Network Tab**
2. Reload page
3. Click on the **main document** (usually first request)
4. Go to **Headers** tab → **Response Headers**
5. Look for: `content-security-policy`

**If CSP exists, verify it allows:**
```
script-src: https://www.googletagmanager.com
connect-src: https://www.google-analytics.com
img-src: https://www.google-analytics.com
```

**✓ PASS:** No CSP or CSP allows Google domains  
**✗ FAIL:** CSP blocks `googletagmanager.com` or `google-analytics.com`

**Fix:** Update CSP headers on the server to whitelist Google Analytics domains

---

### ✅ CHECK 9: Ad Blocker Test

1. **Disable all browser extensions** (especially uBlock Origin, AdBlock, Privacy Badger)
2. OR **Test in Incognito/Private mode** (extensions usually disabled by default)
3. Reload www.netgainstechnologies.com
4. Check if GA4 works now

**✓ PASS:** GA4 works with extensions disabled → Ad blocker was the issue  
**✗ FAIL:** Still doesn't work → Different issue

---

### ✅ CHECK 10: SPA Page Tracking (React Router)

Since this is a **Single Page Application (SPA)**, page views must be tracked manually on route changes.

**Check if `usePageTracking` hook is working:**

1. Open DevTools (F12) → **Network Tab**
2. Navigate to different pages on the site (e.g., Home → Services → Contact)
3. Filter by: `collect`
4. You should see a new `/g/collect` request **after each navigation**

**✓ PASS:** New `/g/collect` request fires on every page navigation  
**✗ FAIL:** Only one request on initial load, none on navigation

**Fix:** Verify `/src/app/hooks/usePageTracking.tsx` is being called in `App.tsx`

---

## 🎯 Common Issues & Solutions

### Issue 1: Script Loads but No Data in GA4

**Symptoms:**
- `gtag()` is defined
- Network requests to `google-analytics.com` succeed
- But no data in Realtime reports

**Possible Causes:**
1. **Wrong Measurement ID** → Verify `G-ES9DCFWZJL` is correct
2. **Data collection is disabled** → Check GA4 Admin → Data Settings
3. **Internal traffic filter** → Check GA4 Admin → Data Filters
4. **Reporting delay** → Wait 24-48 hours for standard reports

---

### Issue 2: ERR_BLOCKED_BY_CLIENT

**Symptoms:**
- Red error in Console
- Network requests show "blocked"
- Status code 0 or blank

**Cause:** Ad blocker (uBlock Origin, AdBlock Plus, Brave Browser, etc.)

**Solutions:**
1. Test in Incognito mode without extensions
2. Whitelist your domain in ad blocker
3. Disable ad blocker temporarily
4. **For production**: Accept that ~30% of users block analytics

---

### Issue 3: CSP (Content Security Policy) Violation

**Symptoms:**
- Error: `Refused to load script from 'https://www.googletagmanager.com'`
- Error: `Refused to connect to 'https://www.google-analytics.com'`

**Cause:** Server CSP headers blocking Google domains

**Solution:** Update CSP headers to include:
```
Content-Security-Policy: 
  script-src 'self' https://www.googletagmanager.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' https://www.google-analytics.com;
```

---

### Issue 4: SPA Not Tracking Page Views

**Symptoms:**
- Initial page view tracked
- Navigation between pages doesn't fire new page views
- Only 1 page view per session in GA4

**Cause:** React Router navigation doesn't trigger traditional page loads

**Solution:** Verify `usePageTracking` hook is implemented:

**File: `/src/app/App.tsx`**
```typescript
import { usePageTracking } from './hooks/usePageTracking';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  // This line should be present:
  usePageTracking(currentPage);
  
  // ... rest of component
}
```

**File: `/src/app/hooks/usePageTracking.tsx`**
```typescript
export function usePageTracking(currentPage: string) {
  useEffect(() => {
    if (!currentPage) return;
    if (typeof window.gtag === 'undefined') return;
    
    let pagePath = currentPage.startsWith('/') ? currentPage : `/${currentPage}`;
    if (currentPage === 'home') pagePath = '/';
    
    // This line sends the page view:
    window.gtag('config', 'G-ES9DCFWZJL', {
      page_path: pagePath,
      page_title: document.title,
    });
  }, [currentPage]);
}
```

---

## 📊 Expected Audit Results (If Everything Works)

When GA4 is properly configured, you should see:

### ✅ In Browser DevTools:
- ✓ GA4 script in `<head>` of HTML
- ✓ `typeof gtag` returns `"function"`
- ✓ `window.dataLayer` is an array
- ✓ Network request to `googletagmanager.com/gtag/js` → Status 200
- ✓ Network request to `google-analytics.com/g/collect` → Status 200
- ✓ Cookies: `_ga` and `_ga_ES9DCFWZJL` present
- ✓ No console errors related to GA4

### ✅ In Google Analytics:
- ✓ Realtime report shows active users
- ✓ DebugView shows events (if debug mode enabled)
- ✓ New page views on SPA navigation
- ✓ Custom events (e.g., `contact_form_submit`) appear

### ✅ Timeline:
- **Realtime reports**: 5-10 seconds delay
- **Standard reports**: 24-48 hours delay
- **Full historical data**: 48-72 hours

---

## 🆘 Still Not Working?

If you've completed all checks and GA4 still isn't working:

### 1. Verify Deployment
- Is the latest code deployed to production?
- Check `View Source` to confirm GA4 script is present
- Hard refresh: `Ctrl+Shift+R` (Chrome) or `Cmd+Shift+R` (Mac)

### 2. Test Environment
- Try a different browser
- Try Incognito/Private mode
- Try a different device/network
- Clear browser cache and cookies

### 3. Check GA4 Property Settings
- Go to Google Analytics → Admin
- Verify property is "Web" not "App"
- Check Data Streams → Web stream is active
- Verify Measurement ID is `G-ES9DCFWZJL`

### 4. Contact Support
- Share the diagnostic report from `/GA4_DIAGNOSTIC_SCRIPT.js`
- Include screenshots of Network tab and Console errors
- Provide timeline: "When did it stop working?" or "Never worked?"

---

## 📞 Support Resources

- **GA4 Help Center**: https://support.google.com/analytics
- **GA4 DebugView Guide**: https://support.google.com/analytics/answer/7201382
- **GA4 Realtime Report**: https://support.google.com/analytics/answer/9271392
- **CSP Guide**: https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP

---

## ✅ Quick Reference: Expected Source Code

### index.html (in `<head>`)
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

### App.tsx
```typescript
import { usePageTracking } from './hooks/usePageTracking';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  usePageTracking(currentPage); // ← This line must be present
  
  return (/* ... */);
}
```

### usePageTracking.tsx
```typescript
export function usePageTracking(currentPage: string) {
  useEffect(() => {
    if (!currentPage || typeof window.gtag === 'undefined') return;
    
    let pagePath = currentPage.startsWith('/') ? currentPage : `/${currentPage}`;
    if (currentPage === 'home') pagePath = '/';
    
    window.gtag('config', 'G-ES9DCFWZJL', {
      page_path: pagePath,
      page_title: document.title,
    });
  }, [currentPage]);
}
```

---

**Document Version:** 1.0  
**Last Updated:** February 17, 2026  
**For:** www.netgainstechnologies.com  
**Measurement ID:** G-ES9DCFWZJL
