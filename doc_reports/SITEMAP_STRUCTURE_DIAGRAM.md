# NetGains Website - Sitemap Structure Diagram
**Visual Site Architecture for SEO**

---

## 🗺️ **SITEMAP HIERARCHY**

```
netgains.com
│
├── sitemap.xml (SITEMAP INDEX)
│   │
│   ├─── sitemap-pages.xml (6 pages)
│   │    ├── / (Home) [Priority: 1.0]
│   │    ├── /solutions [Priority: 1.0]
│   │    ├── /services [Priority: 1.0]
│   │    ├── /contact [Priority: 0.8]
│   │    ├── /pricing-demo [Priority: 0.8]
│   │    └── /promo [Priority: 0.8]
│   │
│   ├─── sitemap-products.xml (16 pages)
│   │    │
│   │    ├── Email Services (6 products)
│   │    │   ├── /m3c [Priority: 0.9]
│   │    │   ├── /microsoft365 [Priority: 0.9]
│   │    │   ├── /googleworkspace [Priority: 0.9]
│   │    │   ├── /officeconnect [Priority: 0.9]
│   │    │   ├── /trove [Priority: 0.9]
│   │    │   └── /troveofficeconnect [Priority: 0.9]
│   │    │
│   │    ├── Security Services (3 products)
│   │    │   ├── /spamfence [Priority: 0.9]
│   │    │   ├── /wafence [Priority: 0.9]
│   │    │   └── /dlp [Priority: 0.9]
│   │    │
│   │    ├── Infrastructure Services (3 products)
│   │    │   ├── /flexcloud [Priority: 0.9]
│   │    │   ├── /dnssync [Priority: 0.9]
│   │    │   └── /smarthybrid [Priority: 0.9]
│   │    │
│   │    └── Productivity Tools (1 product)
│   │        └── /esigner [Priority: 0.9]
│   │
│   ├─── sitemap-blog.xml (4+ pages)
│   │    ├── /blog [Priority: 0.7]
│   │    ├── /blog/article-1 [Priority: 0.7]
│   │    ├── /blog/article-2 [Priority: 0.7]
│   │    └── /blog/email-infrastructure-guide [Priority: 0.7]
│   │
│   ├─── sitemap-resources.xml (5 pages)
│   │    ├── /support [Priority: 0.6]
│   │    ├── /documentation [Priority: 0.6]
│   │    ├── /careers [Priority: 0.6]
│   │    ├── /email-architecture [Priority: 0.6]
│   │    └── /quick-finder [Priority: 0.4]
│   │
│   └─── sitemap-legal.xml (3 pages)
│        ├── /privacy [Priority: 0.3]
│        ├── /terms [Priority: 0.3]
│        └── /cookies [Priority: 0.3]
```

---

## 📊 **SITEMAP STATISTICS**

| Sitemap File | Total URLs | Priority Range | Update Frequency |
|--------------|-----------|----------------|------------------|
| **sitemap-pages.xml** | 6 | 0.8 - 1.0 | Monthly |
| **sitemap-products.xml** | 16 | 0.9 | Monthly |
| **sitemap-blog.xml** | 4+ (dynamic) | 0.7 | Weekly |
| **sitemap-resources.xml** | 5 | 0.4 - 0.6 | Monthly |
| **sitemap-legal.xml** | 3 | 0.3 | Yearly |
| **TOTAL** | **34+** | 0.3 - 1.0 | Varies |

---

## 🎯 **SITE STRUCTURE BY CATEGORY**

### **1. Core Navigation (Top Priority)**
```
┌─────────────────────────────────────────┐
│         TOP-LEVEL NAVIGATION            │
├─────────────────────────────────────────┤
│  /                  (Home - Priority 1.0)
│  /solutions         (Solutions - 1.0)   
│  /services          (Services Hub - 1.0)
└─────────────────────────────────────────┘
```

**SEO Importance:** Highest - primary entry points

---

### **2. Product/Service Pages (Conversion Focus)**

#### **Email Services**
```
┌────────────────────────────────────────┐
│        EMAIL SERVICES CATEGORY         │
├────────────────────────────────────────┤
│  /m3c                 (M3C Quantum)    │
│  /microsoft365        (Microsoft 365)  │
│  /googleworkspace     (Google WS)      │
│  /officeconnect       (OfficeConnect)  │
│  /trove               (Trove)          │
│  /troveofficeconnect  (Trove Office)   │
└────────────────────────────────────────┘
```

#### **Security Services**
```
┌────────────────────────────────────────┐
│       SECURITY SERVICES CATEGORY       │
├────────────────────────────────────────┤
│  /spamfence           (SpamFence)      │
│  /wafence             (WaFence WAF)    │
│  /dlp                 (Data Loss Prev) │
└────────────────────────────────────────┘
```

#### **Infrastructure Services**
```
┌────────────────────────────────────────┐
│     INFRASTRUCTURE SERVICES CATEGORY   │
├────────────────────────────────────────┤
│  /flexcloud           (FlexCloud)      │
│  /dnssync             (DNSSync)        │
│  /smarthybrid         (SmartHybrid)    │
└────────────────────────────────────────┘
```

#### **Productivity Tools**
```
┌────────────────────────────────────────┐
│      PRODUCTIVITY TOOLS CATEGORY       │
├────────────────────────────────────────┤
│  /esigner             (eSigner)        │
└────────────────────────────────────────┘
```

**SEO Importance:** Very High (0.9) - primary revenue pages

---

### **3. Content Marketing**
```
┌────────────────────────────────────────┐
│           BLOG & CONTENT               │
├────────────────────────────────────────┤
│  /blog                    (Hub)        │
│  └── /blog/[slug]         (Articles)   │
└────────────────────────────────────────┘
```

**SEO Importance:** High (0.7) - organic traffic generators

---

### **4. Support & Resources**
```
┌────────────────────────────────────────┐
│        SUPPORT & RESOURCES             │
├────────────────────────────────────────┤
│  /support             (Support Center) │
│  /documentation       (Documentation)  │
│  /careers             (Careers)        │
│  /email-architecture  (Email Guide)    │
│  /quick-finder        (Quick Finder)   │
└────────────────────────────────────────┘
```

**SEO Importance:** Medium (0.4-0.6) - utility & trust

---

### **5. Conversion Pages**
```
┌────────────────────────────────────────┐
│          CONVERSION PAGES              │
├────────────────────────────────────────┤
│  /contact             (Contact Form)   │
│  /pricing-demo        (Pricing Demo)   │
│  /promo               (Promo Landing)  │
└────────────────────────────────────────┘
```

**SEO Importance:** High (0.8) - lead generation

---

### **6. Legal & Compliance**
```
┌────────────────────────────────────────┐
│         LEGAL & COMPLIANCE             │
├────────────────────────────────────────┤
│  /privacy             (Privacy Policy) │
│  /terms               (Terms of Svc)   │
│  /cookies             (Cookie Policy)  │
└────────────────────────────────────────┘
```

**SEO Importance:** Low (0.3) - trust signals only

---

## 🔗 **INTERNAL LINKING STRUCTURE**

### **Link Flow Priority**

```
                    ┌──────────────┐
                    │     HOME     │ (Priority 1.0)
                    │      /       │
                    └──────┬───────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
    ┌──────▼─────┐  ┌─────▼──────┐  ┌────▼──────┐
    │ SOLUTIONS  │  │  SERVICES  │  │  CONTACT  │
    │ (Priority  │  │ (Priority  │  │(Priority  │
    │    1.0)    │  │    1.0)    │  │   0.8)    │
    └──────┬─────┘  └─────┬──────┘  └───────────┘
           │               │
           │          ┌────┴────┐
           │          │         │
    ┌──────▼─────┐   │    ┌────▼─────────┐
    │   CASE     │   │    │   PRODUCTS   │
    │  STUDIES   │   │    │  (16 pages)  │
    │            │   │    │ (Priority    │
    └────────────┘   │    │    0.9)      │
                     │    └──────────────┘
              ┌──────▼─────────┐
              │  BLOG CONTENT  │
              │   (4+ pages)   │
              │  (Priority 0.7)│
              └────────────────┘
```

**Key Linking Principles:**
1. Home links to all top-level pages
2. Products accessible from Services page
3. Blog linked from main navigation
4. Internal cross-linking between related products
5. All pages link back to Home (breadcrumb/logo)

---

## 📈 **CRAWL BUDGET ALLOCATION**

### **Priority Distribution**

```
Priority 1.0 (15%)    ███████████████░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Home, Solutions, Services (3 pages)

Priority 0.9 (47%)    ███████████████████████████████████████████████░░░░░
  ↳ Products/Services (16 pages)

Priority 0.8 (9%)     █████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Contact, Pricing, Promo (3 pages)

Priority 0.7 (12%)    ████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Blog hub + articles (4+ pages)

Priority 0.6 (12%)    ████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Resources (4 pages)

Priority 0.4 (3%)     ███░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Quick Finder (1 page)

Priority 0.3 (9%)     █████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ↳ Legal pages (3 pages)
```

**Total Pages:** 34+  
**Recommended Crawl:** All pages monthly minimum

---

## 🚫 **EXCLUDED PAGES (NOT IN SITEMAP)**

### **Pages Excluded via Robots.txt**

```
┌────────────────────────────────────────┐
│          EXCLUDED FROM INDEX           │
├────────────────────────────────────────┤
│  /admin/*         (Admin panel)        │
│  /staging/*       (Staging env)        │
│  /dev/*           (Development)        │
│  /test/*          (Testing pages)      │
│  /api/*           (API endpoints)      │
│  /tools/*         (Internal tools)     │
│  /search          (Search results)     │
│  /print/*         (Print versions)     │
│  /email-templates/* (Templates)        │
└────────────────────────────────────────┘
```

### **Parameterized URLs (Use Canonical Instead)**

```
❌ NOT IN SITEMAP (set canonical to base URL):

/contact?product=m3c              → Canonical: /contact
/services?category=Email          → Canonical: /services
/blogarticlev2?slug=guide         → Canonical: /blog/guide
```

---

## 🔄 **UPDATE FREQUENCY STRATEGY**

### **By Sitemap File**

```
┌─────────────────────────────────────────────────────┐
│  SITEMAP FILE          UPDATE FREQUENCY    METHOD   │
├─────────────────────────────────────────────────────┤
│  sitemap.xml           Weekly             Manual    │
│    (index lastmod updates when any child updates)   │
│                                                      │
│  sitemap-pages.xml     Monthly            Manual    │
│    (core pages rarely change)                       │
│                                                      │
│  sitemap-products.xml  Monthly            Manual    │
│    (update when features/pricing change)            │
│                                                      │
│  sitemap-blog.xml      On publish         AUTO      │
│    (regenerate when new article published) ⚙️       │
│                                                      │
│  sitemap-resources.xml Monthly            Manual    │
│    (update when docs/careers change)                │
│                                                      │
│  sitemap-legal.xml     Yearly             Manual    │
│    (only when legal terms update)                   │
└─────────────────────────────────────────────────────┘
```

**Legend:**
- **AUTO** = Automated generation (recommended)
- **Manual** = Developer updates file manually

---

## 📋 **CANONICAL URL MAPPING**

### **1:1 Canonical Relationships**

```
PUBLIC URL                        CANONICAL URL
────────────────────────────────  ─────────────────────────────────
/                              →  https://netgains.com/
/m3c                           →  https://netgains.com/m3c
/spamfence                     →  https://netgains.com/spamfence
/blog                          →  https://netgains.com/blog
/privacy                       →  https://netgains.com/privacy
```

### **Many:1 Canonical Relationships (Parameters)**

```
PARAMETERIZED URLS                CANONICAL URL
────────────────────────────────  ─────────────────────────────────
/contact                       →  https://netgains.com/contact
/contact?product=m3c           →  https://netgains.com/contact
/contact?product=spamfence     →  https://netgains.com/contact

/services                      →  https://netgains.com/services
/services?category=Email       →  https://netgains.com/services
/services?category=Security    →  https://netgains.com/services

/blogarticlev2?slug=guide      →  https://netgains.com/blog/guide
/blog/guide                    →  https://netgains.com/blog/guide
```

**Rule:** Only canonical URL goes in sitemap, all variants point to it

---

## 🎯 **SEO STRATEGY SUMMARY**

### **Primary Goal: Maximum Indexability**
✅ Include all 34+ public-facing pages  
✅ Exclude admin, test, and duplicate pages  
✅ Maintain clean URL structure  
✅ Fast crawling via sitemap index  

### **Secondary Goal: Crawl Efficiency**
✅ Organized by content type (5 sitemaps)  
✅ Priority signals importance to crawlers  
✅ Change frequency guides recrawl schedule  
✅ Canonical tags prevent duplicate indexing  

### **Tertiary Goal: Easy Maintenance**
✅ Automated blog sitemap generation  
✅ Manual updates for stable pages  
✅ Clear documentation for developers  
✅ Validation tools prevent errors  

---

## 🛠️ **IMPLEMENTATION CHECKLIST**

### **Files to Create**
- [ ] `/sitemap.xml` (sitemap index)
- [ ] `/sitemap-pages.xml` (6 pages)
- [ ] `/sitemap-products.xml` (16 pages)
- [ ] `/sitemap-blog.xml` (4+ pages, auto-generated)
- [ ] `/sitemap-resources.xml` (5 pages)
- [ ] `/sitemap-legal.xml` (3 pages)
- [ ] `/robots.txt` (with sitemap declaration)

### **Code Changes Required**
- [ ] Add canonical tags to all page components
- [ ] Implement blog sitemap automation
- [ ] Add sitemap update to deployment pipeline
- [ ] Set up monitoring for sitemap errors

### **Post-Deployment**
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Monitor indexing status
- [ ] Fix any crawl errors

---

## 📞 **QUESTIONS & SUPPORT**

**For technical implementation questions:**
- See: `/docs/DEVELOPER_HANDOFF_SEO_SITEMAP.md`
- See: `/docs/SEO_SITEMAP_IMPLEMENTATION_GUIDE.md`

**For SEO strategy questions:**
- Contact: SEO Team (seo@netgains.com)

---

**Last Updated:** 2026-01-02  
**Document Version:** 1.0  
**Status:** Documentation Complete - Ready for Implementation

---

## 📚 **RELATED DOCUMENTS**

1. **SEO_SITEMAP_IMPLEMENTATION_GUIDE.md** - Full technical specification
2. **DEVELOPER_HANDOFF_SEO_SITEMAP.md** - Quick reference for developers
3. **SITEMAP_STRUCTURE_DIAGRAM.md** - This document (visual overview)

**All documents are non-visual, documentation-only. No UI/UX changes required.**
