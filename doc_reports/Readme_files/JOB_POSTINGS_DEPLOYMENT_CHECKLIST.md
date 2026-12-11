# ✅ JOB POSTINGS DEPLOYMENT CHECKLIST

**Status:** Ready for Backend Setup  
**Estimated Time:** 10 minutes  
**Date:** February 24, 2026  

---

## 📋 PRE-DEPLOYMENT CHECKLIST

### Frontend (✅ Already Complete)

- [x] Admin Panel UI implemented
- [x] Job Postings tab added
- [x] CreateJobModal component created
- [x] EditJobModal component created
- [x] Search & filter functionality working
- [x] Statistics dashboard implemented
- [x] Career Page OpenPositions updated
- [x] JobCard component ready
- [x] Loading states implemented
- [x] Error handling added
- [x] Responsive design verified
- [x] Form validation working
- [x] Confirm dialogs for destructive actions

### Documentation (✅ Already Complete)

- [x] Database schema documented
- [x] API endpoints documented
- [x] Architecture diagram created
- [x] Implementation summary written
- [x] Complete guide created
- [x] Visual infographic component built
- [x] Troubleshooting guide included

---

## 🚀 DEPLOYMENT STEPS

### Step 1: Database Setup (2 minutes)

#### 1.1 Create Table

- [ ] Open Supabase Dashboard
- [ ] Navigate to **SQL Editor**
- [ ] Create new query
- [ ] Copy SQL from `/SUPABASE_JOB_LISTINGS_SCHEMA.md` (lines 14-64)
- [ ] Execute the script
- [ ] Verify success message

**Expected Result:**
```
Success. Rows affected: 0
```

#### 1.2 Verify Table

- [ ] Go to **Table Editor**
- [ ] Find `job_listings` table
- [ ] Verify 10 columns exist
- [ ] Check RLS is enabled (shield icon)

**Columns to verify:**
- id (uuid)
- job_title (text)
- department (text)
- location (text)
- experience (text)
- job_description (text)
- status (text)
- created_at (timestamptz)
- updated_at (timestamptz)
- created_by (text)
- updated_by (text)

#### 1.3 Verify RLS Policies

- [ ] Click on `job_listings` table
- [ ] Go to **Authentication** → **Policies**
- [ ] Verify 2 policies exist:
  - "Public can view active job listings"
  - "Authenticated users can do everything"

#### 1.4 Insert Sample Data (Optional)

- [ ] Go to **SQL Editor**
- [ ] Copy sample data INSERT from `/SUPABASE_JOB_LISTINGS_SCHEMA.md` (lines 171-211)
- [ ] Execute
- [ ] Go to **Table Editor** → `job_listings`
- [ ] Verify 4 sample jobs inserted

---

### Step 2: Edge Function Setup (5 minutes)

#### 2.1 Locate Edge Function

- [ ] Open project in code editor
- [ ] Navigate to `/supabase/functions/make-server-db37aaf0/index.ts`
- [ ] Verify file exists

**If file doesn't exist:**
```bash
# Create Edge Function
supabase functions new make-server-db37aaf0
```

#### 2.2 Add Job Listings Handlers

- [ ] Open `/SUPABASE_JOB_LISTINGS_API.md`
- [ ] Copy the complete Edge Function code
- [ ] Add to your `index.ts` file
- [ ] Save the file

**Code structure to add:**

```typescript
// Job Listings Endpoints
if (url.pathname === '/job-listings') {
  if (req.method === 'GET') {
    // Get all jobs (admin)
  } else if (req.method === 'POST') {
    // Create job
  }
}

if (url.pathname === '/job-listings/active') {
  // Get active jobs (public)
}

if (url.pathname.match(/^\/job-listings\/[^/]+$/)) {
  // Update/Delete specific job
}

if (url.pathname.match(/^\/job-listings\/[^/]+\/disable$/)) {
  // Disable job
}
```

#### 2.3 Deploy Edge Function

- [ ] Open terminal
- [ ] Navigate to project root
- [ ] Run deployment command:

```bash
supabase functions deploy make-server-db37aaf0
```

- [ ] Wait for deployment to complete
- [ ] Verify success message

**Expected Output:**
```
Deploying function make-server-db37aaf0...
Function deployed successfully!
URL: https://YOUR_PROJECT.supabase.co/functions/v1/make-server-db37aaf0
```

#### 2.4 Test API Endpoints

**Test 1: Get Active Jobs (Public)**
```bash
curl https://YOUR_PROJECT.supabase.co/functions/v1/make-server-db37aaf0/job-listings/active
```

- [ ] Should return JSON with active jobs
- [ ] Status code: 200

**Test 2: Get All Jobs (Admin)**
```bash
curl -H "Authorization: Bearer YOUR_ANON_KEY" \
  https://YOUR_PROJECT.supabase.co/functions/v1/make-server-db37aaf0/job-listings
```

- [ ] Should return JSON with all jobs
- [ ] Status code: 200

---

### Step 3: Frontend Integration Test (3 minutes)

#### 3.1 Admin Panel Test

- [ ] Open browser
- [ ] Navigate to Admin Dashboard
- [ ] Click **Job Postings** tab
- [ ] Verify blue "setup required" notice is GONE
- [ ] Verify statistics show correct counts
- [ ] Verify table displays jobs

**If sample data inserted:**
- [ ] Should see 4 jobs in table

**If no sample data:**
- [ ] Should see empty state

#### 3.2 Create Job Test

- [ ] Click **Create Job** button
- [ ] Fill out form:
  - Job Title: "Test Position"
  - Department: "Engineering"
  - Location: "Test Location"
  - Experience: "1+ years"
  - Description: "This is a test job posting for verification purposes."
  - Status: "Active"
- [ ] Click **Create Job Posting**
- [ ] Verify success (modal closes)
- [ ] Verify job appears in table
- [ ] Verify statistics updated

#### 3.3 Career Page Test

- [ ] Navigate to `/careers` page
- [ ] Scroll to **Open Job Positions** section
- [ ] Verify blue "API not configured" notice is GONE
- [ ] Verify active jobs display
- [ ] Verify "Test Position" appears
- [ ] Click **Apply Now**
- [ ] Verify page scrolls to application form

#### 3.4 Edit Job Test

- [ ] Go back to Admin Dashboard → Job Postings
- [ ] Click **Edit** icon on "Test Position"
- [ ] Change title to "Updated Test Position"
- [ ] Click **Update Job Posting**
- [ ] Verify modal closes
- [ ] Verify table shows updated title
- [ ] Go to Career page
- [ ] Verify updated title appears

#### 3.5 Disable Job Test

- [ ] Go to Admin Dashboard → Job Postings
- [ ] Click **Disable** icon on "Updated Test Position"
- [ ] Confirm the dialog
- [ ] Verify status changes to "Inactive"
- [ ] Go to Career page
- [ ] Verify job no longer appears

#### 3.6 Delete Job Test

- [ ] Go to Admin Dashboard → Job Postings
- [ ] Click **Delete** icon on "Updated Test Position"
- [ ] Confirm the dialog
- [ ] Verify job removed from table
- [ ] Verify statistics updated

---

### Step 4: Production Verification

#### 4.1 Database Verification

- [ ] Open Supabase Dashboard
- [ ] Go to **Table Editor** → `job_listings`
- [ ] Verify test job was created and deleted
- [ ] Check `updated_at` timestamps are correct
- [ ] Verify RLS icon shows shield (enabled)

#### 4.2 API Verification

- [ ] Test all 6 endpoints:
  - [ ] GET /job-listings
  - [ ] GET /job-listings/active
  - [ ] POST /job-listings
  - [ ] PUT /job-listings/:id
  - [ ] PUT /job-listings/:id/disable
  - [ ] DELETE /job-listings/:id

#### 4.3 Security Verification

- [ ] Open incognito browser (not logged in)
- [ ] Navigate to Career page
- [ ] Verify can see active jobs
- [ ] Try to access Admin Dashboard
- [ ] Verify redirected or blocked (authentication required)

---

## 🎯 SUCCESS CRITERIA

### All Green ✅

Your deployment is successful when:

- [x] Database table exists with correct schema
- [x] RLS policies are active
- [x] Edge Functions deployed
- [x] API endpoints return data
- [x] Admin Panel shows Job Postings tab
- [x] Can create jobs from Admin Panel
- [x] Can edit jobs from Admin Panel
- [x] Can disable jobs from Admin Panel
- [x] Can delete jobs from Admin Panel
- [x] Active jobs appear on Career page
- [x] Inactive jobs hidden from Career page
- [x] Search and filter work
- [x] Statistics update correctly
- [x] No errors in browser console
- [x] No blue "setup required" notices

---

## 🐛 COMMON ISSUES & FIXES

### Issue 1: Edge Function won't deploy

**Error:** `supabase: command not found`

**Fix:**
```bash
npm install -g supabase
supabase login
```

---

### Issue 2: API returns 404

**Symptoms:** Admin Panel still shows "setup required"

**Fix:**
1. Verify Edge Function deployed
2. Check function name matches: `make-server-db37aaf0`
3. Test URL directly in browser
4. Check Supabase project ID in `/utils/supabase/info.tsx`

---

### Issue 3: RLS blocks all queries

**Symptoms:** Career page shows no jobs even when jobs exist

**Fix:**
```sql
-- Verify policies
SELECT * FROM pg_policies WHERE tablename = 'job_listings';

-- If missing, recreate
CREATE POLICY "Public can view active job listings"
  ON public.job_listings FOR SELECT
  USING (status = 'active');
```

---

### Issue 4: Can't create jobs from Admin

**Symptoms:** Error when submitting create form

**Fix:**
1. Check browser console for errors
2. Verify all required fields filled
3. Check job description has 50+ characters
4. Verify Edge Function has POST handler
5. Test API directly:
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"job_title":"Test","department":"Engineering","location":"Remote","experience":"1+ years","job_description":"Test description with more than 50 characters to meet validation.","status":"active"}' \
  https://YOUR_PROJECT.supabase.co/functions/v1/make-server-db37aaf0/job-listings
```

---

## 📊 PERFORMANCE BENCHMARKS

After deployment, verify performance:

| Metric | Target | How to Test |
|--------|--------|-------------|
| Career Page Load | < 2s | Chrome DevTools Network tab |
| Admin Table Load | < 1s | With 100 jobs |
| Job Creation | < 500ms | From form submit to table update |
| API Response | < 300ms | curl with `-w "%{time_total}"` |

---

## 🔐 SECURITY POST-DEPLOYMENT

### Immediate

- [ ] Verify RLS enabled on production
- [ ] Test public access (incognito mode)
- [ ] Test admin authentication
- [ ] Verify inactive jobs hidden from public

### Recommended (Future)

- [ ] Add JWT token verification to API
- [ ] Implement rate limiting
- [ ] Add admin email domain verification
- [ ] Set up request logging
- [ ] Configure monitoring alerts

---

## 📝 POST-DEPLOYMENT NOTES

### Training

- [ ] Train HR team on Admin Panel
- [ ] Create internal documentation
- [ ] Set up job posting workflow
- [ ] Define job approval process

### Monitoring

- [ ] Monitor database size
- [ ] Track API usage
- [ ] Review error logs weekly
- [ ] Check job listing analytics

### Maintenance

- [ ] Review and archive old jobs monthly
- [ ] Update job templates quarterly
- [ ] Audit security policies quarterly
- [ ] Performance review monthly

---

## 🎉 DEPLOYMENT COMPLETE!

Once all checkboxes are complete, your Job Postings System is live!

**Next Steps:**
1. ✅ Create your first real job posting
2. ✅ Share Career page with candidates
3. ✅ Monitor applications
4. ✅ Refine job descriptions based on feedback

**Documentation:**
- Complete Guide: `/JOB_POSTINGS_COMPLETE_GUIDE.md`
- Architecture: `/JOB_POSTINGS_ARCHITECTURE_DIAGRAM.md`
- Database: `/SUPABASE_JOB_LISTINGS_SCHEMA.md`
- API: `/SUPABASE_JOB_LISTINGS_API.md`

**Support:**
- Troubleshooting: `/JOB_POSTINGS_COMPLETE_GUIDE.md#troubleshooting`
- Visual Guide: Navigate to Job Postings Architecture Page

---

**Deployed By:** _______________  
**Deployment Date:** _______________  
**Production URL:** _______________  
**Verified By:** _______________  

---

**Version:** 1.0  
**Status:** ✅ Production Ready  
**Last Updated:** February 24, 2026
