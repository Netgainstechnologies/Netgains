# NetGains URL Documentation

## Table of Contents
1. [Frontend Routes](#frontend-routes)
2. [Backend API Endpoints](#backend-api-endpoints)
3. [External Links](#external-links)
4. [Storage & Media URLs](#storage--media-urls)

---

## Frontend Routes

### Main Navigation Routes

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/` or `/home` | LandingPage | Homepage |
| `/solutions` | SolutionsPage | Solutions overview |
| `/about` | AboutPage | About NetGains |

### Service Pages

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/service/microsoft365` | Microsoft365V2Page | Microsoft 365 service |
| `/service/google-workspace` | GoogleWorkspacePage | Google Workspace service |
| `/service/officeconnect` | OfficeConnectPage | Office Connect service |
| `/service/smarthybrid` | SmartHybridPage | Smart Hybrid service |
| `/service/spamfence` | SpamFencePage | Spam Fence service |
| `/service/wafence` | WaFencePage | WA Fence service |
| `/service/data-loss-prevention` | DLPPage | Data Loss Prevention |
| `/service/esigner-net` | ESignerPage | E-Signer service |
| `/service/m3c-quantum` | M3CPage | M3C Quantum service |
| `/service/m3c-promo` | PromoPage | M3C Promo service |
| `/service/trove` | TrovePage | Trove service |
| `/service/trove-m365` | TroveM365Page | Trove M365 service |
| `/service/flexcloud-platform` | FlexCloudPage | FlexCloud Platform |
| `/service/dnssync` | DNSSyncPage | DNS Sync service |

### Resource Pages

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/resource/blog` | BlogPage | Blog listing & articles |
| `/resource/documentation` | DocumentationPage | Documentation center |
| `/resource/support-center` | SupportCenterPage | Support center |
| `/resource/email-architecture` | EmailArchitecturePage | Email architecture guide |
| `/resource/email-architecture-docs` | EmailArchitectureDocsPage | Email architecture docs |
| `/resource/quick-finder` | QuickFinderPage | Quick Finder tool |

### Legal & Policy Pages

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/privacypolicy` | PrivacyPolicyPage | Privacy Policy |
| `/termsofservice` | TermsOfServicePage | Terms of Service |
| `/cookiepolicy` | CookiePolicyPage | Cookie Policy |

### User Action Pages

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/careers` | CareerPage | Careers & job applications |
| `/contact` | ContactPage | Contact form |
| `/getstarted` | GetStartedPage | Get Started page |
| `/resellerpartner` | ResellerPartnerPage | Reseller Partner registration |
| `/pricingdemo` | PricingDemoPage | Pricing demo |

### Admin Pages

| URL Path | Page Component | Description |
|----------|---------------|-------------|
| `/admin` | AdminDashboard | Admin dashboard (3 tabs: Partners, Contacts, Careers) |
| `/debugpartner` | DebugPartnerPage | Partner debug page |

### Legacy/Alternative Routes

| URL Path | Redirects To | Notes |
|----------|-------------|-------|
| `/microsoft365` | `/service/microsoft365` | Alternate path |
| `/googleworkspace` | `/service/google-workspace` | Alternate path |
| `/officeconnect` | `/service/officeconnect` | Alternate path |
| `/smarthybrid` | `/service/smarthybrid` | Alternate path |
| `/spamfence` | `/service/spamfence` | Alternate path |
| `/wafence` | `/service/wafence` | Alternate path |
| `/dlp` | `/service/data-loss-prevention` | Alternate path |
| `/esigner` | `/service/esigner-net` | Alternate path |
| `/m3c` | `/service/m3c-quantum` | Alternate path |
| `/promo` | `/service/m3c-promo` | Alternate path |
| `/trove` | `/service/trove` | Alternate path |
| `/trovem365` | `/service/trove-m365` | Alternate path |
| `/flexcloud` | `/service/flexcloud-platform` | Alternate path |
| `/dnssync` | `/service/dnssync` | Alternate path |
| `/blog` | `/resource/blog` | Alternate path |
| `/documentation` | `/resource/documentation` | Alternate path |
| `/supportcenter` | `/resource/support-center` | Alternate path |
| `/emailarchitecture` | `/resource/email-architecture` | Alternate path |
| `/emailarchitecturedocs` | `/resource/email-architecture-docs` | Alternate path |
| `/quickfinder` | `/resource/quick-finder` | Alternate path |

---

## Backend API Endpoints

**Base URL**: `https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0`

### Partner Applications

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/partner-applications` | Submit new partner application |
| GET | `/partner-applications` | Get all partner applications (admin) |
| GET | `/partner-applications/:id` | Get single partner application by ID |
| PUT | `/partner-applications/:id` | Update partner application (status/remarks) |
| DELETE | `/partner-applications/:id` | Delete partner application |

### Contact Submissions

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/contact-submissions` | Submit new contact form |
| GET | `/contact-submissions` | Get all contact submissions (admin) |
| GET | `/contact-submissions/:id` | Get single contact submission by ID |
| PUT | `/contact-submissions/:id` | Update contact submission (status/remarks) |
| DELETE | `/contact-submissions/:id` | Delete contact submission |

### Career Applications

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/career-applications` | Submit new career application (with resume upload) |
| GET | `/career-applications` | Get all career applications (admin) |
| GET | `/career-applications/:id` | Get single career application by ID (includes signed resume URL) |
| PUT | `/career-applications/:id` | Update career application (status/remarks) |
| DELETE | `/career-applications/:id` | Delete career application (also deletes resume from storage) |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check endpoint |

### Storage Buckets

| Bucket Name | Purpose | Access |
|------------|---------|--------|
| `make-db37aaf0-resumes` | Store uploaded resume files | Private (signed URLs) |

---

## External Links

### LinkedIn Profile Links (Contributors)

| Name | LinkedIn URL |
|------|-------------|
| Amit Kumar | https://www.linkedin.com/in/amit-kumar-itprofile/ |
| Gajanan Gawde | https://www.linkedin.com/in/gajanan-gawade-00a0028/ |
| Mitesh Patel | https://www.linkedin.com/in/mitesh11/ |
| Mihir Shroff | https://www.linkedin.com/in/mihir-shroff-571b8576/ |
| Dhananjai Mishra | https://www.linkedin.com/in/dhananjaimishra/ |
| Mayur Parmar | https://www.linkedin.com/in/mayurparmar777/ |
| Abhijit Sargar | https://www.linkedin.com/in/abhijeet-sargar-4132381a/ |
| Prasad Poojari | https://www.linkedin.com/in/prasad-poojari-421b9a28/ |
| Pratik Amburle | https://www.linkedin.com/in/pratik-amburle/ |
| Jaikumar Vala | https://www.linkedin.com/in/jaykumar-vala-5b4aa74b/ |
| Jitendra Ingle | https://www.linkedin.com/in/jitendra-ingale/ |
| Santosh Nadar | https://www.linkedin.com/in/santosh-nadar-05b3ab17/ |

### External Service URLs

| Service | URL | Context |
|---------|-----|---------|
| Google Fonts | https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap | Font import in blog articles |
| Gmail Program Policies | https://mail.google.com/mail/help/intl/en/program_policies.html | Referenced in blog article |
| M3C Promo API | https://api.m3c.promo/v1/* | API documentation examples |

### Canonical URLs

| Page Type | Pattern |
|-----------|---------|
| Blog Articles | https://netgains.com/blog/{slug} |

---

## Storage & Media URLs

### Unsplash Images (via Figma API)

Used throughout the application for stock imagery. Examples:

- Blog default hero: `https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?...`
- Blog post default: `https://images.unsplash.com/photo-1683117927786-f146451082fb?...`
- Email monitoring dashboard: `https://images.unsplash.com/photo-1675627453084-505806a00406?...`
- Security compliance: `https://images.unsplash.com/photo-1740908900906-a51032597559?...`
- Network communication: `https://images.unsplash.com/photo-1582437816722-26030a6eb498?...`

### Blog Article Images

| Article | Image URL Pattern |
|---------|------------------|
| Email Infrastructure Guide | https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400 |
| Email Delivery Stack Comparison | https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400 |

---

## Notes

1. **Route Handling**: The application uses a custom client-side routing system (not React Router) based on state management with `currentPage` state variable.

2. **Blog Articles**: Blog articles use query parameters with slugs (e.g., `/blog?slug=article-name`) rather than path-based routing.

3. **Environment Variables**: Backend endpoints use `projectId` and `publicAnonKey` imported from `/utils/supabase/info`.

4. **Authentication**: All API requests to backend use Bearer token authentication with `publicAnonKey`.

5. **File Storage**: Resume files are stored in Supabase Storage bucket `make-db37aaf0-resumes` with signed URLs for secure access.

6. **CORS**: All backend endpoints respond with open CORS headers for development purposes.

---

**Last Updated**: February 13, 2026
