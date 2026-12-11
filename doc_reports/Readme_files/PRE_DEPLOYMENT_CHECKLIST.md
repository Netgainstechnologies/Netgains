# NetGains Website - Pre-Deployment Checklist

**Use this checklist before going live to production**

---

## 📦 Build & Dependencies

- [ ] All dependencies installed (`pnpm install` runs without errors)
- [ ] No security vulnerabilities (`pnpm audit` shows 0 high/critical)
- [ ] Production build successful (`pnpm run build` completes)
- [ ] Build output exists in `/dist` folder
- [ ] Preview build works locally (`pnpm preview`)
- [ ] No console errors in production build
- [ ] Bundle size reasonable (<5MB total)

---

## 🌐 All Pages Load Successfully

### Core Pages
- [ ] Landing Page (/)
- [ ] Contact (/contact)
- [ ] Sign In (/signin)
- [ ] Blog (/blog)
- [ ] Solutions (/solutions)
- [ ] Careers (/careers)

### Product Pages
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

### Documentation Pages
- [ ] Email Architecture (/emailarchitecture)
- [ ] Email Architecture Docs (/emailarchitecturedocs)
- [ ] Admin Dashboard (/admin)

### Legal Pages
- [ ] Privacy Policy (/privacypolicy)
- [ ] Terms of Service (/termsofservice)
- [ ] Cookie Policy (/cookiepolicy)

---

## 📱 Mobile Responsiveness

- [ ] All pages tested on iPhone (Safari)
- [ ] All pages tested on Android (Chrome)
- [ ] Sticky header works on mobile
- [ ] Chat widget responsive on mobile
- [ ] Forms usable on mobile
- [ ] Navigation menu works on mobile
- [ ] No horizontal scroll on any page
- [ ] Touch targets minimum 48x48px
- [ ] Text readable without zooming

---

## 🎨 Design & UI

- [ ] Favicon displays correctly
- [ ] All images load properly
- [ ] No broken image icons
- [ ] SVG icons render correctly
- [ ] Color scheme consistent (Zoho-inspired)
- [ ] No blue #0974B0 (all migrated to #0060b4)
- [ ] No rotation/tilt/spin effects
- [ ] Hover states work properly
- [ ] Loading states visible where needed
- [ ] Error states handled gracefully

---

## 🔗 Navigation & Links

- [ ] All internal links work
- [ ] All external links work
- [ ] External links open in new tab
- [ ] Breadcrumb navigation works
- [ ] Quick Finder navigation works
- [ ] Back buttons work correctly
- [ ] Contact links preselect correct service
- [ ] Email links work (`mailto:`)
- [ ] Phone links work (`tel:`)
- [ ] No 404 errors on any page

---

## 📝 Forms & Interactions

- [ ] Contact form validation works
- [ ] Email validation rejects personal emails (Gmail, Yahoo, etc.)
- [ ] Required fields marked with asterisk
- [ ] Error messages display correctly
- [ ] Success messages display correctly
- [ ] Form submission works (mock)
- [ ] Service preselection works from product pages
- [ ] localStorage cleared when navigating from home
- [ ] No duplicate form submissions

---

## 🔍 SEO Optimization

- [ ] Every page has unique `<title>` tag
- [ ] Every page has unique meta description
- [ ] Open Graph tags present on all pages
- [ ] Twitter Card tags present
- [ ] Canonical URLs configured
- [ ] `robots.txt` exists and allows crawling
- [ ] `sitemap.xml` exists with all pages
- [ ] Structured data (Schema.org) added
- [ ] Alt text on all images
- [ ] Heading hierarchy correct (h1 → h2 → h3)

---

## ⚡ Performance

- [ ] Lighthouse Performance score 90+ (desktop)
- [ ] Lighthouse Performance score 85+ (mobile)
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Cumulative Layout Shift < 0.1
- [ ] No render-blocking resources
- [ ] Code splitting enabled
- [ ] Lazy loading enabled for images
- [ ] Lazy loading enabled for routes
- [ ] Bundle size optimized

---

## 🔒 Security

- [ ] HTTPS configured (or will be on deployment)
- [ ] Security headers configured
- [ ] No hardcoded API keys
- [ ] No sensitive data in localStorage
- [ ] XSS protection enabled
- [ ] CSRF protection (if forms submit to API)
- [ ] Content Security Policy configured
- [ ] No mixed content warnings
- [ ] Dependencies have no critical vulnerabilities

---

## ♿ Accessibility

- [ ] Lighthouse Accessibility score 95+
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] ARIA labels on icon buttons
- [ ] Form labels properly associated
- [ ] Color contrast ratio 4.5:1 minimum
- [ ] Screen reader tested (NVDA/JAWS)
- [ ] No accessibility errors in axe DevTools
- [ ] Skip to main content link (if needed)

---

## 🌍 Cross-Browser Testing

### Desktop
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile
- [ ] Mobile Safari (iOS 14+)
- [ ] Chrome Mobile (Android 10+)
- [ ] Samsung Internet

---

## 📊 Analytics & Monitoring

- [ ] Google Analytics installed (optional)
- [ ] Google Tag Manager installed (optional)
- [ ] Error tracking configured (Sentry/optional)
- [ ] Uptime monitoring configured (optional)
- [ ] Performance monitoring configured (optional)

---

## 🌐 DNS & Domain

- [ ] Domain purchased/renewed
- [ ] DNS records configured
- [ ] DNS propagation verified (`nslookup netgains.com`)
- [ ] SSL certificate ready (or auto via CDN)
- [ ] www redirect configured
- [ ] Email MX records configured (existing)

---

## 🎯 Content Verification

- [ ] All text reviewed for typos
- [ ] Company information accurate
- [ ] Contact information correct
- [ ] Phone numbers clickable and correct
- [ ] Email addresses clickable and correct
- [ ] Address correct (507, Grand Edifice, Mumbai)
- [ ] Copyright year correct (2025)
- [ ] Terms of Service reviewed
- [ ] Privacy Policy reviewed
- [ ] Cookie Policy reviewed

---

## 🚀 Deployment Platform Ready

### If Using Vercel
- [ ] Vercel account created
- [ ] Git repository connected (or CLI ready)
- [ ] Build command: `pnpm run build`
- [ ] Output directory: `dist`
- [ ] Environment variables configured (if any)

### If Using Netlify
- [ ] Netlify account created
- [ ] Git repository connected (or drag-drop ready)
- [ ] Build command: `pnpm run build`
- [ ] Publish directory: `dist`
- [ ] Redirects configured (`_redirects` or `netlify.toml`)

### If Using Cloudflare Pages
- [ ] Cloudflare account created
- [ ] Git repository connected
- [ ] Build command: `pnpm run build`
- [ ] Build output: `dist`
- [ ] Custom domain ready

### If Using Custom Server
- [ ] Server provisioned (VPS/Dedicated)
- [ ] Nginx/Apache installed and configured
- [ ] Node.js installed (for build only)
- [ ] SSL certificate ready
- [ ] Firewall configured
- [ ] Backup strategy in place

---

## 📧 Email Configuration

- [ ] Contact form email recipient configured
- [ ] Email delivery service configured (if form sends emails)
- [ ] Email templates ready (if applicable)
- [ ] SPF/DKIM/DMARC records configured (existing)
- [ ] Test email sent successfully

---

## 🔄 Backup & Recovery

- [ ] Git repository has all latest code
- [ ] Build artifacts backed up
- [ ] Rollback procedure documented
- [ ] Recovery time objective defined
- [ ] Backup restoration tested

---

## 📚 Documentation

- [ ] README.md updated
- [ ] Deployment guide reviewed
- [ ] Architecture documented
- [ ] Environment variables documented
- [ ] API documentation (if applicable)
- [ ] Troubleshooting guide available

---

## 🎓 Team Readiness

- [ ] Development team briefed on deployment
- [ ] DevOps team ready for monitoring
- [ ] Support team trained on product pages
- [ ] Escalation procedures documented
- [ ] Post-deployment support scheduled

---

## ✅ Final Verification

### Before Going Live
- [ ] Stakeholder approval received
- [ ] Legal review completed (Terms/Privacy)
- [ ] Marketing team notified
- [ ] Social media assets ready
- [ ] Press release ready (if applicable)
- [ ] Launch date confirmed

### Test in Production-Like Environment
- [ ] Staging environment tested
- [ ] Load testing completed (if expecting high traffic)
- [ ] CDN caching verified
- [ ] Geographic performance tested (India)
- [ ] Failover tested (if applicable)

### Launch Readiness
- [ ] Maintenance page ready (if needed)
- [ ] Deployment window scheduled
- [ ] Rollback plan ready
- [ ] Monitoring dashboards open
- [ ] Team on standby for launch

---

## 🎉 Post-Deployment (Within 1 Hour)

- [ ] Verify homepage loads: `https://netgains.com`
- [ ] Test 5 critical pages
- [ ] Check mobile view
- [ ] Verify HTTPS works
- [ ] Check analytics tracking
- [ ] Monitor error logs
- [ ] Check server resources (CPU/RAM)
- [ ] Verify CDN caching working

---

## 📅 Post-Deployment (Within 24 Hours)

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Announce launch on social media
- [ ] Send launch email to stakeholders
- [ ] Monitor traffic patterns
- [ ] Review error logs
- [ ] Check performance metrics
- [ ] Gather initial user feedback

---

## 🐛 Known Issues to Fix (if any)

**List any known issues that won't block launch:**

1. _Issue 1:_ [Description]
2. _Issue 2:_ [Description]
3. _Issue 3:_ [Description]

---

## 📞 Emergency Contacts

**Technical Lead:** [Name] - [Email] - [Phone]  
**DevOps:** [Name] - [Email] - [Phone]  
**Project Manager:** [Name] - [Email] - [Phone]  
**Hosting Support:** [Provider] - [Support URL/Phone]  

---

## ✍️ Sign-Off

**Development Team:** _________________ Date: _______  
**QA Team:** _________________ Date: _______  
**Project Manager:** _________________ Date: _______  
**Stakeholder:** _________________ Date: _______  

---

**Document Version:** 1.0  
**Last Updated:** February 10, 2026  
**Next Review:** Post-deployment +7 days
