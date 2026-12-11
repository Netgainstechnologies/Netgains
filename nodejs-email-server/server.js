/**
 * NetGains email notification worker.
 * Contact and career records are persisted independently by the Edge Function.
 */

const express = require('express');
const { randomUUID } = require('crypto');
const { createClient } = require('@supabase/supabase-js');
const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env' });

const app = express();
const PORT = Number(process.env.PORT || 3001);
const POLL_INTERVAL = Number(process.env.EMAIL_POLL_INTERVAL_MS || 10000);
const CLAIM_LEASE_MS = Number(process.env.EMAIL_CLAIM_LEASE_MS || 180000);
const LEASE_RENEW_INTERVAL_MS = Math.min(30000, Math.floor(CLAIM_LEASE_MS / 3));
const MAX_ATTEMPTS = Number(process.env.EMAIL_MAX_ATTEMPTS || 5);
const RETRY_DELAYS_MS = [60000, 300000, 1800000, 7200000, 43200000];
const UAT_SUPABASE_ORIGIN = 'https://efrehhkjmormfhcbbozn.supabase.co';
const EMAIL_ENROLLMENT = 'netgains-uat-email-v2';
const REQUIRED_ENV_VARS = [
  'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'SMTP_HOST',
  'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'
];
const HR_RECIPIENTS = [
  'careers@netgainstechnologies.com',
  'jobs@netgainstechnologies.com'
];

let supabase;
let transporter;
let pollTimer;
let shuttingDown = false;

function logEvent(event, fields = {}) {
  const safeFields = Object.fromEntries(
    Object.entries(fields).filter(([key]) =>
      ['type', 'recordId', 'attempt', 'code', 'status'].includes(key)
    )
  );
  console.log(JSON.stringify({ event, ...safeFields }));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeader(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function validateSingleMailbox(value) {
  const mailbox = typeof value === 'string' ? value.trim() : '';
  const invalid = () => {
    const error = new Error('Contact email recipient is invalid');
    error.code = 'INVALID_RECIPIENT';
    throw error;
  };

  if (
    !mailbox ||
    mailbox.length > 254 ||
    /[\r\n,;]/.test(mailbox)
  ) invalid();

  const atIndex = mailbox.indexOf('@');
  if (atIndex <= 0 || atIndex !== mailbox.lastIndexOf('@')) invalid();

  const local = mailbox.slice(0, atIndex);
  const domain = mailbox.slice(atIndex + 1);
  if (
    local.length > 64 ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) ||
    domain.length > 253 ||
    !/^(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i.test(domain)
  ) invalid();

  return mailbox;
}

function assertUatSupabaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('SUPABASE_URL is not a valid URL');
  }
  if (
    value !== UAT_SUPABASE_ORIGIN ||
    url.protocol !== 'https:' ||
    url.hostname !== 'efrehhkjmormfhcbbozn.supabase.co' ||
    url.username !== '' ||
    url.password !== '' ||
    url.port !== '' ||
    url.pathname !== '/' ||
    url.search !== '' ||
    url.hash !== ''
  ) {
    throw new Error('SUPABASE_URL does not match the approved UAT origin');
  }
  return UAT_SUPABASE_ORIGIN;
}

// Service mapping for email templates
const SERVICE_MAP = {
  // Product Services
  'officeconnect': {
    name: 'OfficeConnect',
    value: 'seamless Microsoft 365 and Google Workspace integration, enhanced collaboration, and unified productivity',
    brochure: 'https://www.netgainstechnologies.com/service/officeconnect',
    page: 'https://www.netgainstechnologies.com/service/officeconnect',
    demo: ''
  },
  'smarthybrid': {
    name: 'SmartHybrid',
    value: 'intelligent hybrid email solutions, seamless cloud migration, and unified communication management',
    brochure: 'https://www.netgainstechnologies.com/service/smarthybrid',
    page: 'https://www.netgainstechnologies.com/service/smarthybrid',
    demo: ''
  },
  'm3c': {
    name: 'M3C Quantum',
    value: 'advanced email archiving, compliance-ready data retention, and intelligent search capabilities',
    brochure: 'https://www.netgainstechnologies.com/service/m3c',
    page: 'https://www.netgainstechnologies.com/service/m3c',
    demo: ''
  },
  'googleworkspace': {
    name: 'Google Workspace',
    value: 'cloud-based productivity suite, real-time collaboration tools, and enterprise-grade security',
    brochure: 'https://www.netgainstechnologies.com/service/googleworkspace',
    page: 'https://www.netgainstechnologies.com/service/googleworkspace',
    demo: ''
  },
  'microsoft365': {
    name: 'Microsoft 365',
    value: 'comprehensive cloud productivity, advanced security features, and seamless business integration',
    brochure: 'https://www.netgainstechnologies.com/service/microsoft365',
    page: 'https://www.netgainstechnologies.com/service/microsoft365',
    demo: ''
  },
  'spamfence': {
    name: 'SpamFence',
    value: 'advanced spam filtering, email threat protection, and real-time security monitoring',
    brochure: 'https://www.netgainstechnologies.com/service/spamfence',
    page: 'https://www.netgainstechnologies.com/service/spamfence',
    demo: ''
  },
  'wafence': {
    name: 'WaFence',
    value: 'enterprise WhatsApp archiving, compliance-ready messaging retention, and secure communication management',
    brochure: 'https://www.netgainstechnologies.com/service/wafence',
    page: 'https://www.netgainstechnologies.com/service/wafence',
    demo: ''
  },
  'dlp': {
    name: 'DLP (Data Loss Prevention)',
    value: 'comprehensive data protection, sensitive information security, and regulatory compliance',
    brochure: 'https://www.netgainstechnologies.com/service/dlp',
    page: 'https://www.netgainstechnologies.com/service/dlp',
    demo: ''
  },
  'promo': {
    name: 'M3C Promo',
    value: 'special promotional email archiving solutions with enterprise-grade features',
    brochure: 'https://www.netgainstechnologies.com/service/m3c',
    page: 'https://www.netgainstechnologies.com/service/m3c',
    demo: ''
  },
  'dnssync': {
    name: 'DNSSync',
    value: 'automated DNS management, seamless email routing, and reliable mail flow optimization',
    brochure: 'https://www.netgainstechnologies.com/service/dnssync',
    page: 'https://www.netgainstechnologies.com/service/dnssync',
    demo: ''
  },
  'flexcloud': {
    name: 'FlexCloud Platform',
    value: 'flexible cloud infrastructure, scalable hosting solutions, and enterprise-grade reliability',
    brochure: 'https://www.netgainstechnologies.com/service/flexcloud',
    page: 'https://www.netgainstechnologies.com/service/flexcloud',
    demo: ''
  },
  'esigner': {
    name: 'eSigner.NET',
    value: 'secure digital signature solutions, document authentication, and compliance-ready e-signing',
    brochure: 'https://www.netgainstechnologies.com/service/esigner',
    page: 'https://www.netgainstechnologies.com/service/esigner',
    demo: ''
  },
  'trove': {
    name: 'Trove',
    value: 'comprehensive email archiving, advanced eDiscovery, and long-term data retention',
    brochure: 'https://www.netgainstechnologies.com/service/trove',
    page: 'https://www.netgainstechnologies.com/service/trove',
    demo: ''
  },
  'trovem365': {
    name: 'Trove.M365',
    value: 'Microsoft 365 email archiving, seamless integration, and compliance-ready retention policies',
    brochure: 'https://www.netgainstechnologies.com/service/trovem365',
    page: 'https://www.netgainstechnologies.com/service/trovem365',
    demo: ''
  },
  'Other': {
    name: 'NetGains Solutions',
    value: 'innovative IT solutions, cloud services, and enterprise technology',
    brochure: 'https://www.netgainstechnologies.com/service',
    page: 'https://www.netgainstechnologies.com/service',
    demo: ''
  }
};

/**
 * Generate user confirmation email HTML
 */
function generateUserConfirmationEmail(firstName, serviceDetails, formattedDate, smtpUser) {
  firstName = escapeHtml(firstName);
  formattedDate = escapeHtml(formattedDate);
  smtpUser = escapeHtml(smtpUser);
  serviceDetails = Object.fromEntries(
    Object.entries(serviceDetails).map(([key, value]) => [key, escapeHtml(value)])
  );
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
                      507, Star Plaza, Chinchpada, M.G. Road, Borivali East.,<br>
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
function generateSalesNotificationEmail(name, company, email, phone, serviceDetails, message, submissionId) {
  name = escapeHtml(name);
  company = escapeHtml(company);
  email = escapeHtml(email);
  phone = escapeHtml(phone);
  message = escapeHtml(message);
  submissionId = escapeHtml(submissionId);
  serviceDetails = Object.fromEntries(
    Object.entries(serviceDetails).map(([key, value]) => [key, escapeHtml(value)])
  );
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
 * A conditional PostgREST UPDATE provides compare-and-set semantics without
 * changing the generated KV helper or database schema. notificationRevision is
 * part of each enrolled version-2 record. PostgreSQL evaluates the WHERE clause and
 * update in one statement; a zero-row result means another worker won.
 */
async function compareAndSetRecord(key, expectedRevision, nextValue, client = supabase) {
  const value = { ...nextValue, notificationRevision: expectedRevision + 1 };
  const { data, error } = await client
    .from('kv_store_db37aaf0')
    .update({ value })
    .eq('key', key)
    .eq('value->>notificationRevision', String(expectedRevision))
    .select('key')
    .maybeSingle();

  if (error) throw error;
  return data ? value : null;
}

async function getRecord(key) {
  const { data, error } = await supabase
    .from('kv_store_db37aaf0')
    .select('key, value')
    .eq('key', key)
    .maybeSingle();
  if (error) throw error;
  return data;
}

function isEligibleNotification(notification, now = Date.now()) {
  if (!notification) return false;
  if (notification.status === 'pending') return true;
  if (notification.status === 'retrying') {
    return !notification.nextAttemptAt || Date.parse(notification.nextAttemptAt) <= now;
  }
  if (notification.status === 'processing') {
    return Boolean(notification.claim?.expiresAt) && Date.parse(notification.claim.expiresAt) <= now;
  }
  return false;
}

function classifyError(error) {
  const code = error?.code;
  if (code === 'RESUME_DOWNLOAD_FAILED' || code === 'RESUME_EMPTY') {
    return { code, retryable: true };
  }
  if (code === 'EAUTH') return { code: 'SMTP_AUTH_FAILURE', retryable: false };
  if (Number(error?.responseCode) >= 400 && Number(error?.responseCode) < 500) {
    return { code: 'SMTP_TEMPORARY_FAILURE', retryable: true };
  }
  if (code === 'EENVELOPE' || code === 'INVALID_RECIPIENT') {
    return { code: 'INVALID_RECIPIENT', retryable: false };
  }
  if (['ECONNECTION', 'ETIMEDOUT', 'ECONNRESET', 'EDNS'].includes(code)) {
    return { code: 'SMTP_TEMPORARY_FAILURE', retryable: true };
  }
  if (Number(error?.responseCode) >= 500) {
    return { code: 'SMTP_PERMANENT_REJECTION', retryable: false };
  }
  return { code: 'DELIVERY_FAILURE', retryable: false };
}

function nextFailureState(notification, error, now = new Date()) {
  const classified = classifyError(error);
  const attempts = notification.attempts || 0;
  const retryable = classified.retryable && attempts < MAX_ATTEMPTS;
  return {
    ...notification,
    status: retryable ? 'retrying' : 'failed',
    nextAttemptAt: retryable
      ? new Date(now.getTime() + RETRY_DELAYS_MS[Math.min(attempts - 1, RETRY_DELAYS_MS.length - 1)]).toISOString()
      : null,
    failedAt: retryable ? null : now.toISOString(),
    errorCode: classified.code,
    claim: null,
  };
}

async function claimNotification(key, type, now = new Date()) {
  for (let retry = 0; retry < 3; retry += 1) {
    const record = await getRecord(key);
    const value = record?.value;
    if (
      value?.notificationVersion !== 2 ||
      value?.notificationEnrollment !== EMAIL_ENROLLMENT ||
      !Number.isInteger(value.notificationRevision)
    ) return null;
    const notification = value.notifications?.[type];
    if (!isEligibleNotification(notification, now.getTime())) return null;

    const claimId = randomUUID();
    const claimedNotification = {
      ...notification,
      status: 'processing',
      attempts: (notification.attempts || 0) + 1,
      lastAttemptAt: now.toISOString(),
      errorCode: null,
      claim: {
        id: claimId,
        expiresAt: new Date(now.getTime() + CLAIM_LEASE_MS).toISOString(),
      },
    };
    const nextValue = {
      ...value,
      notifications: { ...value.notifications, [type]: claimedNotification },
    };
    const claimedValue = await compareAndSetRecord(key, value.notificationRevision, nextValue);
    if (claimedValue) return { key, type, claimId, value: claimedValue };
  }
  return null;
}

async function finishClaim(claim, updateNotification) {
  for (let retry = 0; retry < 5; retry += 1) {
    const record = await getRecord(claim.key);
    const value = record?.value;
    const notification = value?.notifications?.[claim.type];
    if (!value || notification?.claim?.id !== claim.claimId) return false;
    const nextValue = {
      ...value,
      notifications: {
        ...value.notifications,
        [claim.type]: updateNotification(notification),
      },
    };
    if (await compareAndSetRecord(claim.key, value.notificationRevision, nextValue)) return true;
  }
  throw new Error('Unable to persist notification result after concurrent updates');
}

async function assertClaimOwned(claim) {
  const record = await getRecord(claim.key);
  const value = record?.value;
  const notification = value?.notifications?.[claim.type];
  if (
    value?.notificationEnrollment !== EMAIL_ENROLLMENT ||
    notification?.status !== 'processing' ||
    notification?.claim?.id !== claim.claimId
  ) {
    const error = new Error('Notification claim is no longer owned');
    error.code = 'CLAIM_LOST';
    throw error;
  }
  return value;
}

async function renewClaim(claim, now = new Date()) {
  return finishClaim(claim, (notification) => ({
    ...notification,
    claim: {
      ...notification.claim,
      expiresAt: new Date(now.getTime() + CLAIM_LEASE_MS).toISOString(),
    },
  }));
}

function startLeaseHeartbeat(
  claim,
  renew = renewClaim,
  scheduleTimer = setTimeout,
  clearTimer = clearTimeout,
) {
  let timer;
  let stopped = false;
  let lost = false;

  const schedule = () => {
    if (!stopped) timer = scheduleTimer(tick, LEASE_RENEW_INTERVAL_MS);
  };
  const tick = async () => {
    try {
      if (!await renew(claim)) lost = true;
    } catch {
      lost = true;
    } finally {
      if (!lost) schedule();
    }
  };
  schedule();

  return {
    stop() {
      stopped = true;
      if (timer) clearTimer(timer);
    },
    isLost() {
      return lost;
    },
  };
}

function stableMessageId(recordId, type) {
  const safeId = String(recordId).replace(/[^a-zA-Z0-9_.-]/g, '_');
  return '<' + safeId + '.' + type + '@notifications.netgainstechnologies.com>';
}

async function sendContactNotification(
  submission,
  type,
  sendMail = transporter.sendMail.bind(transporter),
  beforeSend = async () => {},
) {
  const firstName = submission.name.split(' ')[0];
  const serviceDetails = SERVICE_MAP[submission.service] || SERVICE_MAP.Other;
  const formattedDate = new Date(submission.submittedAt).toLocaleDateString('en-US', {
    month: 'short', day: '2-digit', year: 'numeric'
  });

  if (type === 'contactConfirmation') {
    const recipient = validateSingleMailbox(submission.email);
    await beforeSend();
    return sendMail({
      from: '"NetGains Sales" <' + process.env.SMTP_USER + '>',
      to: recipient,
      subject: 'Thank you for your interest in ' + sanitizeHeader(serviceDetails.name),
      html: generateUserConfirmationEmail(firstName, serviceDetails, formattedDate, process.env.SMTP_USER),
      messageId: stableMessageId(submission.id, type),
    });
  }

  await beforeSend();
  return sendMail({
    from: '"NetGains Sales" <' + process.env.SMTP_USER + '>',
    to: process.env.SMTP_USER,
    subject: 'Lead: ' + sanitizeHeader(firstName) + ' – ' + sanitizeHeader(serviceDetails.name),
    html: generateSalesNotificationEmail(
      submission.name, submission.company, submission.email, submission.phone,
      serviceDetails, submission.message, submission.id
    ),
    messageId: stableMessageId(submission.id, type),
  });
}

async function downloadCareerAttachment(submission, storageClient) {
  if (!submission.resumeStoragePath) {
    const error = new Error('Resume storage path is missing');
    error.code = 'RESUME_DOWNLOAD_FAILED';
    throw error;
  }
  const { data, error: downloadError } = await storageClient
    .from('make-db37aaf0-resumes')
    .download(submission.resumeStoragePath);
  if (downloadError || !data) {
    const error = new Error('Resume download failed');
    error.code = 'RESUME_DOWNLOAD_FAILED';
    throw error;
  }
  const content = Buffer.from(await data.arrayBuffer());
  if (content.length === 0) {
    const error = new Error('Resume is empty');
    error.code = 'RESUME_EMPTY';
    throw error;
  }
  return {
    filename: submission.resumeFileName,
    content,
    contentType: submission.resumeFileType,
  };
}

async function sendCareerNotification(
  submission,
  storageClient = supabase.storage,
  sendMail = transporter.sendMail.bind(transporter),
  beforeSend = async () => {},
) {
  const attachment = await downloadCareerAttachment(submission, storageClient);
  await beforeSend();
  return sendMail({
    from: '"NetGains Careers" <' + process.env.SMTP_USER + '>',
    to: HR_RECIPIENTS,
    subject: 'Career Application – ' + sanitizeHeader(submission.position),
    html: '<h2>New Career Application</h2>' +
      '<p><b>Name:</b> ' + escapeHtml(submission.fullName) + '</p>' +
      '<p><b>Email:</b> ' + escapeHtml(submission.email) + '</p>' +
      '<p><b>Phone:</b> ' + escapeHtml(submission.phone) + '</p>' +
      '<p><b>Position:</b> ' + escapeHtml(submission.position) + '</p>' +
      '<p><b>Message:</b></p><pre>' + escapeHtml(submission.message) + '</pre>',
    attachments: [attachment],
    messageId: stableMessageId(submission.id, 'careerNotification'),
  });
}

async function processNotification(key, type) {
  const claim = await claimNotification(key, type);
  if (!claim) return;
  const recordId = claim.value.id;
  const attempt = claim.value.notifications[type].attempts;
  logEvent('notification_claimed', { type, recordId, attempt });
  const heartbeat = startLeaseHeartbeat(claim);
  const beforeSend = async () => {
    if (heartbeat.isLost()) {
      const error = new Error('Notification claim was lost during processing');
      error.code = 'CLAIM_LOST';
      throw error;
    }
    if (!await renewClaim(claim)) {
      const error = new Error('Notification claim is no longer owned');
      error.code = 'CLAIM_LOST';
      throw error;
    }
  };

  try {
    if (type === 'careerNotification') {
      await sendCareerNotification(claim.value, supabase.storage, undefined, beforeSend);
    } else {
      await sendContactNotification(claim.value, type, undefined, beforeSend);
    }
    heartbeat.stop();
    if (heartbeat.isLost()) {
      logEvent('notification_claim_lost', { type, recordId, attempt });
      return;
    }
    const persisted = await finishClaim(claim, (notification) => ({
      ...notification,
      status: 'sent',
      sentAt: new Date().toISOString(),
      failedAt: null,
      nextAttemptAt: null,
      errorCode: null,
      claim: null,
    }));
    if (!persisted) {
      logEvent('notification_completion_lost', { type, recordId, attempt });
      return;
    }
    logEvent('notification_sent', { type, recordId, attempt });
  } catch (error) {
    heartbeat.stop();
    if (error?.code === 'CLAIM_LOST' || heartbeat.isLost()) {
      logEvent('notification_claim_lost', { type, recordId, attempt });
      return;
    }
    const failure = classifyError(error);
    const persisted = await finishClaim(
      claim,
      (notification) => nextFailureState(notification, error),
    );
    if (!persisted) {
      logEvent('notification_completion_lost', { type, recordId, attempt });
      return;
    }
    logEvent('notification_failed', { type, recordId, attempt, code: failure.code });
  }
}

async function pollForNotifications() {
  const { data, error } = await supabase
    .from('kv_store_db37aaf0')
    .select('key, value')
    .or('key.like.contact_submission:%,key.like.career_application:%')
    .contains('value', {
      notificationVersion: 2,
      notificationEnrollment: EMAIL_ENROLLMENT,
    });
  if (error) throw error;

  for (const record of data || []) {
    if (record.key.startsWith('contact_submission:')) {
      await processNotification(record.key, 'contactConfirmation');
      await processNotification(record.key, 'salesNotification');
    } else if (record.key.startsWith('career_application:')) {
      await processNotification(record.key, 'careerNotification');
    }
  }
}

async function pollLoop() {
  if (shuttingDown) return;
  try {
    await pollForNotifications();
  } catch (error) {
    logEvent('poll_failed', { code: 'DATABASE_ERROR' });
  } finally {
    if (!shuttingDown) pollTimer = setTimeout(pollLoop, POLL_INTERVAL);
  }
}

function initializeRuntime() {
  const missingVars = REQUIRED_ENV_VARS.filter((name) => !process.env[name]);
  if (missingVars.length) {
    throw new Error('Missing required environment variables: ' + missingVars.join(', '));
  }
  const supabaseUrl = assertUatSupabaseUrl(process.env.SUPABASE_URL);
  supabase = createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    requireTLS: Number(process.env.SMTP_PORT) !== 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    tls: { rejectUnauthorized: true, minVersion: 'TLSv1.2' },
    connectionTimeout: 60000,
    greetingTimeout: 60000,
    socketTimeout: 60000,
    pool: false,
  });
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'NetGains Email Service', uptimeSeconds: Math.floor(process.uptime()) });
});

app.get('/stats', (req, res) => {
  res.json({ status: 'ok', uptimeSeconds: Math.floor(process.uptime()) });
});

function startService() {
  initializeRuntime();
  const server = app.listen(PORT, () => logEvent('service_started', { status: 'ok' }));
  pollLoop();
  return server;
}

function stopService() {
  shuttingDown = true;
  if (pollTimer) clearTimeout(pollTimer);
}

if (require.main === module) {
  try {
    startService();
    process.on('SIGINT', () => { stopService(); process.exit(0); });
    process.on('SIGTERM', () => { stopService(); process.exit(0); });
  } catch (error) {
    console.error(JSON.stringify({ event: 'service_start_failed', code: 'CONFIGURATION_ERROR' }));
    process.exit(1);
  }
}

module.exports = {
  assertClaimOwned,
  assertUatSupabaseUrl,
  classifyError,
  compareAndSetRecord,
  downloadCareerAttachment,
  escapeHtml,
  isEligibleNotification,
  nextFailureState,
  renewClaim,
  sendContactNotification,
  sendCareerNotification,
  stableMessageId,
  startLeaseHeartbeat,
  startService,
  stopService,
  validateSingleMailbox,
};
