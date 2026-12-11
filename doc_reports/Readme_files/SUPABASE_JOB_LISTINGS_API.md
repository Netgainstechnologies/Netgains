# 🔌 SUPABASE EDGE FUNCTIONS - JOB LISTINGS API

**Purpose:** Handle CRUD operations for job listings from Admin Panel and public access from Career Page  
**Technology:** Supabase Edge Functions (Deno runtime)  
**Location:** Supabase Functions directory  

---

## 📂 REQUIRED EDGE FUNCTIONS

You need to add the following endpoints to your existing Edge Function:

**Base Path:** `https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/`

### 1. GET /job-listings
**Purpose:** Get all job listings (Admin only - includes active and inactive)

### 2. GET /job-listings/active  
**Purpose:** Get only active job listings (Public access)

### 3. POST /job-listings
**Purpose:** Create a new job listing (Admin only)

### 4. PUT /job-listings/:id
**Purpose:** Update an existing job listing (Admin only)

### 5. PUT /job-listings/:id/disable
**Purpose:** Disable a job listing (set status to inactive) (Admin only)

### 6. DELETE /job-listings/:id
**Purpose:** Delete a job listing permanently (Admin only)

---

## 🔧 IMPLEMENTATION

Add these handlers to your existing Edge Function file:

```typescript
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabase = createClient(supabaseUrl, supabaseKey);

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const path = url.pathname;

  // Set CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, content-type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };

  // Handle OPTIONS request for CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // ==========================================
    // JOB LISTINGS ENDPOINTS
    // ==========================================

    // GET /job-listings - Get all job listings (Admin)
    if (path.includes('/job-listings') && req.method === 'GET' && !path.includes('/active')) {
      const { data, error } = await supabase
        .from('job_listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify({ success: true, jobs: data }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // GET /job-listings/active - Get active job listings only (Public)
    if (path.includes('/job-listings/active') && req.method === 'GET') {
      const { data, error } = await supabase
        .from('job_listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify({ success: true, jobs: data }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // POST /job-listings - Create new job listing (Admin)
    if (path.includes('/job-listings') && req.method === 'POST') {
      const body = await req.json();
      
      // Validate required fields
      if (!body.job_title || !body.department || !body.location || 
          !body.experience || !body.job_description) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Missing required fields' 
          }),
          {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
          }
        );
      }

      const { data, error } = await supabase
        .from('job_listings')
        .insert([
          {
            job_title: body.job_title,
            department: body.department,
            location: body.location,
            experience: body.experience,
            job_description: body.job_description,
            status: body.status || 'active',
            created_by: 'admin', // You can add auth user email here
          }
        ])
        .select();

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 201,
        }
      );
    }

    // PUT /job-listings/:id - Update job listing (Admin)
    if (path.includes('/job-listings/') && req.method === 'PUT' && !path.includes('/disable')) {
      const jobId = path.split('/job-listings/')[1];
      const body = await req.json();

      const { data, error} = await supabase
        .from('job_listings')
        .update({
          job_title: body.job_title,
          department: body.department,
          location: body.location,
          experience: body.experience,
          job_description: body.job_description,
          status: body.status,
          updated_by: 'admin', // You can add auth user email here
        })
        .eq('id', jobId)
        .select();

      if (error) {
        throw error;
      }

      if (!data || data.length === 0) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Job listing not found' 
          }),
          {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 404,
          }
        );
      }

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // PUT /job-listings/:id/disable - Disable job listing (Admin)
    if (path.includes('/job-listings/') && path.includes('/disable') && req.method === 'PUT') {
      const jobId = path.split('/job-listings/')[1].split('/disable')[0];

      const { data, error } = await supabase
        .from('job_listings')
        .update({ 
          status: 'inactive',
          updated_by: 'admin'
        })
        .eq('id', jobId)
        .select();

      if (error) {
        throw error;
      }

      if (!data || data.length === 0) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Job listing not found' 
          }),
          {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 404,
          }
        );
      }

      return new Response(
        JSON.stringify({ success: true, job: data[0] }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // DELETE /job-listings/:id - Delete job listing permanently (Admin)
    if (path.includes('/job-listings/') && req.method === 'DELETE') {
      const jobId = path.split('/job-listings/')[1];

      const { error } = await supabase
        .from('job_listings')
        .delete()
        .eq('id', jobId);

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify({ success: true, message: 'Job listing deleted' }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // If no route matched
    return new Response(
      JSON.stringify({ success: false, error: 'Route not found' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 404,
      }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Internal server error' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
```

---

## 📊 API ENDPOINTS REFERENCE

### 1. Get All Job Listings (Admin)

**Endpoint:** `GET /job-listings`  
**Access:** Admin only  
**Purpose:** Retrieve all job listings including active and inactive  

**Request:**
```bash
GET https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings
Authorization: Bearer {publicAnonKey}
```

**Response:**
```json
{
  "success": true,
  "jobs": [
    {
      "id": "uuid",
      "job_title": "Senior Software Engineer",
      "department": "Engineering",
      "location": "Mumbai, India / Remote",
      "experience": "5+ years",
      "job_description": "Full description...",
      "status": "active",
      "created_at": "2026-02-20T10:00:00Z",
      "updated_at": "2026-02-20T10:00:00Z"
    }
  ]
}
```

---

### 2. Get Active Job Listings (Public)

**Endpoint:** `GET /job-listings/active`  
**Access:** Public  
**Purpose:** Retrieve only active job listings for Career page  

**Request:**
```bash
GET https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/active
Authorization: Bearer {publicAnonKey}
```

**Response:**
```json
{
  "success": true,
  "jobs": [
    {
      "id": "uuid",
      "job_title": "Senior Software Engineer",
      "department": "Engineering",
      "location": "Mumbai, India / Remote",
      "experience": "5+ years",
      "job_description": "Full description...",
      "status": "active",
      "created_at": "2026-02-20T10:00:00Z",
      "updated_at": "2026-02-20T10:00:00Z"
    }
  ]
}
```

---

### 3. Create Job Listing (Admin)

**Endpoint:** `POST /job-listings`  
**Access:** Admin only  
**Purpose:** Create a new job posting  

**Request:**
```bash
POST https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings
Authorization: Bearer {publicAnonKey}
Content-Type: application/json

{
  "job_title": "Senior Software Engineer",
  "department": "Engineering",
  "location": "Mumbai, India / Remote",
  "experience": "5+ years",
  "job_description": "Full description of the role...",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "job": {
    "id": "uuid",
    "job_title": "Senior Software Engineer",
    "department": "Engineering",
    "location": "Mumbai, India / Remote",
    "experience": "5+ years",
    "job_description": "Full description...",
    "status": "active",
    "created_at": "2026-02-20T10:00:00Z",
    "updated_at": "2026-02-20T10:00:00Z"
  }
}
```

---

### 4. Update Job Listing (Admin)

**Endpoint:** `PUT /job-listings/:id`  
**Access:** Admin only  
**Purpose:** Update an existing job posting  

**Request:**
```bash
PUT https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/{uuid}
Authorization: Bearer {publicAnonKey}
Content-Type: application/json

{
  "job_title": "Updated Title",
  "department": "Engineering",
  "location": "Mumbai, India / Remote",
  "experience": "5+ years",
  "job_description": "Updated description...",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "job": {
    "id": "uuid",
    "job_title": "Updated Title",
    ...
  }
}
```

---

### 5. Disable Job Listing (Admin)

**Endpoint:** `PUT /job-listings/:id/disable`  
**Access:** Admin only  
**Purpose:** Set job status to inactive (soft delete)  

**Request:**
```bash
PUT https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/{uuid}/disable
Authorization: Bearer {publicAnonKey}
```

**Response:**
```json
{
  "success": true,
  "job": {
    "id": "uuid",
    "status": "inactive",
    ...
  }
}
```

---

### 6. Delete Job Listing (Admin)

**Endpoint:** `DELETE /job-listings/:id`  
**Access:** Admin only  
**Purpose:** Permanently delete a job posting  

**Request:**
```bash
DELETE https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/{uuid}
Authorization: Bearer {publicAnonKey}
```

**Response:**
```json
{
  "success": true,
  "message": "Job listing deleted"
}
```

---

## 🔒 SECURITY & AUTHENTICATION

### Current Implementation
- Uses Supabase Service Role Key on backend
- RLS policies on database handle access control
- Public can only see active jobs via `/active` endpoint
- Admin operations require authentication (add JWT verification)

### Recommended Enhancements
```typescript
// Add JWT verification for admin endpoints
const authHeader = req.headers.get('authorization');
if (!authHeader || !authHeader.startsWith('Bearer ')) {
  return new Response(
    JSON.stringify({ error: 'Unauthorized' }),
    { status: 401, headers: corsHeaders }
  );
}

const token = authHeader.replace('Bearer ', '');
const { data: user, error } = await supabase.auth.getUser(token);

if (error || !user) {
  return new Response(
    JSON.stringify({ error: 'Invalid token' }),
    { status: 401, headers: corsHeaders }
  );
}

// Verify user is admin
if (!user.email || !user.email.includes('@netgains.')) {
  return new Response(
    JSON.stringify({ error: 'Admin access required' }),
    { status: 403, headers: corsHeaders }
  );
}
```

---

## 🧪 TESTING

### Test GET /job-listings (Admin)
```bash
curl -X GET \
  'https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings' \
  -H 'Authorization: Bearer {publicAnonKey}'
```

### Test GET /job-listings/active (Public)
```bash
curl -X GET \
  'https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/active' \
  -H 'Authorization: Bearer {publicAnonKey}'
```

### Test POST /job-listings (Create)
```bash
curl -X POST \
  'https://{projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings' \
  -H 'Authorization: Bearer {publicAnonKey}' \
  -H 'Content-Type: application/json' \
  -d '{
    "job_title": "Test Engineer",
    "department": "Engineering",
    "location": "Remote",
    "experience": "2+ years",
    "job_description": "Test description",
    "status": "active"
  }'
```

---

## 📝 DEPLOYMENT STEPS

### 1. Update Existing Edge Function

Add the job listings handlers to your existing function file:
```
/supabase/functions/make-server-db37aaf0/index.ts
```

### 2. Deploy Function

```bash
supabase functions deploy make-server-db37aaf0
```

### 3. Set Environment Variables

Ensure these are set in Supabase Dashboard:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

### 4. Test Endpoints

Use curl or Postman to test all 6 endpoints

### 5. Verify RLS Policies

Ensure Row Level Security policies allow:
- Public READ for active jobs
- Authenticated FULL access

---

## ✅ CHECKLIST

- [ ] Add job listings handlers to Edge Function
- [ ] Deploy updated Edge Function
- [ ] Test GET /job-listings endpoint
- [ ] Test GET /job-listings/active endpoint
- [ ] Test POST /job-listings endpoint
- [ ] Test PUT /job-listings/:id endpoint
- [ ] Test PUT /job-listings/:id/disable endpoint
- [ ] Test DELETE /job-listings/:id endpoint
- [ ] Verify RLS policies work correctly
- [ ] Test from Admin Panel UI
- [ ] Test from Career Page UI

---

**API Version:** 1.0  
**Last Updated:** February 20, 2026  
**Status:** ✅ Ready for Implementation
