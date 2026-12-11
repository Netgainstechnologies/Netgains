import nodemailer from "npm:nodemailer";

/**
 * SMTP Configuration Interface
 */
interface SMTPConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
}

/**
 * Get SMTP configuration from environment variables
 */
export function getSMTPConfig(): SMTPConfig {
  const smtpHost = Deno.env.get('SMTP_HOST');
  const smtpPort = parseInt(Deno.env.get('SMTP_PORT') || '587');
  const smtpUser = Deno.env.get('SMTP_USER');
  const smtpPass = Deno.env.get('SMTP_PASS');

  console.log("=== SMTP Configuration ===");
  console.log(`  Host: ${smtpHost || 'NOT SET'}`);
  console.log(`  Port: ${smtpPort}`);
  console.log(`  User: ${smtpUser || 'NOT SET'}`);
  console.log(`  Pass: ${smtpPass ? '***CONFIGURED***' : 'NOT SET'}`);

  // Validate SMTP configuration
  if (!smtpHost || !smtpUser || !smtpPass) {
    throw new Error(
      `Missing SMTP configuration. Required: SMTP_HOST, SMTP_USER, SMTP_PASS. ` +
      `Please configure these environment variables in your Supabase project settings.`
    );
  }

  return {
    host: smtpHost,
    port: smtpPort,
    user: smtpUser,
    pass: smtpPass,
  };
}

/**
 * Create SMTP transporter with enhanced compatibility for Supabase Edge Functions
 * Fixed ESOCKET write UNKNOWN error with proper TLS and connection settings
 */
export async function createSMTPTransporter() {
  const config = getSMTPConfig();

  console.log("Creating SMTP transporter with enhanced compatibility settings...");
  console.log(`Target SMTP: ${config.host}:${config.port}`);
  
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: false, // MUST be false for port 587 (STARTTLS)
    requireTLS: true, // Force STARTTLS for port 587
    auth: {
      user: config.user,
      pass: config.pass,
    },
    // Enhanced TLS settings for external SMTP servers in Supabase Edge runtime
    tls: {
      rejectUnauthorized: false, // Don't fail on self-signed certificates
      minVersion: 'TLSv1.2', // Minimum TLS version
      ciphers: 'HIGH:MEDIUM:!aNULL:!eNULL:@STRENGTH', // Strong cipher support
    },
    // Increased timeouts for Edge Function runtime
    connectionTimeout: 60000, // 60 seconds
    greetingTimeout: 60000, // 60 seconds  
    socketTimeout: 60000, // 60 seconds
    // Additional options for better socket handling
    pool: false, // Don't use connection pooling (causes issues in serverless)
    maxConnections: 1, // Single connection at a time
    rateDelta: 1000, // Wait time between messages
    rateLimit: 5, // Max messages per rateDelta
    debug: false, // Disable debug mode (set to true for troubleshooting)
    logger: false, // Disable built-in logger
  });

  console.log("✓ SMTP transporter created successfully");
  
  // SKIP transporter.verify() - it causes ESOCKET write UNKNOWN errors in Supabase Edge Functions
  // The connection will be verified during the actual sendMail attempt
  console.log("⚠ Skipping SMTP connection verification (incompatible with Edge runtime)");
  console.log("→ Connection will be verified during actual email sending");

  return { transporter, config };
}

/**
 * Service mapping for email templates
 */
export const SERVICE_MAP = {
  // Product Services
  'officeconnect': {
    name: 'OfficeConnect',
    value: 'seamless Microsoft 365 and Google Workspace integration, enhanced collaboration, and unified productivity',
    brochure: 'https://www.netgainstechnologies.com/services/officeconnect',
    page: 'https://www.netgainstechnologies.com/services/officeconnect',
    demo: ''
  },
  'smarthybrid': {
    name: 'SmartHybrid',
    value: 'intelligent hybrid email solutions, seamless cloud migration, and unified communication management',
    brochure: 'https://www.netgainstechnologies.com/services/smarthybrid',
    page: 'https://www.netgainstechnologies.com/services/smarthybrid',
    demo: ''
  },
  'm3c': {
    name: 'M3C Quantum',
    value: 'advanced email archiving, compliance-ready data retention, and intelligent search capabilities',
    brochure: 'https://www.netgainstechnologies.com/services/m3c',
    page: 'https://www.netgainstechnologies.com/services/m3c',
    demo: ''
  },
  'googleworkspace': {
    name: 'Google Workspace',
    value: 'cloud-based productivity suite, real-time collaboration tools, and enterprise-grade security',
    brochure: 'https://www.netgainstechnologies.com/services/googleworkspace',
    page: 'https://www.netgainstechnologies.com/services/googleworkspace',
    demo: ''
  },
  'microsoft365': {
    name: 'Microsoft 365',
    value: 'comprehensive cloud productivity, advanced security features, and seamless business integration',
    brochure: 'https://www.netgainstechnologies.com/services/microsoft365',
    page: 'https://www.netgainstechnologies.com/services/microsoft365',
    demo: ''
  },
  'spamfence': {
    name: 'SpamFence',
    value: 'advanced spam filtering, email threat protection, and real-time security monitoring',
    brochure: 'https://www.netgainstechnologies.com/services/spamfence',
    page: 'https://www.netgainstechnologies.com/services/spamfence',
    demo: ''
  },
  'wafence': {
    name: 'WaFence',
    value: 'enterprise WhatsApp archiving, compliance-ready messaging retention, and secure communication management',
    brochure: 'https://www.netgainstechnologies.com/services/wafence',
    page: 'https://www.netgainstechnologies.com/services/wafence',
    demo: ''
  },
  'dlp': {
    name: 'DLP (Data Loss Prevention)',
    value: 'comprehensive data protection, sensitive information security, and regulatory compliance',
    brochure: 'https://www.netgainstechnologies.com/services/dlp',
    page: 'https://www.netgainstechnologies.com/services/dlp',
    demo: ''
  },
  'promo': {
    name: 'M3C Promo',
    value: 'special promotional email archiving solutions with enterprise-grade features',
    brochure: 'https://www.netgainstechnologies.com/services/m3c',
    page: 'https://www.netgainstechnologies.com/services/m3c',
    demo: ''
  },
  'dnssync': {
    name: 'DNSSync',
    value: 'automated DNS management, seamless email routing, and reliable mail flow optimization',
    brochure: 'https://www.netgainstechnologies.com/services/dnssync',
    page: 'https://www.netgainstechnologies.com/services/dnssync',
    demo: ''
  },
  'flexcloud': {
    name: 'FlexCloud Platform',
    value: 'flexible cloud infrastructure, scalable hosting solutions, and enterprise-grade reliability',
    brochure: 'https://www.netgainstechnologies.com/services/flexcloud',
    page: 'https://www.netgainstechnologies.com/services/flexcloud',
    demo: ''
  },
  'esigner': {
    name: 'eSigner.NET',
    value: 'secure digital signature solutions, document authentication, and compliance-ready e-signing',
    brochure: 'https://www.netgainstechnologies.com/services/esigner',
    page: 'https://www.netgainstechnologies.com/services/esigner',
    demo: ''
  },
  'trove': {
    name: 'Trove',
    value: 'comprehensive email archiving, advanced eDiscovery, and long-term data retention',
    brochure: 'https://www.netgainstechnologies.com/services/trove',
    page: 'https://www.netgainstechnologies.com/services/trove',
    demo: ''
  },
  'trovem365': {
    name: 'Trove.M365',
    value: 'Microsoft 365 email archiving, seamless integration, and compliance-ready retention policies',
    brochure: 'https://www.netgainstechnologies.com/services/trovem365',
    page: 'https://www.netgainstechnologies.com/services/trovem365',
    demo: ''
  },
  // Legacy/Generic categories (for backward compatibility)
  'Email Security': {
    name: 'Email Security Solutions',
    value: 'advanced email threat protection, phishing defense, and secure communication',
    brochure: 'https://www.netgainstechnologies.com/services/email-security',
    page: 'https://www.netgainstechnologies.com/services/email-security',
    demo: ''
  },
  'Data Archival': {
    name: 'Data Archival Solutions',
    value: 'compliance-ready data archival, regulatory compliance, and long-term data retention',
    brochure: 'https://www.netgainstechnologies.com/services/data-archival',
    page: 'https://www.netgainstechnologies.com/services/data-archival',
    demo: ''
  },
  'Cloud Productivity': {
    name: 'Cloud Productivity Solutions',
    value: 'cloud productivity enhancement, seamless collaboration, and digital transformation',
    brochure: 'https://www.netgainstechnologies.com/services/cloud-productivity',
    page: 'https://www.netgainstechnologies.com/services/cloud-productivity',
    demo: ''
  },
  'IT Infrastructure': {
    name: 'IT Infrastructure Services',
    value: 'robust IT infrastructure, scalable solutions, and enterprise-grade reliability',
    brochure: 'https://www.netgainstechnologies.com/services/it-infrastructure',
    page: 'https://www.netgainstechnologies.com/services/it-infrastructure',
    demo: ''
  },
  'Consulting': {
    name: 'IT Consulting Services',
    value: 'strategic IT consulting, digital transformation, and technology optimization',
    brochure: 'https://www.netgainstechnologies.com/services/consulting',
    page: 'https://www.netgainstechnologies.com/services/consulting',
    demo: ''
  },
  'Other': {
    name: 'NetGains Solutions',
    value: 'innovative IT solutions, cloud services, and enterprise technology',
    brochure: 'https://www.netgainstechnologies.com/services',
    page: 'https://www.netgainstechnologies.com/services',
    demo: ''
  }
};

/**
 * Generate user confirmation email HTML
 */
export function generateUserConfirmationEmail(
  firstName: string,
  serviceDetails: any,
  formattedDate: string,
  smtpUser: string
): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for your interest in ${serviceDetails.name}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px 40px; text-align: left; border-bottom: 3px solid #0060b4;">
              <h1 style="margin: 0; color: #0060b4; font-size: 24px; font-weight: 600;">NetGains Technologies</h1>
              <p style="margin: 8px 0 0 0; color: #666666; font-size: 14px;">Making IT Simple</p>
            </td>
          </tr>
          
          <!-- Date -->
          <tr>
            <td style="padding: 30px 40px 0 40px;">
              <p style="margin: 0; color: #666666; font-size: 14px;">Date: ${formattedDate}</p>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 20px 40px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">Dear ${firstName},</p>
              
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Thank you for your interest in <strong>${serviceDetails.name}</strong>.
              </p>
              
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                We have received your enquiry and truly appreciate you taking the time to explore our SaaS offering. 
                ${serviceDetails.name} is designed to help organizations like yours with ${serviceDetails.value}.
              </p>
              
              <!-- Resources Section -->
              <div style="margin: 30px 0; padding: 25px; background-color: #f8f9fa; border-radius: 6px; border-left: 4px solid #0060b4;">
                <p style="margin: 0 0 15px 0; color: #333333; font-size: 16px; font-weight: 600;">
                  To help you evaluate the solution further, here are some useful resources:
                </p>
                <ul style="margin: 0; padding-left: 20px; color: #333333; font-size: 15px; line-height: 1.8;">
                  <li style="margin-bottom: 10px;">📄 <a href="${serviceDetails.brochure}" style="color: #0060b4; text-decoration: none;">Product Brochure</a></li>
                  <li style="margin-bottom: 10px;">🌐 <a href="${serviceDetails.page}" style="color: #0060b4; text-decoration: none;">Product Page</a></li>
                  ${serviceDetails.demo ? `<li style="margin-bottom: 10px;">🎥 <a href="${serviceDetails.demo}" style="color: #0060b4; text-decoration: none;">Overview / Demo</a></li>` : ''}
                </ul>
              </div>
              
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                If you would like a personalized walkthrough, pricing details, or have specific technical requirements, 
                simply reply to this email and our team will connect with you at the earliest.
              </p>
              
              <!-- About Section -->
              <div style="margin: 30px 0; padding: 25px; background-color: #f0f7ff; border-radius: 6px;">
                <p style="margin: 0 0 10px 0; color: #0060b4; font-size: 17px; font-weight: 600;">
                  About NetGains Technologies Pvt. Ltd.
                </p>
                <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.6;">
                  We are a trusted SaaS provider and cloud partner working with Microsoft, Google, and enterprises 
                  across industries to deliver secure, scalable, and compliance-ready solutions.
                </p>
              </div>
              
              <p style="margin: 30px 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                We look forward to assisting you.
              </p>
              
              <p style="margin: 0 0 10px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Warm regards,
              </p>
              
              <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600; line-height: 1.6;">
                NetGains Sales Team<br>
                NetGains Technologies Pvt. Ltd.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px 40px 40px; border-top: 1px solid #e5e5e5;">
              <table role="presentation" style="width: 100%;">
                <tr>
                  <td style="padding-bottom: 15px;">
                    <p style="margin: 0 0 8px 0; color: #666666; font-size: 14px; line-height: 1.6;">
                      📞 <strong>Phone:</strong> +91 22 4896 6000
                    </p>
                    <p style="margin: 0 0 8px 0; color: #666666; font-size: 14px; line-height: 1.6;">
                      📧 <strong>Email:</strong> <a href="mailto:${smtpUser}" style="color: #0060b4; text-decoration: none;">${smtpUser}</a>
                    </p>
                    <p style="margin: 0 0 8px 0; color: #666666; font-size: 14px; line-height: 1.6;">
                      🌐 <strong>Website:</strong> <a href="https://www.netgainstechnologies.com" style="color: #0060b4; text-decoration: none;">www.netgainstechnologies.com</a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 15px; border-top: 1px solid #e5e5e5;">
                    <p style="margin: 0; color: #666666; font-size: 13px; line-height: 1.6;">
                      🏢 <strong>Address:</strong><br>
                      NetGains Technologies Pvt. Ltd.<br>
                      507, Star Plaza, Chinchpada, <br>
                      M.G. Road, Borivali East,<br>
                      Mumbai – 400066, Maharashtra, India
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Generate sales team notification email HTML
 */
export function generateSalesNotificationEmail(
  name: string,
  company: string,
  email: string,
  phone: string,
  serviceDetails: any,
  message: string,
  submissionId: string
): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Lead: ${name.split(' ')[0]} – ${serviceDetails.name}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 30px 40px; text-align: left; background-color: #0060b4; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 600;">🎯 New Lead Submission</h1>
            </td>
          </tr>
          
          <!-- Lead Details -->
          <tr>
            <td style="padding: 40px;">
              <table role="presentation" style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 5px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Full Name</p>
                    <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600;">${name}</p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 5px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Company</p>
                    <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600;">${company || 'Not provided'}</p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 5px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Business Email</p>
                    <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600;">
                      <a href="mailto:${email}" style="color: #0060b4; text-decoration: none;">${email}</a>
                    </p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 5px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Phone</p>
                    <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600;">
                      <a href="tel:${phone}" style="color: #0060b4; text-decoration: none;">${phone || 'Not provided'}</a>
                    </p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 5px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Service of Interest</p>
                    <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 600;">${serviceDetails.name}</p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 15px 0; border-bottom: 1px solid #e5e5e5;">
                    <p style="margin: 0 0 10px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
                    <div style="margin: 0; padding: 15px; background-color: #f8f9fa; border-radius: 6px; border-left: 4px solid #0060b4;">
                      <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; border-top: 1px solid #e5e5e5; background-color: #f8f9fa; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 8px 0; color: #666666; font-size: 13px;">
                <strong>Submitted:</strong> ${new Date().toLocaleString('en-US', { 
                  dateStyle: 'long', 
                  timeStyle: 'short' 
                })}
              </p>
              <p style="margin: 0; color: #666666; font-size: 13px;">
                <strong>Submission ID:</strong> ${submissionId}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Send email with retry logic for better reliability in Edge Functions
 */
async function sendEmailWithRetry(
  transporter: any,
  mailOptions: any,
  maxRetries = 3,
  retryDelay = 2000
): Promise<void> {
  let lastError: Error | null = null;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`→ Attempt ${attempt}/${maxRetries} to send email to ${mailOptions.to}`);
      
      const info = await transporter.sendMail(mailOptions);
      
      console.log(`✓ Email sent successfully on attempt ${attempt}`);
      console.log(`  Message ID: ${info.messageId}`);
      console.log(`  Response: ${info.response}`);
      
      return; // Success - exit function
      
    } catch (error) {
      lastError = error;
      console.error(`✗ Attempt ${attempt}/${maxRetries} failed:`, error.message);
      
      // Log specific error codes for debugging
      if (error.code) {
        console.error(`  Error Code: ${error.code}`);
      }
      
      // If this wasn't the last attempt, wait before retrying
      if (attempt < maxRetries) {
        const delay = retryDelay * attempt; // Exponential backoff
        console.log(`  Waiting ${delay}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  // If we got here, all retries failed
  throw new Error(
    `Failed to send email after ${maxRetries} attempts. Last error: ${lastError?.message}`
  );
}

/**
 * Send contact form emails with enhanced error handling and retry logic
 */
export async function sendContactFormEmails(
  submission: any
): Promise<void> {
  console.log("=== Starting Email Sending Process ===");
  
  try {
    // Create SMTP transporter
    const { transporter, config } = await createSMTPTransporter();

    // Extract first name from full name
    const firstName = submission.name.split(' ')[0];
    
    // Format date as MMM DD, YYYY
    const formattedDate = new Date().toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    });

    // Get service details or use default
    const serviceDetails = SERVICE_MAP[submission.service] || SERVICE_MAP['Other'];

    // Generate user confirmation email HTML
    console.log("Preparing confirmation email for user...");
    const userEmailHtml = generateUserConfirmationEmail(
      firstName,
      serviceDetails,
      formattedDate,
      config.user
    );

    // Send user confirmation email with retry logic
    console.log(`Sending confirmation email to ${submission.email}...`);
    await sendEmailWithRetry(
      transporter,
      {
        from: `"NetGains Sales" <${config.user}>`,
        to: submission.email,
        subject: `Thank you for your interest in ${serviceDetails.name}`,
        html: userEmailHtml,
      },
      3, // Max 3 retries
      2000 // 2 second initial delay
    );

    console.log(`✓ Confirmation email sent successfully to ${submission.email}`);

    // Generate sales team notification email HTML
    console.log("Preparing internal notification email for sales team...");
    const salesEmailHtml = generateSalesNotificationEmail(
      submission.name,
      submission.company,
      submission.email,
      submission.phone,
      serviceDetails,
      submission.message,
      submission.id
    );

    // Send sales team notification email with retry logic
    console.log(`Sending internal notification to ${config.user}...`);
    await sendEmailWithRetry(
      transporter,
      {
        from: `"NetGains Sales" <${config.user}>`,
        to: config.user, // Send to the same SMTP user email (sales team)
        subject: `Lead: ${firstName} – ${serviceDetails.name}`,
        html: salesEmailHtml,
      },
      3, // Max 3 retries
      2000 // 2 second initial delay
    );

    console.log(`✓ Sales notification email sent successfully to ${config.user}`);
    console.log("=== Email Sending Process Completed Successfully ===");
    
  } catch (error) {
    console.error("=== Email Sending Process Failed ===");
    console.error("Error details:", error);
    
    // Re-throw the error so the caller can handle it
    throw error;
  }
}

export async function sendCareerApplicationEmail(application: any) {
  console.log("=== Sending Career Application Email ===");

  const { transporter, config } = await createSMTPTransporter();

  const resumeBuffer = Uint8Array.from(
    atob(application.resumeBase64),
    c => c.charCodeAt(0)
  );

  const mailOptions = {
    from: `"NetGains Careers" <${config.user}>`,
    to: config.user,
    subject: `New Job Application – ${application.fullName}`,
    html: `
      <h2>New Career Application</h2>
      <p><strong>Name:</strong> ${application.fullName}</p>
      <p><strong>Email:</strong> ${application.email}</p>
      <p><strong>Phone:</strong> ${application.phone}</p>
      <p><strong>Position:</strong> ${application.position}</p>
      <p><strong>Message:</strong> ${application.message || "None"}</p>
    `,
    attachments: [
      {
        filename: application.resumeFileName,
        content: resumeBuffer,
        contentType: application.resumeFileType,
      }
    ]
  };

  await sendEmailWithRetry(transporter, mailOptions);

  console.log("✓ Career application email sent successfully");
}