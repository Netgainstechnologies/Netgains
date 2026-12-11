# 🔧 GA4 Duplicate Installation - Quick Fix Guide

**Problem:** GA4 installed TWICE + Consent block preventing tracking  
**Fix Time:** 2-5 minutes  
**Difficulty:** Easy

---

## 🎯 QUICK SUMMARY

**You have TWO problems:**

1. **DUPLICATE GA4 installations** (tracking everything twice)
2. **Consent block** (`analytics_storage: 'denied'`) preventing ALL tracking

**Root cause:** You added GA4 in **TWO places**:
- ✅ `/index.html` (correct - keep this)
- ❌ Figma Make Custom Code (duplicate - remove this)

---

## ⚡ 3-STEP FIX

### STEP 1: Open Figma Make Custom Code

1. Open **Figma Make** editor
2. Click **Settings** (gear icon, top right)
3. Click **Custom Code** tab
4. Look at **"Start of `<head>`"** section

---

### STEP 2: Delete GA4 Code

**Find and DELETE this ENTIRE block:**

```html
<!-- ❌ DELETE THIS ENTIRE SECTION -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  
  // ❌ THIS IS BLOCKING ALL TRACKING - DELETE IT
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied'
  });
  
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**After deletion, "Start of `<head>`" should be EMPTY.**

---

### STEP 3: Save & Verify

1. Click **Save**
2. Click **Publish**
3. Wait 30-60 seconds
4. Open your site: www.netgainstechnologies.com
5. Hard refresh: **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac)
6. Check GA4 Realtime report

---

## ✅ VERIFICATION

Run this in Console (F12 → Console tab):

```javascript
// Quick check
fetch(window.location.href).then(r=>r.text()).then(html=>{
  const scripts = (html.match(/googletagmanager\.com\/gtag/g) || []).length;
  const configs = (html.match(/gtag\(['"]config['"], ['"]G-ES9DCFWZJL['"]/g) || []).length;
  const blocked = html.includes('analytics_storage') && html.includes('denied');
  
  console.log('GA4 Scripts:', scripts === 1 ? '✅ 1 (correct)' : `❌ ${scripts} (duplicate)`);
  console.log('Config Calls:', configs === 1 ? '✅ 1 (correct)' : `❌ ${configs} (duplicate)`);
  console.log('Consent Block:', blocked ? '❌ YES (tracking blocked)' : '✅ NO (tracking active)');
  console.log('');
  console.log(scripts === 1 && configs === 1 && !blocked ? 
    '✅ PERFECT - No issues!' : 
    '❌ Still has issues - check Figma Make Custom Code');
});
```

**Expected Output:**
```
GA4 Scripts: ✅ 1 (correct)
Config Calls: ✅ 1 (correct)
Consent Block: ✅ NO (tracking active)

✅ PERFECT - No issues!
```

---

## 📊 BEFORE vs AFTER

### ❌ BEFORE (Current - Broken):

**Figma Make Custom Code → Start of `<head>`:**
```html
<!-- ❌ DUPLICATE #1 + CONSENT BLOCK -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  gtag('consent', 'default', { 'analytics_storage': 'denied' }); ← BLOCKS TRACKING
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**Source Code (`/index.html`):**
```html
<!-- ✅ CORRECT but overshadowed by duplicate -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**Result:**
- ❌ GA4 loads TWICE
- ❌ Events tracked TWICE (2x page views, 2x clicks)
- ❌ `analytics_storage: 'denied'` blocks ALL tracking
- ❌ GA4 Realtime shows NO activity

---

### ✅ AFTER (Fixed):

**Figma Make Custom Code → Start of `<head>`:**
```html
<!-- ✅ EMPTY - No GA4 code here -->
```

**Source Code (`/index.html`):**
```html
<!-- ✅ ONLY INSTALLATION -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

**Result:**
- ✅ GA4 loads ONCE
- ✅ Events tracked ONCE (accurate)
- ✅ NO consent blocking
- ✅ GA4 Realtime shows activity

---

## 🔍 WHERE TO CHECK

### ❌ Remove GA4 from These Locations:

1. **Figma Make → Site Settings → Custom Code → Start of `<head>`** ← PRIMARY ISSUE
2. **Figma Make → Site Settings → Custom Code → End of `<head>`**
3. **Figma Make → Site Settings → Custom Code → Start of `<body>`**
4. **Figma Make → Site Settings → Custom Code → End of `<body>`**
5. **Figma Make → Site Settings → Integrations → Google Analytics**

### ✅ Keep GA4 ONLY Here:

- **Source Code → `/index.html`** (Lines 10-18) ← CORRECT LOCATION

---

## 🎯 CHECKLIST

After fixing, confirm:

- [ ] Figma Make Custom Code sections are EMPTY (no GA4)
- [ ] View Page Source shows GA4 exactly ONCE
- [ ] Search "googletagmanager.com/gtag" → found ONCE
- [ ] Search "gtag('config', 'G-ES9DCFWZJL')" → found ONCE
- [ ] Search "analytics_storage" → NOT FOUND
- [ ] Search "consent" → NOT FOUND
- [ ] Console duplicate checker shows: ✅ 1 script, 1 config, no blocking
- [ ] GA4 Realtime report shows active users
- [ ] Events appear in GA4 (page_view, etc.)

**If ALL checked:** ✅ Fix complete!

---

## 🆘 TROUBLESHOOTING

### Q: I deleted GA4 from Custom Code but still seeing duplicates

**A:** Try these:
1. Click **Publish** in Figma Make (changes must be published)
2. Hard refresh: **Ctrl+Shift+R** (clears cache)
3. Test in **Incognito mode** (fresh session)
4. Check **ALL 4 Custom Code sections** (start/end of head/body)
5. Wait 60 seconds for deployment

---

### Q: GA4 Realtime still shows no activity

**A:** Check for:
1. **Consent block still present** - Search page source for "analytics_storage"
2. **Ad blocker active** - Test in Incognito with extensions disabled
3. **Wrong Measurement ID** - Verify `G-ES9DCFWZJL` in GA4 Admin
4. **Wait time** - Realtime can take 5-10 seconds to update

---

### Q: How do I know if it's working?

**A:** You should see:
1. **Console check:** `typeof gtag` returns `"function"`
2. **Network tab:** `/g/collect` requests with Status 200
3. **Cookies:** `_ga` and `_ga_ES9DCFWZJL` present
4. **Realtime:** Shows "1 active user" (you) within 10 seconds

---

## 📞 QUICK DIAGNOSTIC

**Run this to get instant status:**

```javascript
// Paste in Console (F12)
if(typeof gtag==='function' && document.cookie.includes('_ga')) {
  console.log('✅ GA4 is WORKING');
} else {
  console.log('❌ GA4 is BROKEN');
  console.log('gtag() defined:', typeof gtag === 'function');
  console.log('Cookies present:', document.cookie.includes('_ga'));
}
```

**Expected:** `✅ GA4 is WORKING`

---

## ✅ FINAL CONFIRMATION

**After fix, your live site should have:**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>NetGains Technologies - Enterprise Solutions</title>
    
    <!-- ✅ ONLY ONE GA4 installation -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ES9DCFWZJL');
    </script>
    
    <!-- NO consent blocks -->
    <!-- NO duplicate GA4 code -->
  </head>
  <body>
    <!-- ... -->
  </body>
</html>
```

**That's it!** GA4 should work perfectly now. 🎉

---

**Created:** February 17, 2026  
**For:** www.netgainstechnologies.com  
**Measurement ID:** G-ES9DCFWZJL  
**Estimated Fix Time:** 2-5 minutes
