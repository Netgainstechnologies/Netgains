# 🔍 GA4 Quick Diagnostic - 5-Minute Test

**Run this on:** www.netgainstechnologies.com

---

## ⚡ STEP 1: Open Browser Console

1. Open www.netgainstechnologies.com
2. Press **F12** (or Right-click → Inspect)
3. Click **Console** tab
4. Keep it open for all steps below

---

## ⚡ STEP 2: Run These 5 Commands

Copy/paste each command into the Console and press Enter:

### Command 1: Check if GA4 script exists
```javascript
document.querySelectorAll('script[src*="googletagmanager"]').length > 0 ? '✅ GA4 script found' : '❌ GA4 script missing'
```
**Expected:** `✅ GA4 script found`

---

### Command 2: Check Measurement ID
```javascript
Array.from(document.querySelectorAll('script')).find(s => s.src.includes('gtag'))?.src || '❌ Not found'
```
**Expected:** `https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL`

---

### Command 3: Check if gtag is defined
```javascript
typeof gtag === 'function' ? '✅ gtag() is ready' : '❌ gtag() not defined'
```
**Expected:** `✅ gtag() is ready`

---

### Command 4: Check GA cookies
```javascript
document.cookie.split(';').filter(c => c.includes('_ga')).length > 0 ? '✅ GA cookies found' : '❌ No GA cookies (possible ad blocker)'
```
**Expected:** `✅ GA cookies found`

---

### Command 5: Send test event
```javascript
if (typeof gtag === 'function') { gtag('event', 'test_diagnostic', { test: 'manual' }); '✅ Test event sent! Check GA4 DebugView in 10 seconds.'; } else { '❌ Cannot send - gtag not available'; }
```
**Expected:** `✅ Test event sent! Check GA4 DebugView in 10 seconds.`

---

## ⚡ STEP 3: Check Network Tab

1. Click **Network** tab (next to Console)
2. Type `collect` in the filter box
3. Reload the page (Ctrl+R or Cmd+R)
4. Look for: `google-analytics.com/g/collect`

**Expected:** Status **200** (green) ✅  
**If Status 0 or blocked:** Ad blocker is active ❌

---

## ⚡ STEP 4: Check Google Analytics

1. Open [Google Analytics](https://analytics.google.com)
2. Go to **Reports** → **Realtime**
3. Keep www.netgainstechnologies.com open in another tab

**Expected:** You should see **"1 active user"** within 10 seconds ✅  
**If nothing shows up:** GA4 is not receiving data ❌

---

## 📊 RESULTS INTERPRETATION

### ✅ ALL GREEN (All 5 commands succeeded)
**Diagnosis:** GA4 is working correctly!  
**Action:** Wait 24-48 hours for full reports to populate

### ⚠️ COMMAND 4 FAILED (No cookies)
**Diagnosis:** Ad blocker or privacy settings blocking GA4  
**Action:** Test in Incognito mode without extensions

### ❌ COMMAND 1 FAILED (No script)
**Diagnosis:** Latest code not deployed or build issue  
**Action:** Deploy latest code and hard refresh (Ctrl+Shift+R)

### ❌ COMMAND 3 FAILED (gtag undefined)
**Diagnosis:** Script loaded but not executing (CSP, JS error, or network issue)  
**Action:** Check Console for RED error messages

### ❌ NETWORK TAB shows "blocked"
**Diagnosis:** Ad blocker (uBlock Origin, AdBlock, etc.)  
**Action:** Disable extensions or test in Incognito mode

### ❌ REALTIME shows no activity
**Diagnosis:** 
- Wrong Measurement ID (should be `G-ES9DCFWZJL`)
- Data collection disabled in GA4
- Viewing wrong GA4 property

**Action:** Verify Measurement ID in GA4 Admin → Data Streams

---

## 🔧 QUICK FIXES

### Fix 1: Ad Blocker
```
1. Test in Incognito/Private mode
2. Or disable browser extensions
3. Or whitelist netgainstechnologies.com
```

### Fix 2: Code Not Deployed
```
1. Deploy latest code
2. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. Clear browser cache
```

### Fix 3: CSP Blocking
```
1. Check Network tab → Click first request → Headers
2. Look for: Content-Security-Policy
3. Must allow: googletagmanager.com and google-analytics.com
```

### Fix 4: Wrong Measurement ID
```
1. Go to Google Analytics → Admin
2. Click Data Streams → Your web stream
3. Verify Measurement ID is: G-ES9DCFWZJL
4. If different, update /index.html
```

---

## 📋 COPY/PASTE REPORT TEMPLATE

After running all commands, copy/paste this and fill in results:

```
GA4 QUICK DIAGNOSTIC REPORT
═══════════════════════════════════════

Website: www.netgainstechnologies.com
Date: [TODAY'S DATE]
Browser: [Chrome/Firefox/Safari/Edge]

RESULTS:
[ ] Command 1 - Script found
[ ] Command 2 - Measurement ID correct
[ ] Command 3 - gtag() defined
[ ] Command 4 - Cookies present
[ ] Command 5 - Test event sent
[ ] Network - /g/collect requests (Status: ___)
[ ] Realtime - Shows active users

ISSUES FOUND:
[Describe any failures]

AD BLOCKER TEST:
[ ] Tested in Incognito mode
Result: [Working / Not Working]

RECOMMENDED ACTION:
[Based on results above]

SEVERITY: [ ] Critical [ ] Medium [ ] Minor
```

---

## 🆘 STILL NOT WORKING?

If **all 5 commands passed** but still no data in GA4:

1. **Wait 24-48 hours** - Standard reports have a delay
2. **Check DebugView** - Admin → DebugView for real-time events
3. **Verify property settings** - Admin → Data Settings → Data Collection
4. **Check internal traffic filter** - May be filtering your IP

If **commands failed**, run the full diagnostic:
- Open: `/GA4_DIAGNOSTIC_SCRIPT.js`
- Run entire script in Console
- Review detailed report

---

## ✅ SUCCESS CRITERIA

GA4 is working if:
- ✅ All 5 commands return green checkmarks
- ✅ Network tab shows `/g/collect` requests with Status 200
- ✅ Realtime report shows active users
- ✅ DebugView shows events (if debug mode enabled)

---

**Estimated Time:** 5 minutes  
**Difficulty:** Easy (copy/paste)  
**For:** www.netgainstechnologies.com  
**Measurement ID:** G-ES9DCFWZJL
