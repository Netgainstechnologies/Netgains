import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";
import { assertUatSupabaseUrl } from "./uat-url.mjs";

// REMOVED: Email sending now handled by external Node.js server
// import { sendContactFormEmails } from "./email-service.tsx";

const app = new Hono();

// Initialize Supabase client
const supabaseUrl = assertUatSupabaseUrl(Deno.env.get('SUPABASE_URL'));
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
if (!supabaseServiceKey) {
  throw new Error('SUPABASE_SERVICE_ROLE_KEY is required');
}
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Bucket name for resume storage
const RESUME_BUCKET = 'make-db37aaf0-resumes';
const EMAIL_ENROLLMENT = 'netgains-uat-email-v2';

// Initialize storage bucket on startup
async function initializeStorage() {
  try {
    console.log('Checking if resume storage bucket exists...');
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === RESUME_BUCKET);
    
    if (!bucketExists) {
      console.log('Creating resume storage bucket...');
      const { data, error } = await supabase.storage.createBucket(RESUME_BUCKET, {
        public: false, // Private bucket for security
        fileSizeLimit: 5242880, // 5MB limit
      });
      
      if (error) {
        console.error('Error creating bucket:', error);
      } else {
        console.log('Resume storage bucket created successfully');
      }
    } else {
      console.log('Resume storage bucket already exists');
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

// Initialize storage on startup
initializeStorage();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "apikey", "X-Admin-Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

const requireAdmin = async (c: any, next: any) => {
  const authorization = c.req.header('X-Admin-Authorization') || '';
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';

  if (!token) {
    return c.json({ error: 'Authentication required' }, 401);
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return c.json({ error: 'Invalid or expired session' }, 401);
  }

  if (data.user.app_metadata?.role !== 'admin') {
    return c.json({ error: 'Administrator access required' }, 403);
  }

  c.set('adminUserId', data.user.id);
  await next();
};

const hasActiveNotificationClaim = (value: any): boolean =>
  Object.values(value?.notifications || {}).some(
    (notification: any) => notification?.status === 'processing'
  );

async function updateSubmissionWithRetry(
  key: string,
  updateValue: (current: any) => any,
): Promise<any | null> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: record, error: readError } = await supabase
      .from('kv_store_db37aaf0')
      .select('value')
      .eq('key', key)
      .maybeSingle();
    if (readError) throw readError;
    if (!record) return null;

    const current = record.value;
    const updated = updateValue(current);

    // Legacy records are never processed by the email worker.
    if (current.notificationEnrollment !== EMAIL_ENROLLMENT) {
      await kv.set(key, updated);
      return updated;
    }

    const revision = current.notificationRevision;
    const value = { ...updated, notificationRevision: revision + 1 };
    const { data, error } = await supabase
      .from('kv_store_db37aaf0')
      .update({ value })
      .eq('key', key)
      .eq('value->>notificationRevision', String(revision))
      .select('key')
      .maybeSingle();
    if (error) throw error;
    if (data) return value;
  }
  throw new Error('Concurrent update conflict');
}

async function deleteSubmissionWithRetry(
  key: string,
): Promise<{ deleted: boolean; missing?: boolean; activeClaim?: boolean; value?: any }> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: record, error: readError } = await supabase
      .from('kv_store_db37aaf0')
      .select('value')
      .eq('key', key)
      .maybeSingle();
    if (readError) throw readError;
    if (!record) return { deleted: false, missing: true };

    const current = record.value;
    if (current.notificationEnrollment !== EMAIL_ENROLLMENT) {
      await kv.del(key);
      return { deleted: true, value: current };
    }
    if (hasActiveNotificationClaim(current)) {
      return { deleted: false, activeClaim: true };
    }

    const { data, error } = await supabase
      .from('kv_store_db37aaf0')
      .delete()
      .eq('key', key)
      .eq('value->>notificationRevision', String(current.notificationRevision))
      .select('key')
      .maybeSingle();
    if (error) throw error;
    if (data) return { deleted: true, value: current };
  }
  throw new Error('Concurrent delete conflict');
}

// Health check endpoint
app.get("/make-server-db37aaf0/health", (c) => {
  return c.json({ status: "ok" });
});

// Partner application submission endpoint
app.post("/make-server-db37aaf0/partner-applications", async (c) => {
  try {
    console.log("Received partner application POST request");
    const body = await c.req.json();
    console.log("Partner application body:", JSON.stringify(body));
    
    // Validate required fields (website is optional)
    const { companyName, contactName, email, phone, website, partnerType, region } = body;
    
    if (!companyName || !contactName || !email || !phone || !partnerType || !region) {
      console.error("Partner application validation failed - missing required fields");
      console.error("Received:", { companyName, contactName, email, phone, website, partnerType, region });
      return c.json(
        { error: "Required fields: companyName, contactName, email, phone, partnerType, region" },
        400
      );
    }

    // Generate unique application ID
    const applicationId = `app_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    console.log(`Generated application ID: ${applicationId}`);
    
    // Create application object with metadata
    const application = {
      id: applicationId,
      companyName,
      contactName,
      email,
      phone,
      website,
      partnerType,
      region,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    console.log(`Storing partner application in KV store with key: partner_application:${applicationId}`);
    // Store in KV store with prefix for easy retrieval
    await kv.set(`partner_application:${applicationId}`, application);
    console.log(`Successfully stored partner application: ${applicationId}`);

    console.log(`Partner application submitted: ${applicationId} from ${companyName}`);

    return c.json({
      success: true,
      applicationId,
      message: "Partner application submitted successfully"
    });

  } catch (error) {
    console.error("Error submitting partner application:", error);
    return c.json(
      { error: "Failed to submit partner application", details: error.message },
      500
    );
  }
});

// Get all partner applications (for admin dashboard)
app.get("/make-server-db37aaf0/partner-applications", requireAdmin, async (c) => {
  try {
    console.log("Received GET request for partner applications");
    
    // Get all partner applications using prefix
    const applications = await kv.getByPrefix("partner_application:");
    console.log(`Found ${applications.length} partner applications in database`);
    console.log("Partner applications:", JSON.stringify(applications));

    // Sort by submission date (newest first)
    applications.sort((a, b) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    return c.json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error("Error fetching partner applications:", error);
    return c.json(
      { error: "Failed to fetch partner applications", details: error.message },
      500
    );
  }
});

// Get single partner application by ID
app.get("/make-server-db37aaf0/partner-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const application = await kv.get(`partner_application:${id}`);

    if (!application) {
      return c.json(
        { error: "Partner application not found" },
        404
      );
    }

    return c.json({
      success: true,
      application
    });

  } catch (error) {
    console.error("Error fetching partner application:", error);
    return c.json(
      { error: "Failed to fetch partner application", details: error.message },
      500
    );
  }
});

// Update partner application status and remarks
app.put("/make-server-db37aaf0/partner-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status, remarks } = body;

    console.log(`Updating partner application ${id} with status: ${status}, remarks: ${remarks}`);

    // Get existing application
    const application = await kv.get(`partner_application:${id}`);

    if (!application) {
      return c.json(
        { error: "Partner application not found" },
        404
      );
    }

    // Update application with new status and remarks
    const updatedApplication = {
      ...application,
      status: status || application.status,
      remarks: remarks !== undefined ? remarks : application.remarks || '',
      updatedAt: new Date().toISOString()
    };

    // Save updated application
    await kv.set(`partner_application:${id}`, updatedApplication);

    console.log(`Successfully updated partner application: ${id}`);

    return c.json({
      success: true,
      application: updatedApplication,
      message: "Partner application updated successfully"
    });

  } catch (error) {
    console.error("Error updating partner application:", error);
    return c.json(
      { error: "Failed to update partner application", details: error.message },
      500
    );
  }
});

// Delete partner application
app.delete("/make-server-db37aaf0/partner-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting partner application: ${id}`);

    // Check if application exists
    const application = await kv.get(`partner_application:${id}`);

    if (!application) {
      return c.json(
        { error: "Partner application not found" },
        404
      );
    }

    // Delete from KV store
    await kv.del(`partner_application:${id}`);

    console.log(`Successfully deleted partner application: ${id}`);

    return c.json({
      success: true,
      message: "Partner application deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting partner application:", error);
    return c.json(
      { error: "Failed to delete partner application", details: error.message },
      500
    );
  }
});

// Contact form submission endpoint
app.post("/make-server-db37aaf0/contact-submissions", async (c) => {
  try {
    const body = await c.req.json();
    
    // Validate required fields (Name, Business Email, Message are mandatory)
    const { name, email, phone, company, serviceOfInterest, message } = body;
    
    if (!name || !email || !message) {
      return c.json(
        { error: "Name, Business Email, and Message are required" },
        400
      );
    }

    // Generate unique submission ID
    const submissionId = `contact_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    
    // Create submission object with metadata
    const submission = {
      id: submissionId,
      name,
      email,
      phone: phone || '',
      company: company || '',
      service: serviceOfInterest || '',
      message,
      status: 'new',
      submittedAt: new Date().toISOString(),
      notificationVersion: 2,
      notificationEnrollment: EMAIL_ENROLLMENT,
      notificationRevision: 0,
      notifications: {
        contactConfirmation: {
          status: 'pending', attempts: 0, nextAttemptAt: new Date().toISOString(),
          lastAttemptAt: null, sentAt: null, failedAt: null, errorCode: null, claim: null,
        },
        salesNotification: {
          status: 'pending', attempts: 0, nextAttemptAt: new Date().toISOString(),
          lastAttemptAt: null, sentAt: null, failedAt: null, errorCode: null, claim: null,
        },
      },
    };

    // Store in KV store with prefix for easy retrieval
    await kv.set(`contact_submission:${submissionId}`, submission);

    console.log(`Contact submission persisted: ${submissionId}`);
    console.log(`Contact notifications queued: ${submissionId}`);

    // Email delivery is handled asynchronously by the Node.js email service.

    return c.json({
      success: true,
      submissionId,
      message: "Thank you! Your enquiry has been submitted successfully."
    });

  } catch (error) {
    console.error("Contact submission persistence failed");
    return c.json(
      { error: "Something went wrong. Please try again later." },
      500
    );
  }
});

// Get all contact submissions (for admin dashboard)
app.get("/make-server-db37aaf0/contact-submissions", requireAdmin, async (c) => {
  try {
    // Get all contact submissions using prefix
    const submissions = await kv.getByPrefix("contact_submission:");

    // Sort by submission date (newest first)
    submissions.sort((a, b) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    return c.json({
      success: true,
      count: submissions.length,
      submissions
    });

  } catch (error) {
    console.error("Error fetching contact submissions:", error);
    return c.json(
      { error: "Failed to fetch contact submissions", details: error.message },
      500
    );
  }
});

// Get single contact submission by ID
app.get("/make-server-db37aaf0/contact-submissions/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const submission = await kv.get(`contact_submission:${id}`);

    if (!submission) {
      return c.json(
        { error: "Contact submission not found" },
        404
      );
    }

    return c.json({
      success: true,
      submission
    });

  } catch (error) {
    console.error("Error fetching contact submission:", error);
    return c.json(
      { error: "Failed to fetch contact submission", details: error.message },
      500
    );
  }
});

// Update contact submission status and remarks
app.put("/make-server-db37aaf0/contact-submissions/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status, remarks } = body;

    console.log(`Updating contact submission: ${id}`);

    const updatedSubmission = await updateSubmissionWithRetry(
      `contact_submission:${id}`,
      (submission) => ({
        ...submission,
        status: status || submission.status,
        remarks: remarks !== undefined ? remarks : submission.remarks || '',
        updatedAt: new Date().toISOString()
      }),
    );

    if (!updatedSubmission) {
      return c.json(
        { error: "Contact submission not found" },
        404
      );
    }

    console.log(`Successfully updated contact submission: ${id}`);

    return c.json({
      success: true,
      submission: updatedSubmission,
      message: "Contact submission updated successfully"
    });

  } catch (error) {
    console.error("Error updating contact submission:", error);
    return c.json(
      { error: "Failed to update contact submission", details: error.message },
      500
    );
  }
});

// Delete contact submission
app.delete("/make-server-db37aaf0/contact-submissions/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting contact submission: ${id}`);

    const result = await deleteSubmissionWithRetry(`contact_submission:${id}`);
    if (result.missing) {
      return c.json(
        { error: "Contact submission not found" },
        404
      );
    }
    if (result.activeClaim) {
      return c.json(
        { error: "Notification delivery is in progress; retry deletion later" },
        409
      );
    }

    console.log(`Successfully deleted contact submission: ${id}`);

    return c.json({
      success: true,
      message: "Contact submission deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting contact submission:", error);
    return c.json(
      { error: "Failed to delete contact submission", details: error.message },
      500
    );
  }
});

// Career application submission endpoint
app.post("/make-server-db37aaf0/career-applications", async (c) => {
  try {
    console.log("Received career application POST request");
    const body = await c.req.json();
    
    // Validate required fields
    const { fullName, email, phone, position, message, resumeFileName, resumeFileType, resumeFileSize, resumeBase64 } = body;
    
    if (!fullName || !email || !phone || !position || !resumeFileName || !resumeBase64) {
      console.error("Career application validation failed - missing required fields");
      return c.json(
        { error: "Required fields: fullName, email, phone, position, resume" },
        400
      );
    }

    // Generate unique application ID
    const applicationId = `career_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    console.log(`Generated career application ID: ${applicationId}`);
    
    // Upload resume to Supabase Storage
    console.log(`Uploading career resume: ${applicationId}`);
    
    // Convert base64 to Uint8Array
    const base64Data = resumeBase64;
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    // Create unique file path
    const fileExtension = resumeFileName.split('.').pop();
    const storagePath = `${applicationId}/${resumeFileName}`;
    
    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(RESUME_BUCKET)
      .upload(storagePath, bytes, {
        contentType: resumeFileType,
        upsert: false
      });
    
    if (uploadError) {
      console.error(`Career resume upload failed: ${applicationId}`);
      return c.json(
        { error: "Failed to upload resume file" },
        500
      );
    }
    
    console.log(`Career resume uploaded: ${applicationId}`);
    
    // Create application object with storage path (NOT base64)
    const application = {
      id: applicationId,
      fullName,
      email,
      phone,
      position,
      message: message || '',
      resumeFileName,
      resumeFileType,
      resumeFileSize,
      resumeStoragePath: storagePath, // Store path instead of base64
      status: 'new',
      submittedAt: new Date().toISOString(),
      notificationVersion: 2,
      notificationEnrollment: EMAIL_ENROLLMENT,
      notificationRevision: 0,
      notifications: {
        careerNotification: {
          status: 'pending', attempts: 0, nextAttemptAt: new Date().toISOString(),
          lastAttemptAt: null, sentAt: null, failedAt: null, errorCode: null, claim: null,
        },
      },
    };

    console.log(`Storing career application in KV store with key: career_application:${applicationId}`);
    // Store in KV store with prefix for easy retrieval
    await kv.set(`career_application:${applicationId}`, application);
    console.log(`Successfully stored career application: ${applicationId}`);

    // Email delivery is handled asynchronously by the Node.js email service.

    return c.json({
      success: true,
      applicationId,
      message: "Career application submitted successfully"
    });

  } catch (error) {
    console.error("Career application persistence failed");
    return c.json(
      { error: "Failed to submit career application" },
      500
    );
  }
});

// Get all career applications (for admin dashboard)
app.get("/make-server-db37aaf0/career-applications", requireAdmin, async (c) => {
  try {
    console.log("Received GET request for career applications");
    
    // Get all career applications using prefix
    const applications = await kv.getByPrefix("career_application:");
    console.log(`Found ${applications.length} career applications in database`);

    // Sort by submission date (newest first)
    applications.sort((a, b) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    return c.json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error("Error fetching career applications:", error);
    return c.json(
      { error: "Failed to fetch career applications", details: error.message },
      500
    );
  }
});

// Get single career application by ID
app.get("/make-server-db37aaf0/career-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const application = await kv.get(`career_application:${id}`);

    if (!application) {
      return c.json(
        { error: "Career application not found" },
        404
      );
    }

    // Generate signed URL for resume download if storage path exists
    let resumeDownloadUrl = null;
    if (application.resumeStoragePath) {
      const { data: signedUrlData, error: signedUrlError } = await supabase.storage
        .from(RESUME_BUCKET)
        .createSignedUrl(application.resumeStoragePath, 3600); // 1 hour expiry
      
      if (!signedUrlError && signedUrlData) {
        resumeDownloadUrl = signedUrlData.signedUrl;
      } else {
        console.error('Error creating signed URL:', signedUrlError);
      }
    }

    return c.json({
      success: true,
      application: {
        ...application,
        resumeDownloadUrl // Add download URL to response
      }
    });

  } catch (error) {
    console.error("Error fetching career application:", error);
    return c.json(
      { error: "Failed to fetch career application", details: error.message },
      500
    );
  }
});

// Update career application status and remarks
app.put("/make-server-db37aaf0/career-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status, remarks } = body;

    console.log(`Updating career application: ${id}`);

    const updatedApplication = await updateSubmissionWithRetry(
      `career_application:${id}`,
      (application) => ({
        ...application,
        status: status || application.status,
        remarks: remarks !== undefined ? remarks : application.remarks || '',
        updatedAt: new Date().toISOString()
      }),
    );

    if (!updatedApplication) {
      return c.json(
        { error: "Career application not found" },
        404
      );
    }

    console.log(`Successfully updated career application: ${id}`);

    return c.json({
      success: true,
      application: updatedApplication,
      message: "Career application updated successfully"
    });

  } catch (error) {
    console.error("Error updating career application:", error);
    return c.json(
      { error: "Failed to update career application", details: error.message },
      500
    );
  }
});

// Delete career application
app.delete("/make-server-db37aaf0/career-applications/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting career application: ${id}`);

    const result = await deleteSubmissionWithRetry(`career_application:${id}`);
    if (result.missing) {
      return c.json(
        { error: "Career application not found" },
        404
      );
    }
    if (result.activeClaim) {
      return c.json(
        { error: "Notification delivery is in progress; retry deletion later" },
        409
      );
    }
    const application = result.value;

    // Delete resume file from Supabase Storage if it exists
    if (application.resumeStoragePath) {
      console.log(`Deleting career resume: ${id}`);
      const { error: deleteError } = await supabase.storage
        .from(RESUME_BUCKET)
        .remove([application.resumeStoragePath]);
      
      if (deleteError) {
        console.error('Error deleting resume from storage:', deleteError);
        // Continue with deletion even if storage delete fails
      } else {
        console.log(`Successfully deleted resume from storage`);
      }
    }

    console.log(`Successfully deleted career application: ${id}`);

    return c.json({
      success: true,
      message: "Career application deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting career application:", error);
    return c.json(
      { error: "Failed to delete career application", details: error.message },
      500
    );
  }
});

// Blog comment submission endpoint
app.post("/make-server-db37aaf0/blog-comments", async (c) => {
  try {
    console.log("Received blog comment POST request");
    const body = await c.req.json();
    
    // Validate required fields
    const { name, email, comment, articleSlug, articleTitle } = body;
    
    if (!name || !email || !comment || !articleSlug) {
      console.error("Blog comment validation failed - missing required fields");
      return c.json(
        { error: "Required fields: name, email, comment, articleSlug" },
        400
      );
    }

    // Generate unique comment ID
    const commentId = `comment_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    console.log(`Generated blog comment ID: ${commentId}`);
    
    // Create comment object with metadata
    const blogComment = {
      id: commentId,
      name,
      email,
      comment,
      articleSlug,
      articleTitle: articleTitle || 'Unknown Article',
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    console.log(`Storing blog comment in KV store with key: blog_comment:${commentId}`);
    // Store in KV store with prefix for easy retrieval
    await kv.set(`blog_comment:${commentId}`, blogComment);
    console.log(`Successfully stored blog comment: ${commentId}`);

    return c.json({
      success: true,
      commentId,
      message: "Blog comment submitted successfully"
    });

  } catch (error) {
    console.error("Error submitting blog comment:", error);
    return c.json(
      { error: "Failed to submit blog comment", details: error.message },
      500
    );
  }
});

// Get all blog comments (for admin dashboard)
app.get("/make-server-db37aaf0/blog-comments", requireAdmin, async (c) => {
  try {
    console.log("Received GET request for blog comments");
    
    // Get all blog comments using prefix
    const comments = await kv.getByPrefix("blog_comment:");
    console.log(`Found ${comments.length} blog comments in database`);

    // Sort by submission date (newest first)
    comments.sort((a, b) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    return c.json({
      success: true,
      count: comments.length,
      comments
    });

  } catch (error) {
    console.error("Error fetching blog comments:", error);
    return c.json(
      { error: "Failed to fetch blog comments", details: error.message },
      500
    );
  }
});

// Get single blog comment by ID
app.get("/make-server-db37aaf0/blog-comments/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const comment = await kv.get(`blog_comment:${id}`);

    if (!comment) {
      return c.json(
        { error: "Blog comment not found" },
        404
      );
    }

    return c.json({
      success: true,
      comment
    });

  } catch (error) {
    console.error("Error fetching blog comment:", error);
    return c.json(
      { error: "Failed to fetch blog comment", details: error.message },
      500
    );
  }
});

// Update blog comment status and admin reply
app.put("/make-server-db37aaf0/blog-comments/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status, adminReply } = body;

    console.log(`Updating blog comment ${id} with status: ${status}, adminReply: ${adminReply}`);

    // Get existing comment
    const comment = await kv.get(`blog_comment:${id}`);

    if (!comment) {
      return c.json(
        { error: "Blog comment not found" },
        404
      );
    }

    // Update comment with new status and admin reply
    const updatedComment = {
      ...comment,
      status: status || comment.status,
      adminReply: adminReply !== undefined ? adminReply : comment.adminReply || '',
      updatedAt: new Date().toISOString()
    };

    // Save updated comment
    await kv.set(`blog_comment:${id}`, updatedComment);

    console.log(`Successfully updated blog comment: ${id}`);

    return c.json({
      success: true,
      comment: updatedComment,
      message: "Blog comment updated successfully"
    });

  } catch (error) {
    console.error("Error updating blog comment:", error);
    return c.json(
      { error: "Failed to update blog comment", details: error.message },
      500
    );
  }
});

// Delete blog comment
app.delete("/make-server-db37aaf0/blog-comments/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting blog comment: ${id}`);

    // Check if comment exists
    const comment = await kv.get(`blog_comment:${id}`);

    if (!comment) {
      return c.json(
        { error: "Blog comment not found" },
        404
      );
    }

    // Delete from KV store
    await kv.del(`blog_comment:${id}`);

    console.log(`Successfully deleted blog comment: ${id}`);

    return c.json({
      success: true,
      message: "Blog comment deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting blog comment:", error);
    return c.json(
      { error: "Failed to delete blog comment", details: error.message },
      500
    );
  }
});

// Get published comments for a specific article (public endpoint)
app.get("/make-server-db37aaf0/blog-comments/article/:slug", async (c) => {
  try {
    const slug = c.req.param("slug");
    console.log(`Received GET request for published comments on article: ${slug}`);
    
    // Get all blog comments using prefix
    const allComments = await kv.getByPrefix("blog_comment:");
    console.log(`Found ${allComments.length} total blog comments in database`);
    
    // Filter for this article and published status
    const publishedComments = allComments.filter(comment => 
      comment.articleSlug === slug && comment.status === 'published'
    );
    
    console.log(`Found ${publishedComments.length} published comments for article: ${slug}`);

    // Sort by submission date (oldest first for chronological display)
    publishedComments.sort((a, b) => {
      return new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
    });

    // Remove email from public response for privacy
    const publicComments = publishedComments.map(comment => ({
      id: comment.id,
      name: comment.name,
      comment: comment.comment,
      submittedAt: comment.submittedAt,
      adminReply: comment.adminReply || null
    }));

    return c.json({
      success: true,
      count: publicComments.length,
      comments: publicComments
    });

  } catch (error) {
    console.error("Error fetching published comments:", error);
    return c.json(
      { error: "Failed to fetch published comments", details: error.message },
      500
    );
  }
});

// ===================================
// JOB LISTINGS ENDPOINTS
// ===================================

// Create new job posting
app.post("/make-server-db37aaf0/job-listings", requireAdmin, async (c) => {
  try {
    console.log("Received job posting creation request");
    const body = await c.req.json();
    console.log("Job posting body:", JSON.stringify(body));
    
    // Validate required fields
    const { job_title, department, location, experience, job_description, status } = body;
    
    if (!job_title || !department || !location || !experience || !job_description) {
      console.error("Job posting validation failed - missing required fields");
      return c.json(
        { error: "Required fields: job_title, department, location, experience, job_description" },
        400
      );
    }

    // Validate job_title length
    if (job_title.length < 3) {
      return c.json(
        { error: "Job title must be at least 3 characters" },
        400
      );
    }

    // Validate job_description length
    if (job_description.length < 50) {
      return c.json(
        { error: "Job description must be at least 50 characters" },
        400
      );
    }

    // Validate status
    if (status && status !== 'active' && status !== 'inactive') {
      return c.json(
        { error: "Status must be either 'active' or 'inactive'" },
        400
      );
    }

    // Generate unique job ID
    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    console.log(`Generated job ID: ${jobId}`);
    
    // Create job listing object with metadata
    const jobListing = {
      id: jobId,
      job_title,
      department,
      location,
      experience,
      job_description,
      status: status || 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    console.log(`Storing job listing in KV store with key: job_listing:${jobId}`);
    // Store in KV store with prefix for easy retrieval
    await kv.set(`job_listing:${jobId}`, jobListing);
    console.log(`Successfully stored job listing: ${jobId} - ${job_title}`);

    return c.json({
      success: true,
      jobId,
      job: jobListing,
      message: "Job posting created successfully"
    });

  } catch (error) {
    console.error("Error creating job posting:", error);
    return c.json(
      { error: "Failed to create job posting", details: error.message },
      500
    );
  }
});

// Get all job listings (for admin dashboard)
app.get("/make-server-db37aaf0/job-listings", requireAdmin, async (c) => {
  try {
    console.log("Received GET request for all job listings");
    
    // Get all job listings using prefix
    const jobListings = await kv.getByPrefix("job_listing:");
    console.log(`Found ${jobListings.length} job listings in database`);

    // Sort by creation date (newest first)
    jobListings.sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    return c.json({
      success: true,
      count: jobListings.length,
      jobs: jobListings
    });

  } catch (error) {
    console.error("Error fetching job listings:", error);
    return c.json(
      { error: "Failed to fetch job listings", details: error.message },
      500
    );
  }
});

// Get only active job listings (for Career page public view)
app.get("/make-server-db37aaf0/job-listings/active", async (c) => {
  try {
    console.log("Received GET request for active job listings");
    
    // Get all job listings using prefix
    const allJobListings = await kv.getByPrefix("job_listing:");
    
    // Filter only active listings
    const activeJobListings = allJobListings.filter(job => job.status === 'active');
    console.log(`Found ${activeJobListings.length} active job listings out of ${allJobListings.length} total`);

    // Sort by creation date (newest first)
    activeJobListings.sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    return c.json({
      success: true,
      count: activeJobListings.length,
      jobs: activeJobListings
    });

  } catch (error) {
    console.error("Error fetching active job listings:", error);
    return c.json(
      { error: "Failed to fetch active job listings", details: error.message },
      500
    );
  }
});

// Get single job listing by ID
app.get("/make-server-db37aaf0/job-listings/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Fetching job listing: ${id}`);
    
    const jobListing = await kv.get(`job_listing:${id}`);

    if (!jobListing) {
      return c.json(
        { error: "Job listing not found" },
        404
      );
    }

    return c.json({
      success: true,
      job: jobListing
    });

  } catch (error) {
    console.error("Error fetching job listing:", error);
    return c.json(
      { error: "Failed to fetch job listing", details: error.message },
      500
    );
  }
});

// Update job listing (full update)
app.put("/make-server-db37aaf0/job-listings/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    
    console.log(`Updating job listing ${id}`);

    // Get existing job listing
    const jobListing = await kv.get(`job_listing:${id}`);

    if (!jobListing) {
      return c.json(
        { error: "Job listing not found" },
        404
      );
    }

    // Validate if updating required fields
    if (body.job_title && body.job_title.length < 3) {
      return c.json(
        { error: "Job title must be at least 3 characters" },
        400
      );
    }

    if (body.job_description && body.job_description.length < 50) {
      return c.json(
        { error: "Job description must be at least 50 characters" },
        400
      );
    }

    if (body.status && body.status !== 'active' && body.status !== 'inactive') {
      return c.json(
        { error: "Status must be either 'active' or 'inactive'" },
        400
      );
    }

    // Update job listing with new data
    const updatedJobListing = {
      ...jobListing,
      job_title: body.job_title || jobListing.job_title,
      department: body.department || jobListing.department,
      location: body.location || jobListing.location,
      experience: body.experience || jobListing.experience,
      job_description: body.job_description || jobListing.job_description,
      status: body.status !== undefined ? body.status : jobListing.status,
      updated_at: new Date().toISOString()
    };

    // Save updated job listing
    await kv.set(`job_listing:${id}`, updatedJobListing);

    console.log(`Successfully updated job listing: ${id}`);

    return c.json({
      success: true,
      job: updatedJobListing,
      message: "Job listing updated successfully"
    });

  } catch (error) {
    console.error("Error updating job listing:", error);
    return c.json(
      { error: "Failed to update job listing", details: error.message },
      500
    );
  }
});

// Update job listing status only (for quick enable/disable)
app.put("/make-server-db37aaf0/job-listings/:id/status", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { status } = body;
    
    console.log(`Updating job listing ${id} status to: ${status}`);

    if (!status || (status !== 'active' && status !== 'inactive')) {
      return c.json(
        { error: "Status must be either 'active' or 'inactive'" },
        400
      );
    }

    // Get existing job listing
    const jobListing = await kv.get(`job_listing:${id}`);

    if (!jobListing) {
      return c.json(
        { error: "Job listing not found" },
        404
      );
    }

    // Update only the status
    const updatedJobListing = {
      ...jobListing,
      status,
      updated_at: new Date().toISOString()
    };

    // Save updated job listing
    await kv.set(`job_listing:${id}`, updatedJobListing);

    console.log(`Successfully updated job listing ${id} status to ${status}`);

    return c.json({
      success: true,
      job: updatedJobListing,
      message: `Job listing ${status === 'active' ? 'activated' : 'deactivated'} successfully`
    });

  } catch (error) {
    console.error("Error updating job listing status:", error);
    return c.json(
      { error: "Failed to update job listing status", details: error.message },
      500
    );
  }
});

// Delete job listing
app.delete("/make-server-db37aaf0/job-listings/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting job listing: ${id}`);

    // Check if job listing exists
    const jobListing = await kv.get(`job_listing:${id}`);

    if (!jobListing) {
      return c.json(
        { error: "Job listing not found" },
        404
      );
    }

    // Delete from KV store
    await kv.del(`job_listing:${id}`);

    console.log(`Successfully deleted job listing: ${id} - ${jobListing.job_title}`);

    return c.json({
      success: true,
      message: "Job listing deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting job listing:", error);
    return c.json(
      { error: "Failed to delete job listing", details: error.message },
      500
    );
  }
});

Deno.serve(app.fetch);
