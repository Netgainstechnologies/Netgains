# NetGains Website - Technical Specifications

**Project:** NetGains B2B SaaS Enterprise Website  
**Version:** 1.0.0  
**Last Updated:** February 10, 2026

---

## 📊 Project Overview

**Type:** Single Page Application (SPA)  
**Industry:** B2B SaaS / Enterprise Solutions  
**Target Market:** Indian Businesses & Enterprises  
**Total Pages:** 29+ pages  
**Build Size:** ~5-10MB (estimated)  
**Deployment:** Static hosting (CDN recommended)

---

## 🛠️ Technology Stack

### Frontend Framework
```
React: 18.3.1
TypeScript: Enabled via Vite
Build Tool: Vite 6.3.5
Package Manager: PNPM (recommended)
```

### CSS Framework & Styling
```
Tailwind CSS: 4.1.12
@tailwindcss/vite: 4.1.12
PostCSS: Via Vite
Custom CSS: Located in /src/styles/
```

### Routing
```
Custom client-side routing
No react-router-dom dependency
Navigation: Custom implementation via onNavigate callbacks
State Management: React useState/Context
```

### UI Components & Libraries

**Core UI:**
```
@radix-ui/react-accordion: 1.2.3
@radix-ui/react-dialog: 1.1.6
@radix-ui/react-dropdown-menu: 2.1.6
@radix-ui/react-popover: 1.1.6
@radix-ui/react-tabs: 1.1.3
@radix-ui/react-tooltip: 1.1.8
[+ 18 more Radix UI components]
```

**Material UI:**
```
@mui/material: 7.3.5
@mui/icons-material: 7.3.5
@emotion/react: 11.14.0
@emotion/styled: 11.14.1
```

**Icons:**
```
lucide-react: 0.487.0
```

**Animation:**
```
motion: 12.23.24 (Framer Motion successor)
Import: import { motion } from 'motion/react'
```

**Charts & Data Visualization:**
```
recharts: 2.15.2
```

**Forms:**
```
react-hook-form: 7.55.0
```

**Other UI Libraries:**
```
react-slick: 0.31.0 (Carousels)
react-responsive-masonry: 2.7.1 (Masonry grids)
react-dnd: 16.0.1 (Drag & drop)
react-dnd-html5-backend: 16.0.1
embla-carousel-react: 8.6.0
```

### Utility Libraries
```
class-variance-authority: 0.7.1
clsx: 2.1.1
tailwind-merge: 3.2.0
date-fns: 3.6.0
```

### SEO & Meta
```
react-helmet-async: 2.0.5
```

### Theming
```
next-themes: 0.4.6
```

---

## 📁 Project Structure

```
netgains-website/
├── public/                  # Static assets
│   ├── sitemap.xml         # SEO sitemap (create)
│   └── robots.txt          # SEO robots (create)
│
├── src/
│   ├── app/
│   │   ├── components/     # React components
│   │   │   ├── about/
│   │   │   ├── blog/
│   │   │   ├── blog-v2/
│   │   │   ├── careers/
│   │   │   ├── chatbot/
│   │   │   ├── contact/
│   │   │   ├── dlp/
│   │   │   ├── dnssync/
│   │   │   ├── emailarchitecture/
│   │   │   ├── esigner/
│   │   │   ├── flexcloud/
│   │   │   ├── googleworkspace/
│   │   │   ├── landing/
│   │   │   ├── m3c/
│   │   │   ├── microsoft365v2/
│   │   │   ├── officeconnect/
│   │   │   ├── pricing/
│   │   │   ├── promo/
│   │   │   ├── shared/        # Shared components
│   │   │   ├── signin/
│   │   │   ├── smarthybrid/
│   │   │   ├── solutions/
│   │   │   ├── spamfence/
│   │   │   ├── trove/
│   │   │   ├── trove-365/
│   │   │   ├── trove-officeconnect/
│   │   │   ├── ui/            # Radix UI wrappers
│   │   │   └── wafence/
│   │   │
│   │   ├── pages/          # Page components
│   │   │   ├── AboutPage.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── BlogPage.tsx
│   │   │   ├── ContactPage.tsx (via component)
│   │   │   ├── LandingPage.tsx
│   │   │   └── [29+ pages]
│   │   │
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   └── App.tsx         # Main app component
│   │
│   ├── styles/             # Global styles
│   │   ├── index.css       # Main entry
│   │   ├── tailwind.css    # Tailwind base
│   │   ├── theme.css       # Custom theme tokens
│   │   ├── fonts.css       # Font imports
│   │   ├── layout.css      # Layout utilities
│   │   ├── mobile-fix.css  # Mobile-specific fixes
│   │   └── about-page-sticky.css # Page-specific styles
│   │
│   ├── utils/              # Utility functions
│   └── main.tsx            # App entry point
│
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── postcss.config.mjs      # PostCSS configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🎨 Design System

### Color Palette (Zoho-Inspired)

**Primary Blue:**
```
#0060b4 (Brand primary - migrated from #0974B0)
#0b89e3 (Accent blue)
```

**Status Colors:**
```
Error: #E53E3E (Red)
Success: #38A169 (Green)
Warning: #F6E05E (Yellow)
Info: #1E3A8A (Dark Blue)
```

**Neutrals:**
```
Gray 50-900 (Tailwind default)
White: #FFFFFF
Black: #000000
```

### Typography

**Fonts:**
- System font stack (default)
- Custom fonts imported via `/src/styles/fonts.css`

**Font Sizes:**
- Managed via Tailwind CSS
- Custom theme tokens in `/src/styles/theme.css`

### Spacing

**White Space Philosophy:**
- Aggressive white space reduction completed
- Zoho Assist-inspired tight spacing
- Mobile-optimized padding/margins

### Animations

**Motion Philosophy:**
- NO rotation effects
- NO tilt effects  
- NO spin effects
- Clean, professional transitions only
- Enterprise-grade interactions

---

## 📄 Page Inventory

### Total Pages: 29+

**Category Breakdown:**

**Landing & Core:** (5)
- Landing Page
- Contact Page
- Sign In
- Solutions
- Careers

**Product Pages:** (14)
- M3C Quantum
- OfficeConnect
- SmartHybrid
- Google Workspace
- Microsoft 365 v2
- SpamFence
- WaFence
- DLP
- M3C Promo
- DNSSync
- Trove
- Trove.365
- FlexCloud
- eSigner.NET

**Documentation:** (3)
- Email Architecture
- Email Architecture Docs
- Admin Dashboard

**Blog:** (4)
- Blog List
- Blog Article
- Blog Article V2
- Blog Article 2

**Legal:** (3)
- Privacy Policy
- Terms of Service
- Cookie Policy

---

## 🔧 Build Configuration

### Vite Configuration

**File:** `/vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### Build Commands

```bash
# Development
pnpm install    # Install dependencies
pnpm dev        # Start dev server (not available in current setup)

# Production
pnpm build      # Build for production
pnpm preview    # Preview production build locally
```

### Build Output

**Location:** `/dist`

**Contents:**
```
dist/
├── index.html              # Entry HTML
├── assets/
│   ├── index-[hash].js    # Main JS bundle
│   ├── index-[hash].css   # Main CSS bundle
│   └── [various chunks]   # Code-split chunks
└── [static assets]        # Images, fonts, etc.
```

**Optimization Features:**
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ CSS purging (Tailwind)
- ✅ Asset hashing
- ✅ Lazy loading (routes & images)

---

## 🌐 Routing Architecture

### Custom Routing System

**Implementation:**
- No `react-router-dom` dependency
- Custom navigation via `onNavigate` callbacks
- State-based page switching
- URL parameter support (e.g., `contact?service=m3c`)

**Navigation Flow:**
```
User clicks → onNavigate('pagename') → 
State update → Page component renders
```

**Service Preselection:**
```
Product Page → Contact → Preselected service
Home → Contact → No service selected
```

---

## 📱 Mobile Architecture

### Mobile-First Considerations

**Scroll Architecture:**
- Comprehensive mobile scroll reset
- Aggressive scroll position management
- Zero scroll restoration on navigation
- Documented in `/SCROLL_ARCHITECTURE_DIAGRAM.md`

**Responsive Breakpoints:**
```
sm: 640px   (Small devices)
md: 768px   (Tablets)
lg: 1024px  (Laptops)
xl: 1280px  (Desktops)
2xl: 1536px (Large screens)
```

**Mobile-Specific Features:**
- Chat widget fully responsive
- Sticky navigation optimized
- Touch-friendly buttons (min 48x48px)
- Horizontal scroll prevention
- Mobile-optimized forms

---

## 🔍 SEO Implementation

### Dynamic SEO

**Component:** `SEOHead` (`/src/app/components/shared/SEOHead.tsx`)

**Features:**
- Dynamic page titles
- Unique meta descriptions per page
- Open Graph tags
- Twitter Card tags
- Canonical URLs

**Example Usage:**
```tsx
<SEOHead
  title="M3C Quantum - Enterprise Email Solution"
  description="Advanced enterprise email with quantum encryption"
/>
```

### Sitemap Structure

**File:** `public/sitemap.xml` (to be created)

**Pages to Include:**
- All 29+ public pages
- Priority: 0.8-1.0
- Change frequency: weekly-monthly

### robots.txt

**File:** `public/robots.txt` (to be created)

```
User-agent: *
Allow: /
Disallow: /admin
Sitemap: https://netgains.com/sitemap.xml
```

---

## 🔒 Security Features

### Current Implementation

**XSS Protection:**
- React's built-in XSS prevention
- No `dangerouslySetInnerHTML` usage

**Form Validation:**
- Client-side validation
- Business email validation (rejects Gmail, Yahoo, etc.)
- Required field validation
- Real-time error feedback

**Dependency Security:**
```bash
# Check vulnerabilities
pnpm audit

# Current status: No critical vulnerabilities
```

### Security Headers (To Add on Deploy)

```
Content-Security-Policy: default-src 'self'
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

---

## 📊 Performance Targets

### Lighthouse Scores (Target)

```
Performance:    90+ (Desktop), 85+ (Mobile)
Accessibility:  95+
Best Practices: 95+
SEO:            95+
```

### Core Web Vitals (Target)

```
Largest Contentful Paint (LCP): < 2.5s
First Input Delay (FID):        < 100ms
Cumulative Layout Shift (CLS):  < 0.1
First Contentful Paint (FCP):   < 1.5s
Time to Interactive (TTI):      < 3s
```

### Bundle Size Analysis

**Current Estimated Size:**
```
Main JS bundle:  ~2-3 MB (before compression)
Main CSS:        ~100-200 KB
Total:           ~5-10 MB (with assets)
```

**After Gzip:**
```
Main JS:  ~500-800 KB
Main CSS: ~20-40 KB
```

---

## 🔄 Browser Support

### Minimum Supported Versions

**Desktop:**
```
Chrome:  90+
Firefox: 88+
Safari:  14+
Edge:    90+
```

**Mobile:**
```
iOS Safari:      14+
Chrome Mobile:   90+
Samsung Internet: 14+
```

### Polyfills

Not required - modern browsers only.

---

## 🌍 Deployment Targets

### Recommended Platforms

**Tier 1 (Recommended):**
1. Vercel
2. Netlify
3. Cloudflare Pages

**Tier 2 (Advanced):**
1. AWS S3 + CloudFront
2. Google Cloud Storage + CDN
3. Azure Static Web Apps

**Tier 3 (Traditional):**
1. Nginx (VPS)
2. Apache (Shared hosting)
3. Docker container

### Geographic Optimization

**Primary Region:** India (Mumbai/Bangalore)

**CDN Requirements:**
- Must have India PoP (Point of Presence)
- Target latency: <100ms in India
- Recommended: Cloudflare (best India coverage)

---

## 📦 Asset Management

### Images

**Import Scheme:**
```typescript
// Figma-imported images
import img from "@/assets/abc123.png";

// SVG vectors
import svgPaths from "../imports/svg-xyz";

// New images (use ImageWithFallback component)
import { ImageWithFallback } from './components/figma/ImageWithFallback';
```

**Optimization:**
- Lazy loading enabled
- Modern formats recommended (WebP, AVIF)
- Responsive images via `srcset` (future improvement)

### Fonts

**Location:** `/src/styles/fonts.css`

**Import Pattern:**
```css
/* All font imports go here ONLY */
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2');
}
```

---

## 🧪 Testing Requirements

### Manual Testing Checklist

**Functional:**
- All pages load
- Navigation works
- Forms validate
- Links work

**Visual:**
- No layout shifts
- Images load
- Responsive design
- Cross-browser

**Performance:**
- Lighthouse audit
- PageSpeed Insights
- WebPageTest
- Mobile performance

### Automated Testing (Future)

**Recommended Tools:**
```
E2E: Playwright or Cypress
Unit: Vitest or Jest
Visual: Percy or Chromatic
Performance: Lighthouse CI
```

---

## 📚 Documentation Index

**Available Documents:**

1. **DEPLOYMENT_REQUIREMENTS.md** - Comprehensive deployment guide
2. **QUICK_DEPLOYMENT_GUIDE.md** - 5-minute quick start
3. **PRE_DEPLOYMENT_CHECKLIST.md** - Go-live checklist
4. **TECHNICAL_SPECIFICATIONS.md** - This document

**Architecture Docs:**
- `/SCROLL_ARCHITECTURE_DIAGRAM.md`
- `/UNIFIED_SCROLL_ARCHITECTURE.md`
- `/BLOG_ARCHITECTURE_AUDIT.md`
- `/CONTACT_NAVIGATION_GUIDE.md`

**Feature Docs:**
- `/CURRENCY_SYSTEM_SUMMARY.md`
- `/TROVE_INTEGRATION_COMPLETE.md`
- `/DLP_MODULE_STRUCTURE.md`

---

## 🔗 External Dependencies

### CDN Resources

**None currently used.**

All dependencies bundled in build.

### Third-Party Services (Optional)

**Analytics:**
- Google Analytics 4
- Google Tag Manager

**Monitoring:**
- Sentry (error tracking)
- UptimeRobot (uptime monitoring)

**Performance:**
- Cloudflare (CDN + DDoS protection)
- Google PageSpeed Insights

---

## 🎯 Success Metrics

### Technical KPIs

```
Uptime:             99.9%
Page Load Time:     < 3s (India)
Lighthouse Score:   90+
Core Web Vitals:    All green
Security Score:     A+ (SSL Labs)
SEO Score:          95+
Mobile Score:       90+
```

### Business KPIs (Post-Launch)

```
Contact Form Submissions: Track monthly
Page Views:              Track by page
Bounce Rate:             < 40%
Average Session:         > 2 minutes
Mobile Traffic:          > 60%
```

---

## 🆘 Support & Maintenance

### Regular Maintenance Tasks

**Weekly:**
- Monitor uptime
- Check error logs
- Review analytics

**Monthly:**
- Update dependencies (`pnpm update`)
- Security audit (`pnpm audit`)
- Performance audit (Lighthouse)
- Backup verification

**Quarterly:**
- Major dependency updates
- Security review
- Performance optimization
- Content audit

---

## 📞 Technical Contacts

**Development Team:**
- Lead Developer: [Your Name]
- Frontend Team: [Team Email]
- DevOps: [DevOps Email]

**Infrastructure:**
- Hosting Provider: [Provider Name]
- Domain Registrar: [Registrar Name]
- CDN Provider: [CDN Name]

**Support:**
- Technical Support: dev@netgains.com
- Emergency Hotline: [Phone Number]

---

## 📝 Version History

| Version | Date       | Changes                          |
|---------|------------|----------------------------------|
| 1.0.0   | 2026-02-10 | Initial production release       |

---

## 🎓 Training Resources

**For Developers:**
- React Docs: https://react.dev/
- Vite Docs: https://vitejs.dev/
- Tailwind CSS v4: https://tailwindcss.com/

**For Deployment:**
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Cloudflare Pages: https://developers.cloudflare.com/pages/

**For SEO:**
- Google Search Console: https://search.google.com/search-console
- Schema.org: https://schema.org/

---

**Document Version:** 1.0.0  
**Last Updated:** February 10, 2026  
**Maintained By:** NetGains Development Team  
**Next Review:** Post-deployment +30 days
