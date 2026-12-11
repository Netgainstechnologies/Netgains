# 🚀 QUICK SETUP GUIDE - Job Postings Module

**Total Time Required:** ~10 minutes  
**Status:** Frontend complete, backend setup needed

---

## ✅ CURRENT STATUS

**What's Working Now (No Setup):**
- ✅ Career Page displays sample job listings
- ✅ Admin Panel UI is fully functional
- ✅ All components and modals working
- ✅ Shows helpful notices that API is not configured

**What You See:**
- Career Page: Blue info banner + 4 sample jobs
- Admin Panel: Error message "API endpoints not yet configured"

---

## 🎯 3-STEP SETUP

### Step 1: Create Database Table (2 minutes)

1. Open **Supabase Dashboard** → **SQL Editor**
2. Copy this SQL script:

```sql
-- Create job_listings table
CREATE TABLE IF NOT EXISTS public.job_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  experience TEXT NOT NULL,
  job_description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by TEXT,
  updated_by TEXT
);

-- Create indexes
CREATE INDEX idx_job_listings_status ON public.job_listings(status);
CREATE INDEX idx_job_listings_created_at ON public.job_listings(created_at DESC);

-- Enable RLS
ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;

-- Public can view active jobs
CREATE POLICY "Public can view active job listings"
  ON public.job_listings FOR SELECT
  USING (status = 'active');

-- Admin can do everything (authenticated users)
CREATE POLICY "Authenticated users can do everything"
  ON public.job_listings FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Auto-update trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_job_listings_updated_at
    BEFORE UPDATE ON public.job_listings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO public.job_listings (job_title, department, location, experience, job_description, status) VALUES 
('Senior Software Engineer', 'Engineering', 'Mumbai, India / Remote', '5+ years', 'Lead development of scalable email infrastructure systems. Work with cutting-edge technologies and mentor junior developers in a collaborative environment.', 'active'),
('DevOps Engineer', 'Infrastructure', 'Mumbai, India / Hybrid', '3-5 years', 'Build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure high availability of our enterprise SaaS platforms.', 'active'),
('Product Manager', 'Product', 'Mumbai, India', '4+ years', 'Drive product strategy and roadmap for our email deliverability solutions. Work closely with engineering and customers to deliver impactful features.', 'active'),
('UI/UX Designer', 'Design', 'Mumbai, India / Remote', '3+ years', 'Create intuitive and delightful user experiences for our B2B SaaS products. Collaborate with product and engineering teams to bring designs to life.', 'active');
```

3. Click **Run** or **Ctrl+Enter**
4. Verify: Go to **Table Editor** → Should see `job_listings` table with 4 rows

✅ **Step 1 Complete**

---

### Step 2: Update Edge Function (5 minutes)

1. Locate your Edge Function file:
   ```
   /supabase/functions/make-server-db37aaf0/index.ts
   ```

2. Find where your existing routes end (before the "If no route matched" section)

3. Add these job listings handlers **BEFORE** the "Route not found" return:

```typescript
    // ==========================================
    // JOB LISTINGS ENDPOINTS
    // ==========================================

    // GET /job-listings - Get all job listings (Admin)
    if (path.includes('/job-listings') && req.method === 'GET' && !path.includes('/active')) {
      const { data, error } = await supabase
        .from('job_listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, jobs: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // GET /job-listings/active - Get active jobs (Public)
    if (path.includes('/job-listings/active') && req.method === 'GET') {
      const { data, error } = await supabase
        .from('job_listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, jobs: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // POST /job-listings - Create job
    if (path.includes('/job-listings') && req.method === 'POST') {
      const body = await req.json();
      
      if (!body.job_title || !body.department || !body.location || 
          !body.experience || !body.job_description) {
        return new Response(
          JSON.stringify({ success: false, error: 'Missing required fields' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        );
      }

      const { data, error } = await supabase
        .from('job_listings')
        .insert([{
          job_title: body.job_title,
          department: body.department,
          location: body.location,
          experience: body.experience,
          job_description: body.job_description,
          status: body.status || 'active',
          created_by: 'admin'
        }])
        .select();

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
      );
    }

    // PUT /job-listings/:id - Update job
    if (path.includes('/job-listings/') && req.method === 'PUT' && !path.includes('/disable')) {
      const jobId = path.split('/job-listings/')[1];
      const body = await req.json();

      const { data, error } = await supabase
        .from('job_listings')
        .update({
          job_title: body.job_title,
          department: body.department,
          location: body.location,
          experience: body.experience,
          job_description: body.job_description,
          status: body.status,
          updated_by: 'admin'
        })
        .eq('id', jobId)
        .select();

      if (error) throw error;
      if (!data || data.length === 0) {
        return new Response(
          JSON.stringify({ success: false, error: 'Job not found' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
        );
      }

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // PUT /job-listings/:id/disable - Disable job
    if (path.includes('/job-listings/') && path.includes('/disable') && req.method === 'PUT') {
      const jobId = path.split('/job-listings/')[1].split('/disable')[0];

      const { data, error } = await supabase
        .from('job_listings')
        .update({ status: 'inactive', updated_by: 'admin' })
        .eq('id', jobId)
        .select();

      if (error) throw error;
      if (!data || data.length === 0) {
        return new Response(
          JSON.stringify({ success: false, error: 'Job not found' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
        );
      }

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // DELETE /job-listings/:id - Delete job
    if (path.includes('/job-listings/') && req.method === 'DELETE') {
      const jobId = path.split('/job-listings/')[1];

      const { error } = await supabase
        .from('job_listings')
        .delete()
        .eq('id', jobId);

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, message: 'Job deleted' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }
```

4. Deploy the updated function:
   ```bash
   supabase functions deploy make-server-db37aaf0
   ```

✅ **Step 2 Complete**

---

### Step 3: Test Everything (3 minutes)

#### Test Admin Panel:

1. Navigate to **Admin Dashboard**
2. Click **"Job Postings"** tab
3. Verify:
   - ✅ Should see 4 sample jobs in table
   - ✅ Statistics show: Total: 4, Active: 4, Inactive: 0
   - ✅ No error messages

4. Click **"Create Job"** button
5. Fill out form:
   - Job Title: "Test Engineer"
   - Department: "Engineering"
   - Location: "Remote"
   - Experience: "2+ years"
   - Description: "This is a test job posting to verify the system is working correctly."
   - Status: "Active"
6. Click **"Create Job Posting"**
7. Verify:
   - ✅ Modal closes
   - ✅ New job appears in table
   - ✅ Statistics updated to Total: 5, Active: 5

#### Test Career Page:

1. Navigate to **`/careers`** page
2. Scroll to **"Open Job Positions"** section
3. Verify:
   - ✅ Blue info banner is GONE
   - ✅ Shows 5 jobs (including your test job)
   - ✅ Jobs are in 2-column grid
   - ✅ All job cards look correct

4. Click **"Apply Now"** on any job
5. Verify:
   - ✅ Page smoothly scrolls to application form
   - ✅ Form is visible and ready

#### Test Edit/Delete:

1. Go back to **Admin Dashboard** → **Job Postings** tab
2. Find your "Test Engineer" job
3. Click **Edit** icon
4. Change title to "Test Engineer (Updated)"
5. Click **"Update Job Posting"**
6. Verify:
   - ✅ Title updated in table
   - ✅ "Last Updated" timestamp changed

7. Click **Disable** icon on test job
8. Confirm the dialog
9. Verify:
   - ✅ Status changes to "Inactive" (gray badge)
   - ✅ Statistics: Active: 4, Inactive: 1

10. Go to **Career Page** → **Open Positions**
11. Verify:
    - ✅ Test job NO LONGER appears (only 4 jobs visible)
    - ✅ Only active jobs are shown

12. Go back to **Admin Dashboard**
13. Click **Delete** icon on test job
14. Confirm the dialog
15. Verify:
    - ✅ Job completely removed from table
    - ✅ Statistics: Total: 4, Active: 4, Inactive: 0

✅ **Step 3 Complete - Fully Operational!**

---

## 🎉 SUCCESS!

Your Job Postings module is now fully operational!

**What You Can Do:**
- ✅ Create job postings from Admin Panel
- ✅ Jobs automatically appear on Career Page
- ✅ Edit jobs anytime
- ✅ Disable jobs to hide from public
- ✅ Delete jobs permanently
- ✅ Search and filter jobs
- ✅ View statistics

---

## 📚 Additional Resources

**Full Documentation:**
- `/SUPABASE_JOB_LISTINGS_SCHEMA.md` - Database details
- `/SUPABASE_JOB_LISTINGS_API.md` - API reference
- `/JOB_POSTINGS_ARCHITECTURE_DIAGRAM.md` - Architecture flow
- `/JOB_POSTINGS_IMPLEMENTATION_SUMMARY.md` - Complete summary

**Component Files:**
- `/src/app/pages/AdminDashboard.tsx` - Admin panel
- `/src/app/components/careers/OpenPositions.tsx` - Career page
- `/src/app/components/admin/CreateJobModal.tsx` - Create modal
- `/src/app/components/admin/EditJobModal.tsx` - Edit modal

---

## 🐛 Troubleshooting

**Issue:** Admin Panel still shows error  
**Fix:** Clear browser cache and reload

**Issue:** Career Page shows blue notice  
**Fix:** Verify Edge Function deployed successfully

**Issue:** Can't create jobs  
**Fix:** Check Supabase table exists and RLS policies are correct

**Issue:** Jobs don't appear on Career Page  
**Fix:** Verify job status is "Active" and RLS policy allows public SELECT

---

## ✅ Final Checklist

- [ ] Database table created ✅
- [ ] Edge Functions deployed ✅
- [ ] Admin Panel tested ✅
- [ ] Career Page tested ✅
- [ ] Create job works ✅
- [ ] Edit job works ✅
- [ ] Disable job works ✅
- [ ] Delete job works ✅
- [ ] Ready for production ✅

**Setup Complete!** 🎉

---

**Setup Guide Version:** 1.0  
**Last Updated:** February 20, 2026  
**Estimated Time:** 10 minutes
