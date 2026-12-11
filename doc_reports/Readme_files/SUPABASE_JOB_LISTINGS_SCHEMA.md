# 🗄️ SUPABASE DATABASE SCHEMA - JOB LISTINGS TABLE

**Table Name:** `job_listings`  
**Purpose:** Store job postings for the NetGains Career page  
**Access:** Admin Panel (Create, Read, Update, Disable) + Public (Read Active only)

---

## 📋 TABLE SCHEMA

### SQL Creation Script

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

-- Create index for faster queries on status
CREATE INDEX idx_job_listings_status ON public.job_listings(status);

-- Create index for faster queries on created_at
CREATE INDEX idx_job_listings_created_at ON public.job_listings(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access for ACTIVE jobs only
CREATE POLICY "Public can view active job listings"
  ON public.job_listings
  FOR SELECT
  USING (status = 'active');

-- Policy: Allow authenticated users (admin) full access
CREATE POLICY "Authenticated users can do everything"
  ON public.job_listings
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Add updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to auto-update updated_at
CREATE TRIGGER update_job_listings_updated_at
    BEFORE UPDATE ON public.job_listings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add helpful comment
COMMENT ON TABLE public.job_listings IS 'Stores job postings for the NetGains career page. Active jobs are publicly visible.';
```

---

## 📊 TABLE STRUCTURE

| Column Name | Data Type | Constraints | Description |
|------------|-----------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier for each job |
| `job_title` | TEXT | NOT NULL | Job position title (e.g., "Senior Software Engineer") |
| `department` | TEXT | NOT NULL | Department name (e.g., "Engineering", "Product") |
| `location` | TEXT | NOT NULL | Work location (e.g., "Mumbai, India / Remote") |
| `experience` | TEXT | NOT NULL | Experience requirement (e.g., "5+ years", "3-5 years") |
| `job_description` | TEXT | NOT NULL | Full job description and responsibilities |
| `status` | TEXT | NOT NULL, DEFAULT 'active', CHECK | Job status: 'active' or 'inactive' |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Timestamp when job was created |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Timestamp when job was last updated (auto-updated) |
| `created_by` | TEXT | NULL | Admin user who created the job (optional) |
| `updated_by` | TEXT | NULL | Admin user who last updated the job (optional) |

---

## 🔒 ROW LEVEL SECURITY (RLS) POLICIES

### Policy 1: Public Read Access (Active Jobs Only)
```sql
CREATE POLICY "Public can view active job listings"
  ON public.job_listings
  FOR SELECT
  USING (status = 'active');
```

**Description:**
- Allows unauthenticated users (website visitors) to view jobs
- Only jobs with `status = 'active'` are visible
- Inactive jobs are hidden from public view

**Used By:**
- Career Page "Open Positions" section
- Public job listing API endpoints

### Policy 2: Admin Full Access
```sql
CREATE POLICY "Authenticated users can do everything"
  ON public.job_listings
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');
```

**Description:**
- Allows authenticated admin users to perform all operations
- CREATE: Add new job postings
- READ: View all jobs (active and inactive)
- UPDATE: Edit job details and change status
- DELETE: Remove job postings

**Used By:**
- Admin Panel "Job Postings" tab
- Admin API endpoints

---

## 📌 INDEXES

### 1. Status Index
```sql
CREATE INDEX idx_job_listings_status ON public.job_listings(status);
```

**Purpose:** Speeds up queries filtering by status (active/inactive)

### 2. Created At Index
```sql
CREATE INDEX idx_job_listings_created_at ON public.job_listings(created_at DESC);
```

**Purpose:** Speeds up queries ordering by creation date (newest first)

---

## 🔄 AUTO-UPDATE TRIGGER

### Updated At Trigger
```sql
CREATE TRIGGER update_job_listings_updated_at
    BEFORE UPDATE ON public.job_listings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

**Behavior:**
- Automatically sets `updated_at` to current timestamp on every UPDATE
- No manual intervention required
- Ensures accurate modification tracking

---

## 📝 SAMPLE DATA

### Insert Sample Jobs (For Testing)

```sql
INSERT INTO public.job_listings (
  job_title,
  department,
  location,
  experience,
  job_description,
  status
) VALUES 
(
  'Senior Software Engineer',
  'Engineering',
  'Mumbai, India / Remote',
  '5+ years',
  'Lead development of scalable email infrastructure systems. Work with cutting-edge technologies and mentor junior developers in a collaborative environment.',
  'active'
),
(
  'DevOps Engineer',
  'Infrastructure',
  'Mumbai, India / Hybrid',
  '3-5 years',
  'Build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure high availability of our enterprise SaaS platforms.',
  'active'
),
(
  'Product Manager',
  'Product',
  'Mumbai, India',
  '4+ years',
  'Drive product strategy and roadmap for our email deliverability solutions. Work closely with engineering and customers to deliver impactful features.',
  'active'
),
(
  'UI/UX Designer',
  'Design',
  'Mumbai, India / Remote',
  '3+ years',
  'Create intuitive and delightful user experiences for our B2B SaaS products. Collaborate with product and engineering teams to bring designs to life.',
  'active'
);
```

---

## 🔍 COMMON QUERIES

### 1. Get All Active Jobs (Public API)
```sql
SELECT 
  id,
  job_title,
  department,
  location,
  experience,
  job_description,
  created_at
FROM public.job_listings
WHERE status = 'active'
ORDER BY created_at DESC;
```

### 2. Get All Jobs (Admin Panel)
```sql
SELECT 
  id,
  job_title,
  department,
  location,
  experience,
  job_description,
  status,
  created_at,
  updated_at
FROM public.job_listings
ORDER BY created_at DESC;
```

### 3. Get Single Job by ID
```sql
SELECT * 
FROM public.job_listings
WHERE id = 'uuid-here';
```

### 4. Create New Job
```sql
INSERT INTO public.job_listings (
  job_title,
  department,
  location,
  experience,
  job_description,
  status,
  created_by
) VALUES (
  'Job Title',
  'Department',
  'Location',
  'Experience',
  'Description',
  'active',
  'admin@netgains.com'
) RETURNING *;
```

### 5. Update Job
```sql
UPDATE public.job_listings
SET 
  job_title = 'Updated Title',
  department = 'Updated Department',
  location = 'Updated Location',
  experience = 'Updated Experience',
  job_description = 'Updated Description',
  status = 'active',
  updated_by = 'admin@netgains.com'
WHERE id = 'uuid-here'
RETURNING *;
```

### 6. Disable Job (Soft Delete)
```sql
UPDATE public.job_listings
SET 
  status = 'inactive',
  updated_by = 'admin@netgains.com'
WHERE id = 'uuid-here'
RETURNING *;
```

### 7. Delete Job (Hard Delete)
```sql
DELETE FROM public.job_listings
WHERE id = 'uuid-here';
```

### 8. Get Job Statistics
```sql
SELECT 
  COUNT(*) as total_jobs,
  COUNT(*) FILTER (WHERE status = 'active') as active_jobs,
  COUNT(*) FILTER (WHERE status = 'inactive') as inactive_jobs
FROM public.job_listings;
```

---

## 🔐 SECURITY CONSIDERATIONS

### ✅ Implemented Security Measures

1. **Row Level Security (RLS)**
   - Enabled on the table
   - Public can only see active jobs
   - Admin can see and modify all jobs

2. **Status Constraint**
   - CHECK constraint ensures status is only 'active' or 'inactive'
   - Prevents invalid status values

3. **Required Fields**
   - All essential fields marked as NOT NULL
   - Prevents incomplete job postings

4. **UUID Primary Key**
   - Non-sequential IDs prevent enumeration attacks
   - Harder to guess than auto-incrementing integers

### 🔒 Recommended Additional Security

1. **Admin Authentication**
   - Verify admin user before allowing modifications
   - Use Supabase Auth or custom authentication

2. **Input Validation**
   - Sanitize all user inputs on the frontend and backend
   - Prevent XSS and SQL injection

3. **Rate Limiting**
   - Limit API requests to prevent abuse
   - Implement on Edge Functions

4. **Audit Logging**
   - Track who created/updated each job
   - Use `created_by` and `updated_by` fields

---

## 📊 DATA VALIDATION RULES

### Job Title
- **Type:** String
- **Required:** Yes
- **Min Length:** 3 characters
- **Max Length:** 200 characters
- **Example:** "Senior Software Engineer"

### Department
- **Type:** String
- **Required:** Yes
- **Min Length:** 2 characters
- **Max Length:** 100 characters
- **Suggested Values:** Engineering, Product, Design, Infrastructure, Sales, Marketing
- **Example:** "Engineering"

### Location
- **Type:** String
- **Required:** Yes
- **Min Length:** 3 characters
- **Max Length:** 200 characters
- **Format:** "City, Country" or "City, Country / Remote"
- **Example:** "Mumbai, India / Remote"

### Experience
- **Type:** String
- **Required:** Yes
- **Min Length:** 2 characters
- **Max Length:** 50 characters
- **Format:** "X+ years" or "X-Y years" or "Entry Level"
- **Example:** "5+ years"

### Job Description
- **Type:** Text
- **Required:** Yes
- **Min Length:** 50 characters
- **Max Length:** 5000 characters
- **Format:** Plain text or simple HTML
- **Example:** "Lead development of scalable email infrastructure..."

### Status
- **Type:** Enum (String)
- **Required:** Yes
- **Allowed Values:** 'active', 'inactive'
- **Default:** 'active'

---

## 🔄 DATA MIGRATION

### Migrating from Static Data

If you have existing static job listings in the code, use this migration script:

```javascript
// migration-script.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const staticJobs = [
  {
    job_title: "Senior Software Engineer",
    department: "Engineering",
    location: "Mumbai, India / Remote",
    experience: "5+ years",
    job_description: "Lead development of scalable email infrastructure systems...",
    status: "active"
  },
  // ... more jobs
];

async function migrateJobs() {
  const { data, error } = await supabase
    .from('job_listings')
    .insert(staticJobs);

  if (error) {
    console.error('Migration failed:', error);
  } else {
    console.log('Successfully migrated jobs:', data);
  }
}

migrateJobs();
```

---

## 📈 PERFORMANCE OPTIMIZATION

### Recommended Practices

1. **Use Indexes**
   - Already created on `status` and `created_at`
   - Add more indexes if filtering by other fields

2. **Limit Results**
   - Use LIMIT and OFFSET for pagination
   - Don't fetch all jobs at once

3. **Select Specific Columns**
   - Only fetch columns you need
   - Reduces data transfer and improves speed

4. **Cache Active Jobs**
   - Cache public job listings on the frontend
   - Refresh every 5-10 minutes

5. **Enable Supabase Realtime (Optional)**
   - Get instant updates when jobs change
   - Good for admin panel to show live changes

---

## 🧪 TESTING CHECKLIST

### Database Setup
- [ ] Run CREATE TABLE script
- [ ] Enable Row Level Security
- [ ] Create RLS policies
- [ ] Create indexes
- [ ] Create trigger for updated_at
- [ ] Insert sample data

### RLS Policy Testing
- [ ] Public user can see active jobs
- [ ] Public user cannot see inactive jobs
- [ ] Public user cannot create/update/delete jobs
- [ ] Authenticated admin can see all jobs
- [ ] Authenticated admin can create jobs
- [ ] Authenticated admin can update jobs
- [ ] Authenticated admin can delete jobs

### Trigger Testing
- [ ] Update a job and verify updated_at changes
- [ ] Create a job and verify created_at is set
- [ ] updated_at should be equal to created_at for new jobs

### Data Integrity
- [ ] Try inserting job with invalid status (should fail)
- [ ] Try inserting job without required fields (should fail)
- [ ] Try inserting job with valid data (should succeed)

---

## 🚀 DEPLOYMENT STEPS

### Step 1: Create Table in Supabase
1. Go to Supabase Dashboard
2. Navigate to SQL Editor
3. Paste the CREATE TABLE script above
4. Execute the script
5. Verify table appears in Table Editor

### Step 2: Set Up RLS Policies
1. In Table Editor, click on "job_listings" table
2. Go to "Authentication" tab
3. Verify RLS is enabled
4. Check that policies are created

### Step 3: Insert Sample Data
1. Use SQL Editor or Table Editor
2. Insert 4 sample job postings
3. Verify data appears correctly

### Step 4: Test Queries
1. Run SELECT queries in SQL Editor
2. Verify public policy works (status = 'active')
3. Verify admin policy works (all jobs)

### Step 5: Connect to Application
1. Update Supabase client in your app
2. Create API functions for CRUD operations
3. Connect Admin Panel to database
4. Connect Career Page to database

---

## 📞 SUPPORT & TROUBLESHOOTING

### Common Issues

**Issue:** RLS blocks all queries  
**Solution:** Ensure RLS policies are created correctly. Check auth.role() matches your authentication setup.

**Issue:** updated_at not updating automatically  
**Solution:** Verify trigger is created and function exists. Check trigger is attached to table.

**Issue:** Cannot insert jobs  
**Solution:** Check all required fields are provided. Verify status value is 'active' or 'inactive'.

**Issue:** Public users see inactive jobs  
**Solution:** Verify RLS policy for public users includes WHERE status = 'active'.

---

## 📚 REFERENCES

- [Supabase RLS Documentation](https://supabase.com/docs/guides/auth/row-level-security)
- [PostgreSQL Triggers](https://www.postgresql.org/docs/current/sql-createtrigger.html)
- [PostgreSQL Indexes](https://www.postgresql.org/docs/current/indexes.html)

---

**Database Schema Version:** 1.0  
**Last Updated:** February 20, 2026  
**Status:** ✅ Production Ready
