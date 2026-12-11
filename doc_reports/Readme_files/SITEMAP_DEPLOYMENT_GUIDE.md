# Sitemap Deployment Guide

## ✅ Deployment Status: READY FOR PRODUCTION

---

## 📁 File Locations

### Static Files (Auto-deployed)
```
/public/sitemap.xml    → https://netgainstechnologies.com/sitemap.xml
/public/robots.txt     → https://netgainstechnologies.com/robots.txt
```

**How it works**: Vite automatically copies ALL files from `/public/` to the root of the build output directory during build (`npm run build`).

---

## 🔍 Verification Checklist

### ✅ Pre-Deployment (Completed)

- [x] `sitemap.xml` created in `/public/` directory
- [x] `robots.txt` created in `/public/` directory
- [x] Sitemap contains all 20 main pages
- [x] All URLs use HTTPS protocol
- [x] Sitemap follows sitemaps.org standard
- [x] robots.txt references sitemap URL
- [x] No duplicate URLs in sitemap
- [x] Only indexable pages included
- [x] Legacy URLs excluded (they redirect, not canonical)

### 📋 Post-Deployment Testing

After deployment, verify these URLs return HTTP 200:

1. **Sitemap**: https://netgainstechnologies.com/sitemap.xml
2. **Robots.txt**: https://netgainstechnologies.com/robots.txt

**Test Commands**:
```bash
# Test sitemap accessibility
curl -I https://netgainstechnologies.com/sitemap.xml

# Test robots.txt accessibility
curl -I https://netgainstechnologies.com/robots.txt

# Download and verify sitemap content
curl https://netgainstechnologies.com/sitemap.xml
```

**Expected Response**:
```
HTTP/2 200
content-type: application/xml
```

---

## 🏗️ Build Process

### How Files Deploy

```
Development:
/public/sitemap.xml

↓ (npm run build)

Production Build:
/dist/sitemap.xml  →  https://netgainstechnologies.com/sitemap.xml
```

### Build Commands

```bash
# Build for production
npm run build

# Preview build locally
npm run preview

# Test sitemap in preview
curl http://localhost:4173/sitemap.xml
```

---

## 📊 Sitemap Statistics

**Total URLs**: 20 pages

### Pages by Priority

| Priority | Count | Page Types |
|----------|-------|------------|
| 1.0 | 1 | Homepage |
| 0.8 | 10 | Main pages + Core services |
| 0.6 | 8 | Additional services + Partners |
| 0.3 | 1 | Privacy Policy |

### Pages by Change Frequency

| Frequency | Count | Page Types |
|-----------|-------|------------|
| Weekly | 3 | Homepage, Careers, Blog |
| Monthly | 15 | Most service pages, About, Contact, etc. |
| Yearly | 1 | Privacy Policy |

---

## 🚀 SEO Setup (Post-Deployment)

### 1. Google Search Console

1. Go to: https://search.google.com/search-console
2. Select your property: `netgainstechnologies.com`
3. Navigate to: **Sitemaps** (left sidebar)
4. Click: **Add a new sitemap**
5. Enter: `sitemap.xml`
6. Click: **Submit**

**Verification**:
- Status should show "Success" within 24-48 hours
- Check "Coverage" report for indexed pages

### 2. Bing Webmaster Tools

1. Go to: https://www.bing.com/webmasters
2. Select your site: `netgainstechnologies.com`
3. Navigate to: **Sitemaps**
4. Click: **Submit Sitemap**
5. Enter: `https://netgainstechnologies.com/sitemap.xml`
6. Click: **Submit**

### 3. robots.txt Verification

**Test URL**: https://netgainstechnologies.com/robots.txt

**Expected Content**:
```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /debug
Sitemap: https://netgainstechnologies.com/sitemap.xml
```

---

## 📝 Sitemap Contents

### All 20 URLs Included

#### Main Pages (7)
1. `/` - Homepage (Priority: 1.0)
2. `/about` - About (Priority: 0.8)
3. `/careers` - Careers (Priority: 0.8)
4. `/contact` - Contact (Priority: 0.8)
5. `/solutions` - Solutions (Priority: 0.8)
6. `/testimonials` - Testimonials (Priority: 0.6)
7. `/privacypolicy` - Privacy Policy (Priority: 0.3)

#### Service Pages (11)
8. `/service/officeconnect` - OfficeConnect (Priority: 0.8)
9. `/service/spamfence` - SpamFence (Priority: 0.8)
10. `/service/trove` - Trove (Priority: 0.8)
11. `/service/flexcloud-platform` - FlexCloud (Priority: 0.8)
12. `/service/google-workspace` - Google Workspace (Priority: 0.8)
13. `/service/esigner-net` - eSigner.NET (Priority: 0.8)
14. `/service/m3c-quantum` - M3C Quantum (Priority: 0.8)
15. `/service/m3c-promo` - M3C Promo (Priority: 0.8)
16. `/service/mobile-marketing` - Mobile Marketing (Priority: 0.6)
17. `/service/certificates` - Certificates (Priority: 0.6)
18. `/service/dnssync` - DNSSync (Priority: 0.6)

#### Additional Pages (2)
19. `/partners` - Partners (Priority: 0.6)
20. `/blog` - Blog (Priority: 0.8)

---

## 🔄 Maintenance Schedule

### When to Update Sitemap

**Update sitemap.xml when**:
- ✅ New pages are added to the website
- ✅ Page URLs change (redirects should be maintained)
- ✅ Major content updates on important pages
- ✅ Page priorities need adjustment

**How to Update**:
1. Edit `/public/sitemap.xml`
2. Update `<lastmod>` to current date
3. Add/remove `<url>` entries as needed
4. Rebuild and redeploy
5. Resubmit to Google Search Console

### Recommended Review

- **Weekly**: Check Google Search Console coverage
- **Monthly**: Review indexing status
- **Quarterly**: Update lastmod dates for changed pages
- **Yearly**: Full sitemap audit and cleanup

---

## ⚠️ Important Notes

### ✅ DO

- Keep sitemap under 50,000 URLs
- Use HTTPS for all URLs
- Include only canonical URLs
- Update lastmod when content changes
- Submit sitemap to search engines
- Monitor indexing in Search Console

### ❌ DON'T

- Include 404 or error pages
- Include duplicate URLs
- Include admin/private pages
- Include URL parameters (unless necessary)
- Include redirect URLs as canonical
- Forget to submit after major changes

---

## 🎯 Expected Results

### Timeline

| Timeframe | Expected Outcome |
|-----------|------------------|
| 24 hours | Google detects sitemap |
| 3-7 days | Initial pages indexed |
| 2-4 weeks | Full sitemap processed |
| 1-3 months | SEO impact visible |

### Success Metrics

**Google Search Console**:
- ✅ Sitemap status: "Success"
- ✅ Coverage: 15-20 indexed pages (out of 20)
- ✅ Errors: 0
- ✅ Warnings: 0-2 (acceptable)

---

## 🛠️ Troubleshooting

### Issue: Sitemap returns 404

**Solution**:
```bash
# Rebuild the project
npm run build

# Verify sitemap exists in dist
ls -la dist/sitemap.xml

# Redeploy
```

### Issue: Sitemap not detected by Google

**Solution**:
1. Manually submit in Google Search Console
2. Verify robots.txt contains sitemap URL
3. Check URL is exactly: `https://netgainstechnologies.com/sitemap.xml`
4. Wait 24-48 hours for processing

### Issue: Pages not indexed

**Solution**:
1. Check URL is in sitemap
2. Verify page returns HTTP 200
3. Check for robots meta tags blocking indexing
4. Request indexing manually in Search Console
5. Wait 1-2 weeks for crawling

---

## 📞 Support Resources

- **Google Search Console**: https://search.google.com/search-console
- **Bing Webmaster Tools**: https://www.bing.com/webmasters
- **Sitemap Protocol**: https://www.sitemaps.org/protocol.html
- **Google SEO Docs**: https://developers.google.com/search/docs

---

**Last Updated**: February 19, 2026  
**Status**: ✅ Production Ready  
**Version**: 1.0  
**Total URLs**: 20
