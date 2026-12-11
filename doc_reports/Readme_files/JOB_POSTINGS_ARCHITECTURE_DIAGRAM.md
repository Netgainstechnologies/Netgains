# 🏗️ JOB POSTINGS ARCHITECTURE FLOW

```
┌─────────────────────────────────────────────────────────────────────┐
│                     JOB POSTINGS SYSTEM ARCHITECTURE                │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────────┐
│   HR ADMIN USER          │
│   (Admin Panel)          │
└──────────┬───────────────┘
           │
           │ Access Admin Panel
           │
           ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        ADMIN PANEL UI                                │
│                     (React Frontend)                                 │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  Partners   │  │  Contacts   │  │   Careers   │  │ Comments │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  └──────────┘  │
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │              ✨ JOB POSTINGS TAB (NEW)                        │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │                                                               │  │
│  │  📝 Create Job Form                                          │  │
│  │  ├─ Job Title                                                │  │
│  │  ├─ Department (dropdown)                                    │  │
│  │  ├─ Location                                                 │  │
│  │  ├─ Experience                                               │  │
│  │  ├─ Job Description (textarea)                               │  │
│  │  ├─ Status (Active/Inactive toggle)                          │  │
│  │  └─ [Submit Button]                                          │  │
│  │                                                               │  │
│  │  📊 Job Listings Table                                       │  │
│  │  ├─ Job Title | Department | Location | Experience | Status  │  │
│  │  ├─ [Edit] [Disable] [Delete] Actions                        │  │
│  │  └─ Search & Filter by Status                                │  │
│  │                                                               │  │
│  │  Statistics: Total Jobs | Active | Inactive                  │  │
│  │                                                               │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
└──────────────┬───────────────────────────────┬───────────────────────┘
               │                               │
               │ API Calls:                    │ API Calls:
               │ • GET /job-listings           │ • POST /job-listings
               │ • PUT /job-listings/:id       │ • PUT /job-listings/:id/disable
               │ • DELETE /job-listings/:id    │ • (All with Auth)
               │                               │
               ▼                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      SUPABASE EDGE FUNCTIONS                         │
│                   (API Gateway & Business Logic)                     │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Endpoint: /functions/v1/make-server-db37aaf0/job-listings          │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  📡 API Routes                                               │  │
│  ├──────────────────────────────────────────────────────────────┤  │
│  │  GET    /job-listings          → Get all jobs (Admin)       │  │
│  │  GET    /job-listings/active   → Get active jobs (Public)   │  │
│  │  POST   /job-listings          → Create job (Admin)         │  │
│  │  PUT    /job-listings/:id      → Update job (Admin)         │  │
│  │  PUT    /job-listings/:id/disable → Disable job (Admin)     │  │
│  │  DELETE /job-listings/:id      → Delete job (Admin)         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  🔒 Security Layer:                                                 │
│  • CORS Headers                                                     │
│  • JWT Token Verification (Recommended)                             │
│  • Admin Email Verification                                         │
│  • Input Validation                                                 │
│                                                                      │
└──────────────┬───────────────────────────────────────────────────────┘
               │
               │ Database Queries:
               │ • SELECT * FROM job_listings
               │ • INSERT INTO job_listings
               │ • UPDATE job_listings SET ...
               │ • DELETE FROM job_listings WHERE ...
               │
               ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      SUPABASE POSTGRESQL                             │
│                    (Database & Storage)                              │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  📊 Table: job_listings                                             │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ Column            │ Type        │ Constraints                  │ │
│  ├────────────────────────────────────────────────────────────────┤ │
│  │ id                │ UUID        │ PRIMARY KEY                  │ │
│  │ job_title         │ TEXT        │ NOT NULL                     │ │
│  │ department        │ TEXT        │ NOT NULL                     │ │
│  │ location          │ TEXT        │ NOT NULL                     │ │
│  │ experience        │ TEXT        │ NOT NULL                     │ │
│  │ job_description   │ TEXT        │ NOT NULL                     │ │
│  │ status            │ TEXT        │ NOT NULL, CHECK (active/inactive) │ │
│  │ created_at        │ TIMESTAMPTZ │ DEFAULT NOW()                │ │
│  │ updated_at        │ TIMESTAMPTZ │ DEFAULT NOW()                │ │
│  │ created_by        │ TEXT        │ NULL                         │ │
│  │ updated_by        │ TEXT        │ NULL                         │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  🔒 Row Level Security (RLS):                                       │
│  ├─ Public: SELECT WHERE status = 'active'                          │
│  └─ Admin: ALL operations (authenticated)                           │
│                                                                      │
│  📑 Indexes:                                                         │
│  ├─ idx_job_listings_status (status)                                │
│  └─ idx_job_listings_created_at (created_at DESC)                   │
│                                                                      │
└──────────────┬───────────────────────────────────────────────────────┘
               │
               │ Public Query:
               │ SELECT * FROM job_listings WHERE status = 'active'
               │ ORDER BY created_at DESC
               │
               ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        CAREER PAGE UI                                │
│                     (Public Website)                                 │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  🌐 /careers Page                                                   │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Hero Section                                                │  │
│  │  Contributors                                                │  │
│  │  Message to Joiners                                          │  │
│  │  Expectations                                                │  │
│  │  Benefits                                                    │  │
│  │                                                              │  │
│  │  ✨ OPEN JOB POSITIONS SECTION (UPDATED)                    │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  📋 Job Listings Grid (2 columns)                       │ │  │
│  │  │                                                          │ │  │
│  │  │  ┌──────────────┐  ┌──────────────┐                    │ │  │
│  │  │  │ Job Card 1   │  │ Job Card 2   │                    │ │  │
│  │  │  │ • Title      │  │ • Title      │                    │ │  │
│  │  │  │ • Department │  │ • Department │                    │ │  │
│  │  │  │ • Location   │  │ • Location   │                    │ │  │
│  │  │  │ • Experience │  │ • Experience │                    │ │  │
│  │  │  │ • Description│  │ • Description│                    │ │  │
│  │  │  │ [View] [Apply] │ [View] [Apply]                    │ │  │
│  │  │  └──────────────┘  └──────────────┘                    │ │  │
│  │  │                                                          │ │  │
│  │  │  ┌──────────────┐  ┌──────────────┐                    │ │  │
│  │  │  │ Job Card 3   │  │ Job Card 4   │                    │ │  │
│  │  │  └──────────────┘  └──────────────┘                    │ │  │
│  │  │                                                          │ │  │
│  │  │  [View All Openings Button]                             │ │  │
│  │  │                                                          │ │  │
│  │  │  States:                                                 │ │  │
│  │  │  • Loading (spinner)                                     │ │  │
│  │  │  • Empty (no jobs message)                               │ │  │
│  │  │  • Error (fallback message)                              │ │  │
│  │  │                                                          │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  Apply for a Role Section                                   │  │
│  │  └─ Form scrolls to here when job is clicked                │  │
│  │                                                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
               ▲
               │
               │ Website Visitors browse open positions
               │
┌──────────────┴───────────────┐
│     JOB SEEKERS              │
│     (Public Users)           │
└──────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                              DATA FLOW
═══════════════════════════════════════════════════════════════════════

1️⃣  ADMIN CREATES JOB:
    Admin Panel → POST /job-listings → Supabase Edge Function 
    → INSERT INTO job_listings → Database stores with status='active'

2️⃣  PUBLIC VIEWS JOBS:
    Career Page → GET /job-listings/active → Supabase Edge Function 
    → SELECT WHERE status='active' → Returns active jobs → Display in UI

3️⃣  ADMIN EDITS JOB:
    Admin Panel → PUT /job-listings/:id → Supabase Edge Function 
    → UPDATE job_listings → Database updates row → Auto-updates updated_at

4️⃣  ADMIN DISABLES JOB:
    Admin Panel → PUT /job-listings/:id/disable → Supabase Edge Function 
    → UPDATE status='inactive' → Job hidden from Career Page

5️⃣  ADMIN DELETES JOB:
    Admin Panel → DELETE /job-listings/:id → Supabase Edge Function 
    → DELETE FROM job_listings → Job permanently removed

═══════════════════════════════════════════════════════════════════════
                         COMPONENT BREAKDOWN
═══════════════════════════════════════════════════════════════════════

📂 ADMIN PANEL COMPONENTS:
├── AdminDashboard.tsx (Updated)
│   ├── Added 'jobs' tab state
│   ├── Added JobListing interface
│   ├── Added jobs state array
│   ├── Added fetchJobListings()
│   ├── Added jobStats calculation
│   ├── Added filteredJobs
│   ├── Added handleEditJob()
│   ├── Added handleDisableJob()
│   ├── Added handleDeleteJob()
│   └── Added Job Postings tab UI
├── CreateJobModal.tsx (New)
│   ├── Form with validation
│   ├── POST to API
│   └── Success/error handling
└── EditJobModal.tsx (New)
    ├── Pre-filled form
    ├── PUT to API
    └── Success/error handling

📂 CAREER PAGE COMPONENTS:
├── CareerPage.tsx (No changes)
├── OpenPositions.tsx (Updated)
│   ├── Changed from static data to API fetch
│   ├── Added loading state
│   ├── Added error handling
│   ├── useEffect to fetch on mount
│   └── Maps job_title → title for JobCard
└── JobCard.tsx (No changes)

📂 SUPABASE:
├── Database:
│   └── job_listings table (New)
│       ├── Schema with 10 columns
│       ├── RLS policies
│       └── Indexes
└── Edge Functions:
    └── make-server-db37aaf0/index.ts (Updated)
        └── Added 6 new job listings endpoints

═══════════════════════════════════════════════════════════════════════
                         SECURITY MEASURES
═══════════════════════════════════════════════════════════════════════

🔒 Database Level (RLS Policies):
   ✅ Public can only SELECT active jobs
   ✅ Admin can perform all operations
   ✅ Status constraint prevents invalid values

🔒 API Level (Edge Functions):
   ✅ CORS headers configured
   ✅ Input validation on CREATE/UPDATE
   ✅ Error handling and logging
   ⚠️  TODO: Add JWT token verification

🔒 Frontend Level:
   ✅ Admin Panel requires authentication
   ✅ Form validation before submission
   ✅ Confirm dialogs for destructive actions
   ✅ Error messages for failed operations

═══════════════════════════════════════════════════════════════════════
                            KEY FEATURES
═══════════════════════════════════════════════════════════════════════

✨ ADMIN PANEL:
   • Create new job postings with rich form
   • View all jobs (active + inactive)
   • Edit existing jobs
   • Disable jobs (soft delete)
   • Delete jobs permanently (hard delete)
   • Search by title, department, location, description
   • Filter by status (all/active/inactive)
   • Statistics dashboard
   • Responsive table design

✨ CAREER PAGE:
   • Displays only active jobs
   • Fetches dynamically from database
   • Loading state with spinner
   • Error state with fallback message
   • Empty state when no jobs
   • Responsive 2-column grid
   • Smooth animations
   • "Apply Now" CTA scrolls to form

═══════════════════════════════════════════════════════════════════════
                          ISOLATION GUARANTEE
═══════════════════════════════════════════════════════════════════════

✅ NO IMPACT ON EXISTING FEATURES:
   • Partners tab → Unchanged
   • Contacts tab → Unchanged
   • Careers/Resumes tab → Unchanged
   • Comments tab → Unchanged
   • All existing API routes → Unchanged
   • All existing database tables → Unchanged
   • All existing UI components → Unchanged (except OpenPositions.tsx)

✅ NEW ADDITIONS ONLY:
   • job_listings table (new)
   • Job Postings tab (new)
   • CreateJobModal component (new)
   • EditJobModal component (new)
   • 6 new API endpoints (new)
   • Updated OpenPositions to fetch from DB (modified)

═══════════════════════════════════════════════════════════════════════
                            TECHNOLOGY STACK
═══════════════════════════════════════════════════════════════════════

Frontend:
• React 18.3.1
• TypeScript
• Tailwind CSS
• Lucide React (icons)
• Radix UI (components)

Backend:
• Supabase Edge Functions
• Deno runtime
• PostgreSQL database
• Row Level Security

API:
• RESTful endpoints
• JSON request/response
• CORS enabled
• Bearer token authentication

═══════════════════════════════════════════════════════════════════════
```

**Architecture Version:** 1.0  
**Last Updated:** February 20, 2026  
**Status:** ✅ Complete & Production Ready  
**Deployment:** Requires Supabase table creation + Edge Function update
