# Developer Handoff - SEO Sitemap Implementation
**Quick Reference Guide**

---

## 🎯 **CRITICAL REQUIREMENTS**

### **1. Sitemap Location**
```
/sitemap.xml              ← Main sitemap index (REQUIRED)
/sitemap-pages.xml        ← Core pages
/sitemap-products.xml     ← All product/service pages
/sitemap-blog.xml         ← Blog hub + articles
/sitemap-resources.xml    ← Support, docs, careers
/sitemap-legal.xml        ← Privacy, terms, cookies
```

**Must be accessible at:** `https://netgains.com/sitemap.xml`

---

### **2. Robots.txt Declaration**
```txt
# File: /robots.txt

User-agent: *
Allow: /

# REQUIRED: Sitemap declaration
Sitemap: https://netgains.com/sitemap.xml
```

**Location:** Root directory (`/robots.txt`)  
**Status Code:** Must return 200

---

### **3. Canonical Tags**
**Every page MUST include:**
```html
<head>
  <link rel="canonical" href="https://netgains.com/[page-path]" />
</head>
```

**Examples:**
```html
<!-- Home -->
<link rel="canonical" href="https://netgains.com/" />

<!-- Product Page -->
<link rel="canonical" href="https://netgains.com/m3c" />

<!-- Contact with parameter (canonical to base URL) -->
<!-- URL: /contact?product=m3c -->
<link rel="canonical" href="https://netgains.com/contact" />
```

---

## 📄 **ALL INDEXABLE PAGES (34 Total)**

### **Core Pages (6)**
- `/` - Home
- `/solutions` - Solutions
- `/services` - Services Hub
- `/contact` - Contact
- `/pricing-demo` - Pricing Demo
- `/promo` - Promo Page (if permanent)

### **Product Pages (16)**
**Email Services:**
- `/m3c` - M3C Quantum
- `/microsoft365` - Microsoft 365
- `/googleworkspace` - Google Workspace
- `/officeconnect` - OfficeConnect
- `/trove` - Trove
- `/troveofficeconnect` - Trove Office Connect

**Security:**
- `/spamfence` - SpamFence
- `/wafence` - WaFence
- `/dlp` - DLP

**Infrastructure:**
- `/flexcloud` - FlexCloud
- `/dnssync` - DNSSync
- `/smarthybrid` - SmartHybrid

**Productivity:**
- `/esigner` - eSigner

### **Blog (4+)**
- `/blog` - Blog Hub
- `/blog/[article-slug]` - Individual articles (dynamically generated)

### **Resources (5)**
- `/support` - Support Center
- `/documentation` - Documentation
- `/careers` - Careers
- `/email-architecture` - Email Architecture Guide
- `/quick-finder` - Quick Finder

### **Legal (3)**
- `/privacy` - Privacy Policy
- `/terms` - Terms of Service
- `/cookies` - Cookie Policy

---

## 🚫 **PAGES TO EXCLUDE FROM SITEMAP**

**DO NOT include:**
- `/admin/*` - Admin pages
- `/staging/*` - Staging environment
- `/dev/*` - Development pages
- `/test/*` - Test pages
- `/api/*` - API endpoints
- `/tools/*` - Internal tools
- `/search*` - Search results
- `/print/*` - Print versions
- Parameterized URLs (use canonical tags instead)

**Exclude in robots.txt:**
```txt
Disallow: /admin/
Disallow: /staging/
Disallow: /dev/
Disallow: /test/
Disallow: /api/
Disallow: /tools/
Disallow: /search
Disallow: /print/
```

---

## 🔧 **IMPLEMENTATION STEPS**

### **Step 1: Create Sitemap Files**
Create 6 XML files in your public/root directory using templates from `SEO_SITEMAP_IMPLEMENTATION_GUIDE.md`

### **Step 2: Update Robots.txt**
Add sitemap declaration to `/robots.txt`:
```txt
Sitemap: https://netgains.com/sitemap.xml
```

### **Step 3: Add Canonical Tags**
Every page component should include:
```tsx
// In your page component's <head>
<link rel="canonical" href={`https://netgains.com${currentPath}`} />
```

### **Step 4: Deploy & Verify**
- Deploy to production
- Test: `curl https://netgains.com/sitemap.xml`
- Should return XML with 200 status

### **Step 5: Submit to Search Engines**
- Google Search Console: Add property → Sitemaps → Submit
- Bing Webmaster Tools: Add site → Sitemaps → Submit

---

## ⚙️ **DYNAMIC SITEMAP GENERATION (Recommended)**

### **For Blog Articles**

Instead of manually updating `/sitemap-blog.xml`, generate it dynamically:

**Option 1: Build-time Generation (Static Sites)**
```javascript
// scripts/generate-sitemap.js
const fs = require('fs');
const articles = require('./data/blog-articles.json');

const blogSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://netgains.com/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  ${articles.map(article => `
  <url>
    <loc>https://netgains.com/blog/${article.slug}</loc>
    <lastmod>${article.publishDate}</lastmod>
    <changefreq>never</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
</urlset>`;

fs.writeFileSync('public/sitemap-blog.xml', blogSitemap);
```

**Option 2: Server-side Generation (Dynamic)**
```javascript
// api/sitemap-blog.xml
app.get('/sitemap-blog.xml', async (req, res) => {
  const articles = await db.getBlogArticles({ published: true });
  
  res.header('Content-Type', 'application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://netgains.com/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  ${articles.map(article => `
  <url>
    <loc>https://netgains.com/blog/${article.slug}</loc>
    <lastmod>${article.updated_at || article.created_at}</lastmod>
    <changefreq>never</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
</urlset>`);
});
```

---

## ✅ **VALIDATION CHECKLIST**

Before marking as complete:

- [ ] All 6 sitemap files created and accessible
- [ ] `sitemap.xml` (index) references all other sitemaps
- [ ] All URLs are absolute (include full domain)
- [ ] All URLs return 200 status (no 404s)
- [ ] `robots.txt` declares sitemap location
- [ ] `robots.txt` returns 200 status
- [ ] All pages have canonical tags
- [ ] Canonical URLs match sitemap URLs
- [ ] No parameterized URLs in sitemaps
- [ ] XML is valid (test with validator)
- [ ] Submitted to Google Search Console
- [ ] Submitted to Bing Webmaster Tools

---

## 🔍 **TESTING COMMANDS**

### **Test Sitemap Accessibility**
```bash
curl -I https://netgains.com/sitemap.xml
# Should return: HTTP/2 200

curl https://netgains.com/sitemap.xml
# Should return valid XML
```

### **Test Robots.txt**
```bash
curl https://netgains.com/robots.txt
# Should include: Sitemap: https://netgains.com/sitemap.xml
```

### **Validate XML**
```bash
xmllint --noout sitemap.xml
# No output = valid XML
```

### **Check for 404s in Sitemap**
Use Screaming Frog or:
```bash
# Extract all URLs from sitemap
grep -oP '(?<=<loc>).*?(?=</loc>)' sitemap-*.xml > urls.txt

# Check each URL
while read url; do
  status=$(curl -o /dev/null -s -w "%{http_code}" "$url")
  if [ "$status" != "200" ]; then
    echo "$url - $status"
  fi
done < urls.txt
```

---

## 🚨 **COMMON ERRORS TO AVOID**

### **1. Relative URLs**
❌ **Wrong:**
```xml
<loc>/m3c</loc>
```

✅ **Correct:**
```xml
<loc>https://netgains.com/m3c</loc>
```

---

### **2. Missing Canonical Tags**
❌ **Wrong:** No canonical tag on page

✅ **Correct:**
```html
<link rel="canonical" href="https://netgains.com/page" />
```

---

### **3. Including Parameterized URLs**
❌ **Wrong:** Including `/contact?product=m3c` in sitemap

✅ **Correct:** Only include `/contact` with canonical tag on parameterized version

---

### **4. Broken URLs in Sitemap**
❌ **Wrong:** Including URLs that return 404

✅ **Correct:** Only include live, accessible pages (return 200)

---

### **5. Missing Sitemap in Robots.txt**
❌ **Wrong:** Robots.txt doesn't mention sitemap

✅ **Correct:**
```txt
Sitemap: https://netgains.com/sitemap.xml
```

---

## 📊 **MONITORING & MAINTENANCE**

### **Weekly Tasks**
- Check Google Search Console for sitemap errors
- Verify new blog articles appear in sitemap

### **Monthly Tasks**
- Review indexed pages vs. submitted pages
- Fix any crawl errors
- Update lastmod dates for changed pages

### **Quarterly Tasks**
- Full sitemap audit
- Verify all 34+ pages still indexable
- Check for new pages to add

---

## 🆘 **TROUBLESHOOTING**

### **Sitemap Not Showing in Search Console**
1. Verify sitemap returns 200 status
2. Check robots.txt declaration
3. Manually submit in Search Console
4. Wait 24-48 hours for processing

### **Pages Not Indexing**
1. Check page is in sitemap
2. Verify canonical tag matches sitemap URL
3. Ensure no `noindex` meta tag on page
4. Check robots.txt isn't blocking page
5. Wait 2-4 weeks for natural indexing

### **Sitemap Errors in Search Console**
1. Download error report
2. Fix broken URLs (404s)
3. Correct malformed XML
4. Remove duplicate URLs
5. Resubmit sitemap

---

## 📞 **CONTACT FOR QUESTIONS**

**SEO Team:** seo@netgains.com  
**Development Lead:** dev-lead@netgains.com  

**Reference Documents:**
- Full implementation guide: `/docs/SEO_SITEMAP_IMPLEMENTATION_GUIDE.md`
- Sitemap Protocol: https://www.sitemaps.org/protocol.html

---

## 🎯 **SUCCESS CRITERIA**

**You're done when:**
✅ All 34+ pages in sitemap  
✅ Sitemap accessible at `/sitemap.xml`  
✅ Robots.txt declares sitemap  
✅ All pages have canonical tags  
✅ No errors in Google Search Console  
✅ 95%+ of submitted pages indexed within 30 days  

---

**Last Updated:** 2026-01-02  
**Document Version:** 1.0  
**Status:** Ready for Implementation
