# NetGains B2B SaaS Website - Deployment Requirements

**Last Updated:** February 10, 2026  
**Version:** 1.0.0  
**Project:** NetGains Technologies Enterprise Website

---

## 📋 Table of Contents

1. [Technology Stack](#technology-stack)
2. [System Requirements](#system-requirements)
3. [Build Requirements](#build-requirements)
4. [Deployment Options](#deployment-options)
5. [Environment Configuration](#environment-configuration)
6. [Domain & DNS Setup](#domain--dns-setup)
7. [SSL/TLS Certificate](#ssltls-certificate)
8. [Performance Optimization](#performance-optimization)
9. [SEO Configuration](#seo-configuration)
10. [Security Considerations](#security-considerations)
11. [Monitoring & Analytics](#monitoring--analytics)
12. [Backup & Recovery](#backup--recovery)
13. [Post-Deployment Checklist](#post-deployment-checklist)

---

## 🛠️ Technology Stack

### Core Framework
- **React:** 18.3.1
- **TypeScript:** Yes (via Vite)
- **Build Tool:** Vite 6.3.5
- **CSS Framework:** Tailwind CSS 4.1.12

### Key Dependencies
- **React Router:** Custom client-side routing (no react-router-dom)
- **Animation:** Motion (Framer Motion successor) 12.23.24
- **UI Components:** Radix UI (@radix-ui/react-*)
- **Icons:** Lucide React 0.487.0
- **Charts:** Recharts 2.15.2
- **Forms:** React Hook Form 7.55.0
- **SEO:** React Helmet Async 2.0.5
- **Material UI:** @mui/material 7.3.5 (specific components)

### Package Manager
- **Required:** PNPM (project uses pnpm overrides)
- **Alternative:** NPM or Yarn (may work but not tested)

---

## 💻 System Requirements

### Development Environment
```bash
Node.js: >= 18.0.0 (LTS recommended: 18.x or 20.x)
PNPM: >= 8.0.0 (latest recommended)
RAM: >= 4GB (8GB+ recommended for build)
Disk Space: >= 2GB for node_modules and build artifacts
```

### Production Server
```bash
Web Server: Nginx, Apache, or CDN (Cloudflare, Vercel, Netlify)
RAM: >= 512MB (for static hosting)
Storage: >= 1GB
Bandwidth: Unmetered recommended
```

---

## 🏗️ Build Requirements

### 1. Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd netgains-website

# Install dependencies using PNPM (recommended)
pnpm install

# OR using NPM
npm install

# OR using Yarn
yarn install
```

### 2. Build for Production

```bash
# Production build
pnpm run build

# OR
npm run build
```

**Build Output:**
- Location: `/dist` directory
- Contains: Optimized HTML, CSS, JS, and static assets
- Size: ~5-10MB (estimated)

### 3. Preview Build Locally

```bash
# Preview production build
pnpm preview

# OR use any static server
npx serve dist
```

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Zero Config)

**Why Vercel?**
- ✅ Automatic builds from Git
- ✅ Global CDN
- ✅ Free SSL certificates
- ✅ Instant cache invalidation
- ✅ Edge network (fast India region support)

**Steps:**
1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel`
4. Production: `vercel --prod`

**vercel.json Configuration:**
```json
{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### Option 2: Netlify

**Steps:**
1. Connect Git repository to Netlify
2. Build settings:
   - **Build command:** `pnpm run build` or `npm run build`
   - **Publish directory:** `dist`
3. Deploy

**netlify.toml Configuration:**
```toml
[build]
  command = "pnpm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### Option 3: Cloudflare Pages

**Steps:**
1. Connect repository to Cloudflare Pages
2. Build settings:
   - **Build command:** `pnpm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
3. Deploy

**_redirects file:**
```
/* /index.html 200
```

### Option 4: AWS S3 + CloudFront

**Steps:**
1. Build: `pnpm run build`
2. Create S3 bucket (e.g., `netgains-website`)
3. Enable static website hosting
4. Upload `dist/*` to S3
5. Create CloudFront distribution
6. Point to S3 bucket
7. Configure custom domain

**S3 Bucket Policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::netgains-website/*"
    }
  ]
}
```

### Option 5: Traditional Web Server (Nginx/Apache)

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name netgains.com www.netgains.com;

    root /var/www/netgains/dist;
    index index.html;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name netgains.com www.netgains.com;

    ssl_certificate /etc/ssl/certs/netgains.crt;
    ssl_certificate_key /etc/ssl/private/netgains.key;

    root /var/www/netgains/dist;
    index index.html;

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/xml text/javascript 
               application/x-javascript application/xml+rss 
               application/javascript application/json;
    gzip_min_length 1000;
}
```

**Apache Configuration (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

### Option 6: Docker Deployment

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build application
RUN pnpm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**Docker Compose:**
```yaml
version: '3.8'

services:
  netgains-web:
    build: .
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./ssl:/etc/nginx/ssl
    restart: unless-stopped
```

---

## ⚙️ Environment Configuration

### Environment Variables (Optional)

The application is currently a **pure frontend application** with no backend API calls or environment variables. However, for future use:

**Create `.env.production` file:**
```bash
# API Configuration (if needed in future)
VITE_API_URL=https://api.netgains.com
VITE_API_KEY=your_api_key_here

# Analytics (if needed)
VITE_GA_TRACKING_ID=UA-XXXXXXXXX-X
VITE_GTM_ID=GTM-XXXXXXX

# Feature Flags
VITE_ENABLE_CHAT_WIDGET=true
VITE_ENABLE_BLOG=true
```

**Access in code:**
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 🌐 Domain & DNS Setup

### DNS Records Required

**Primary Domain:** `netgains.com`

```dns
# A Records (if using custom server)
@ IN A 123.456.789.101
www IN A 123.456.789.101

# OR CNAME Records (if using CDN)
www IN CNAME netgains-website.vercel.app.

# MX Records (Email - already configured)
@ IN MX 10 mail.netgains.com.

# TXT Records (SPF, DKIM, DMARC - already configured)
@ IN TXT "v=spf1 include:_spf.netgains.com ~all"

# CAA Records (SSL Certificate Authority)
@ IN CAA 0 issue "letsencrypt.org"
@ IN CAA 0 issuewild "letsencrypt.org"
```

### Subdomain Configuration (if needed)

```dns
# Blog subdomain
blog IN CNAME netgains-website.vercel.app.

# API subdomain (future)
api IN A 123.456.789.102

# Admin dashboard
admin IN CNAME netgains-website.vercel.app.
```

---

## 🔒 SSL/TLS Certificate

### Option 1: Let's Encrypt (Free - Recommended)

**Using Certbot:**
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d netgains.com -d www.netgains.com

# Auto-renewal (cron job)
sudo certbot renew --dry-run
```

### Option 2: Cloudflare SSL (Free)

1. Add domain to Cloudflare
2. Enable "Full (strict)" SSL mode
3. Enable "Always Use HTTPS"
4. Enable "Automatic HTTPS Rewrites"

### Option 3: Commercial SSL

Purchase from:
- DigiCert
- GlobalSign
- Sectigo

Install on web server as per provider instructions.

---

## ⚡ Performance Optimization

### 1. Asset Optimization

**Already Implemented:**
- ✅ Vite's built-in code splitting
- ✅ Automatic tree shaking
- ✅ CSS purging (Tailwind)
- ✅ Image lazy loading
- ✅ Component lazy loading

**Additional Recommendations:**
```bash
# Install compression plugin
pnpm add -D vite-plugin-compression

# Update vite.config.ts
import viteCompression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br'
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-ui': ['@radix-ui/react-accordion', '@radix-ui/react-dialog'],
          'vendor-animation': ['motion'],
        }
      }
    }
  }
});
```

### 2. CDN Configuration

**Recommended CDNs for India:**
- Cloudflare (Best India presence)
- AWS CloudFront (Mumbai region)
- Fastly
- Akamai

**Cache Headers:**
```
HTML: Cache-Control: public, max-age=3600
CSS/JS: Cache-Control: public, max-age=31536000, immutable
Images: Cache-Control: public, max-age=31536000, immutable
```

### 3. Image Optimization

**Current Setup:**
- Uses `figma:asset` scheme for images
- Images imported from Figma

**Production Recommendations:**
```bash
# Convert to WebP/AVIF
# Install sharp
pnpm add -D sharp

# Create optimization script
node scripts/optimize-images.js
```

### 4. Lighthouse Score Targets

**Minimum Production Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

---

## 🔍 SEO Configuration

### 1. Meta Tags (Already Implemented)

**Current Setup:**
- ✅ Dynamic page titles via `SEOHead` component
- ✅ Meta descriptions
- ✅ Open Graph tags
- ✅ Twitter cards
- ✅ Canonical URLs

### 2. Sitemap Generation

**Create `public/sitemap.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://netgains.com/</loc>
    <lastmod>2026-02-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://netgains.com/m3c</loc>
    <lastmod>2026-02-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Add all 29 pages here -->
</urlset>
```

### 3. robots.txt

**Create `public/robots.txt`:**
```
User-agent: *
Allow: /

# Sitemap
Sitemap: https://netgains.com/sitemap.xml

# Disallow admin routes
User-agent: *
Disallow: /admin
Disallow: /dashboard

# Crawl-delay for aggressive bots
User-agent: *
Crawl-delay: 1
```

### 4. Google Search Console

1. Verify domain ownership
2. Submit sitemap: `https://netgains.com/sitemap.xml`
3. Monitor indexing status
4. Check Core Web Vitals

### 5. Structured Data (Schema.org)

**Add to each service page:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "NetGains Technologies",
  "url": "https://netgains.com",
  "logo": "https://netgains.com/logo.png",
  "description": "Enterprise B2B SaaS Solutions",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "507, Grand Edifice, Akurli Road",
    "addressLocality": "Mumbai",
    "addressRegion": "Maharashtra",
    "postalCode": "400101",
    "addressCountry": "IN"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-22-48966000",
    "contactType": "Sales",
    "email": "sales@netgainstechnologies.com"
  }
}
</script>
```

---

## 🛡️ Security Considerations

### 1. Security Headers

**Add to Nginx/Apache or use Helmet.js:**
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### 2. HTTPS Enforcement

**Always redirect HTTP to HTTPS:**
```nginx
server {
    listen 80;
    return 301 https://$host$request_uri;
}
```

### 3. Rate Limiting (Nginx)

```nginx
limit_req_zone $binary_remote_addr zone=general:10m rate=10r/s;
limit_req zone=general burst=20 nodelay;
```

### 4. DDoS Protection

**Options:**
- Cloudflare (Recommended)
- AWS Shield
- Akamai Kona Site Defender

### 5. Regular Updates

```bash
# Update dependencies monthly
pnpm update

# Check for vulnerabilities
pnpm audit

# Fix vulnerabilities
pnpm audit fix
```

---

## 📊 Monitoring & Analytics

### 1. Google Analytics 4

**Add to `index.html` (or use react-ga4):**
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. Error Tracking

**Sentry Integration:**
```bash
pnpm add @sentry/react

# In src/main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

### 3. Uptime Monitoring

**Services:**
- UptimeRobot (Free)
- Pingdom
- StatusCake
- AWS CloudWatch

**Monitor:**
- `https://netgains.com/` (200 status)
- Response time < 2s
- Check interval: 5 minutes

### 4. Performance Monitoring

**Tools:**
- Google PageSpeed Insights
- WebPageTest
- GTmetrix
- Lighthouse CI

---

## 💾 Backup & Recovery

### 1. Code Repository Backup

**GitHub/GitLab:**
- ✅ Primary repository
- ✅ Enable branch protection
- ✅ Require pull request reviews
- ✅ Enable status checks

**Backup Repository:**
- Create mirror on GitLab/Bitbucket
- Automated sync via cron

### 2. Static Asset Backup

**S3 Backup:**
```bash
# Sync dist to S3
aws s3 sync dist/ s3://netgains-backup/ --delete

# Schedule daily backup (cron)
0 2 * * * aws s3 sync /var/www/netgains/dist s3://netgains-backup/
```

### 3. Database Backup (if applicable in future)

**PostgreSQL:**
```bash
pg_dump -U postgres netgains_db > backup.sql
```

**MongoDB:**
```bash
mongodump --db netgains_db --out /backup/
```

---

## ✅ Post-Deployment Checklist

### Pre-Launch

- [ ] Run production build successfully (`pnpm run build`)
- [ ] Test build locally (`pnpm preview`)
- [ ] Check all 29+ pages load correctly
- [ ] Verify mobile responsiveness (iPhone, Android)
- [ ] Test all navigation flows
- [ ] Verify contact form (mock submission)
- [ ] Check all images load correctly
- [ ] Test chat widget on mobile
- [ ] Verify sticky navigation works
- [ ] Test breadcrumb navigation

### DNS & Domain

- [ ] Configure DNS records
- [ ] Verify DNS propagation (`nslookup netgains.com`)
- [ ] Set up SSL certificate
- [ ] Test HTTPS redirect
- [ ] Configure www redirect (www → non-www or vice versa)

### SEO & Analytics

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Install Google Analytics
- [ ] Install Google Tag Manager (optional)
- [ ] Verify robots.txt accessible
- [ ] Test structured data (Google Rich Results Test)
- [ ] Configure Search Console email alerts

### Performance

- [ ] Run Lighthouse audit (score 90+ on all metrics)
- [ ] Test PageSpeed Insights (mobile & desktop)
- [ ] Verify Gzip/Brotli compression enabled
- [ ] Check asset caching headers
- [ ] Test loading speed from India (target: <3s)
- [ ] Verify lazy loading works
- [ ] Test on 3G connection (Chrome DevTools)

### Security

- [ ] Enable HTTPS everywhere
- [ ] Configure security headers
- [ ] Test SSL configuration (SSL Labs)
- [ ] Enable HSTS header
- [ ] Configure CSP (Content Security Policy)
- [ ] Run security audit (`pnpm audit`)
- [ ] Test XSS protection
- [ ] Verify CORS configuration (if API exists)

### Monitoring

- [ ] Set up uptime monitoring
- [ ] Configure error tracking (Sentry)
- [ ] Set up performance monitoring
- [ ] Configure email alerts for downtime
- [ ] Test backup restoration process
- [ ] Document incident response plan

### Functionality Testing

**Test All Pages:**
- [ ] Landing Page (/)
- [ ] M3C Quantum (/m3c)
- [ ] OfficeConnect (/officeconnect)
- [ ] SmartHybrid (/smarthybrid)
- [ ] Google Workspace (/googleworkspace)
- [ ] Microsoft 365 (/microsoft365v2)
- [ ] SpamFence (/spamfence)
- [ ] WaFence (/wafence)
- [ ] DLP (/dlp)
- [ ] M3C Promo (/promo)
- [ ] DNSSync (/dnssync)
- [ ] Trove.365 (/trove365)
- [ ] FlexCloud (/flexcloud)
- [ ] eSigner.NET (/esigner)
- [ ] Email Architecture (/emailarchitecture)
- [ ] Blog (/blog)
- [ ] Contact (/contact)
- [ ] Solutions (/solutions)
- [ ] Careers (/careers)
- [ ] Sign In (/signin)
- [ ] Admin Dashboard (/admin)
- [ ] Privacy Policy (/privacypolicy)
- [ ] Terms of Service (/termsofservice)
- [ ] Cookie Policy (/cookiepolicy)

### Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Final Checks

- [ ] Verify favicon displays correctly
- [ ] Test email links (`mailto:`)
- [ ] Test phone links (`tel:`)
- [ ] Verify copyright year is correct (2025)
- [ ] Check all external links open in new tabs
- [ ] Test 404 error handling
- [ ] Verify meta descriptions are unique per page
- [ ] Test social media sharing (Open Graph)
- [ ] Verify all CTA buttons work
- [ ] Test form validation
- [ ] Check accessibility (WCAG 2.1 AA)

---

## 🆘 Troubleshooting

### Build Fails

**Error:** `Module not found`
```bash
# Clear cache and reinstall
rm -rf node_modules dist
pnpm install
pnpm run build
```

**Error:** `Out of memory`
```bash
# Increase Node memory
NODE_OPTIONS=--max_old_space_size=4096 pnpm run build
```

### White Screen After Deployment

**Issue:** Incorrect base path
```typescript
// vite.config.ts
export default defineConfig({
  base: '/', // Ensure this is correct
});
```

### 404 on Page Refresh

**Issue:** Server not configured for SPA
- Add rewrite rules (see deployment options above)
- All routes should serve `index.html`

### Slow Loading

**Check:**
1. CDN enabled?
2. Gzip/Brotli enabled?
3. Assets cached correctly?
4. Images optimized?
5. Code splitting working?

---

## 📞 Support Contacts

**Development Team:**
- Technical Lead: [Your Name]
- DevOps: [DevOps Contact]
- Email: dev@netgains.com

**Hosting Providers:**
- Vercel Support: support@vercel.com
- Netlify Support: support@netlify.com
- AWS Support: aws.amazon.com/support

**Domain Registrar:**
- [Your Domain Registrar]
- Support: [Contact Info]

---

## 📚 Additional Resources

### Documentation
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vercel Deployment](https://vercel.com/docs)

### Performance
- [Web.dev Performance](https://web.dev/performance/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

### SEO
- [Google Search Console](https://search.google.com/search-console)
- [Schema.org](https://schema.org/)
- [Google Analytics](https://analytics.google.com/)

---

## 🎯 Next Steps After Deployment

1. **Week 1:** Monitor uptime and performance closely
2. **Week 2:** Analyze user behavior via Analytics
3. **Month 1:** Review SEO rankings
4. **Month 2:** Conduct user testing and gather feedback
5. **Ongoing:** Monthly security updates and dependency patches

---

**Document Version:** 1.0.0  
**Last Updated:** February 10, 2026  
**Maintained By:** NetGains Development Team
