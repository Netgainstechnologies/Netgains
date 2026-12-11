const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const test = require('node:test');
const { pathToFileURL } = require('node:url');

const originalLoad = Module._load;
Module._load = function loadWithoutRuntimeDependencies(request, parent, isMain) {
  if (request === 'express') {
    return () => ({ get() {}, listen() { throw new Error('test must not start server'); } });
  }
  if (request === '@supabase/supabase-js') {
    return { createClient() { throw new Error('test must not connect to Supabase'); } };
  }
  if (request === 'nodemailer') {
    return { createTransport() { throw new Error('test must not connect to SMTP'); } };
  }
  if (request === 'dotenv') {
    return { config() {} };
  }
  return originalLoad(request, parent, isMain);
};

const {
  assertUatSupabaseUrl,
  classifyError,
  compareAndSetRecord,
  downloadCareerAttachment,
  escapeHtml,
  isEligibleNotification,
  nextFailureState,
  sendContactNotification,
  sendCareerNotification,
  stableMessageId,
  startLeaseHeartbeat,
  validateSingleMailbox,
} = require('../server');
Module._load = originalLoad;

const workerSource = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
const edgeSource = fs.readFileSync(
  path.join(__dirname, '..', '..', 'supabase', 'functions', 'server', 'index.tsx'),
  'utf8',
);
const edgeUrlModule = import(pathToFileURL(
  path.join(__dirname, '..', '..', 'supabase', 'functions', 'server', 'uat-url.mjs'),
).href);
const UAT_SUPABASE_ORIGIN = 'https://efrehhkjmormfhcbbozn.supabase.co';
const REJECTED_SUPABASE_URLS = [
  ['production hostname', 'https://production-project.supabase.co'],
  ['lookalike hostname', 'https://efrehhkjmormfhcbbozn.supabase.co.attacker.test'],
  ['HTTP', 'http://efrehhkjmormfhcbbozn.supabase.co'],
  ['username', 'https://user@efrehhkjmormfhcbbozn.supabase.co'],
  ['password', 'https://user:pass@efrehhkjmormfhcbbozn.supabase.co'],
  ['explicit non-default port', 'https://efrehhkjmormfhcbbozn.supabase.co:444'],
  ['explicit default port', 'https://efrehhkjmormfhcbbozn.supabase.co:443'],
  ['non-root path', 'https://efrehhkjmormfhcbbozn.supabase.co/rest/v1'],
  ['query string', 'https://efrehhkjmormfhcbbozn.supabase.co?target=other'],
  ['fragment', 'https://efrehhkjmormfhcbbozn.supabase.co#other'],
  ['trailing slash variation', 'https://efrehhkjmormfhcbbozn.supabase.co/'],
  ['missing URL', undefined],
  ['malformed URL', 'not-a-url'],
];

function createConditionalUpdateClient(initialValue) {
  let value = initialValue;
  return {
    get value() { return value; },
    from() {
      let updateValue;
      let expectedRevision;
      return {
        update(payload) {
          updateValue = payload.value;
          return this;
        },
        eq(column, expected) {
          if (column === 'value->>notificationRevision') {
            expectedRevision = Number(expected);
          }
          return this;
        },
        select() { return this; },
        async maybeSingle() {
          if (value.notificationRevision !== expectedRevision) {
            return { data: null, error: null };
          }
          value = updateValue;
          return { data: { key: 'record' }, error: null };
        },
      };
    },
  };
}

test('legacy or completed notification state is not eligible', () => {
  assert.equal(isEligibleNotification(undefined), false);
  assert.equal(isEligibleNotification({ status: 'sent' }), false);
  assert.equal(isEligibleNotification({ status: 'failed' }), false);
});

test('worker accepts only the exact approved UAT Supabase origin', () => {
  assert.equal(assertUatSupabaseUrl(UAT_SUPABASE_ORIGIN), UAT_SUPABASE_ORIGIN);
  for (const [label, value] of REJECTED_SUPABASE_URLS) {
    assert.throws(
      () => assertUatSupabaseUrl(value),
      undefined,
      `worker should reject ${label}`,
    );
  }
});

test('Edge Function accepts only the exact approved UAT Supabase origin', async () => {
  const { assertUatSupabaseUrl: assertEdgeUatSupabaseUrl } = await edgeUrlModule;
  assert.equal(assertEdgeUatSupabaseUrl(UAT_SUPABASE_ORIGIN), UAT_SUPABASE_ORIGIN);
  for (const [label, value] of REJECTED_SUPABASE_URLS) {
    assert.throws(
      () => assertEdgeUatSupabaseUrl(value),
      undefined,
      `Edge Function should reject ${label}`,
    );
  }
});

test('contact recipients must be exactly one valid mailbox', () => {
  assert.equal(validateSingleMailbox('candidate@example.test'), 'candidate@example.test');
  assert.throws(
    () => validateSingleMailbox('first@example.test,second@example.test'),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
  assert.throws(
    () => validateSingleMailbox('first@example.test;second@example.test'),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
  assert.throws(
    () => validateSingleMailbox(''),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
  assert.throws(
    () => validateSingleMailbox('candidate@example.test\r\nBcc: attacker@example.test'),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
  assert.throws(
    () => validateSingleMailbox('candidate..name@example.test'),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
});

test('invalid contact recipients fail before ownership checks or delivery', async () => {
  let ownershipChecks = 0;
  let sendCount = 0;
  await assert.rejects(
    sendContactNotification({
      id: 'contact_invalid_recipient',
      name: 'Candidate',
      email: 'candidate@example.test,attacker@example.test',
      service: 'Other',
      submittedAt: '2026-03-20T12:00:00.000Z',
    }, 'contactConfirmation', async () => {
      sendCount += 1;
    }, async () => {
      ownershipChecks += 1;
    }),
    (error) => error.code === 'INVALID_RECIPIENT',
  );
  assert.equal(ownershipChecks, 0);
  assert.equal(sendCount, 0);
  assert.deepEqual(classifyError({ code: 'INVALID_RECIPIENT' }), {
    code: 'INVALID_RECIPIENT',
    retryable: false,
  });
});

test('HTML escaping neutralizes user-controlled markup', () => {
  assert.equal(
    escapeHtml(`<script>alert("x")</script>&'`),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;',
  );
});

test('only one stale worker wins a revision-guarded claim update', async () => {
  const client = createConditionalUpdateClient({
    notificationVersion: 1,
    notificationRevision: 0,
  });
  const first = await compareAndSetRecord(
    'contact_submission:1',
    0,
    { notificationVersion: 1, notificationRevision: 0, worker: 'first' },
    client,
  );
  const second = await compareAndSetRecord(
    'contact_submission:1',
    0,
    { notificationVersion: 1, notificationRevision: 0, worker: 'second' },
    client,
  );

  assert.equal(first.worker, 'first');
  assert.equal(first.notificationRevision, 1);
  assert.equal(second, null);
  assert.equal(client.value.worker, 'first');
});

test('pending, due retry, and expired claims are eligible', () => {
  const now = Date.parse('2026-03-20T12:00:00.000Z');
  assert.equal(isEligibleNotification({ status: 'pending' }, now), true);
  assert.equal(isEligibleNotification({
    status: 'retrying', nextAttemptAt: '2026-03-20T11:59:00.000Z',
  }, now), true);
  assert.equal(isEligibleNotification({
    status: 'retrying', nextAttemptAt: '2026-03-20T12:01:00.000Z',
  }, now), false);
  assert.equal(isEligibleNotification({
    status: 'processing', claim: { expiresAt: '2026-03-20T11:59:00.000Z' },
  }, now), true);
  assert.equal(isEligibleNotification({
    status: 'processing', claim: { expiresAt: '2026-03-20T12:01:00.000Z' },
  }, now), false);
});

test('lease heartbeat renews active ownership and records ownership loss', async () => {
  let scheduled;
  let renewals = 0;
  const heartbeat = startLeaseHeartbeat(
    { claimId: 'claim' },
    async () => { renewals += 1; return true; },
    (callback) => { scheduled = callback; return 1; },
    () => {},
  );
  await scheduled();
  assert.equal(renewals, 1);
  assert.equal(heartbeat.isLost(), false);
  heartbeat.stop();

  const lostHeartbeat = startLeaseHeartbeat(
    { claimId: 'lost' },
    async () => false,
    (callback) => { scheduled = callback; return 2; },
    () => {},
  );
  await scheduled();
  assert.equal(lostHeartbeat.isLost(), true);
  lostHeartbeat.stop();
});

test('retryable failures receive durable retry metadata', () => {
  const state = nextFailureState(
    { status: 'processing', attempts: 1, claim: { id: 'claim' } },
    { code: 'RESUME_DOWNLOAD_FAILED' },
    new Date('2026-03-20T12:00:00.000Z'),
  );
  assert.equal(state.status, 'retrying');
  assert.equal(state.errorCode, 'RESUME_DOWNLOAD_FAILED');
  assert.equal(state.nextAttemptAt, '2026-03-20T12:01:00.000Z');
  assert.equal(state.claim, null);
});

test('authentication failures are terminal and sanitized', () => {
  assert.deepEqual(classifyError({
    code: 'EAUTH', message: 'sensitive SMTP response',
  }), {
    code: 'SMTP_AUTH_FAILURE', retryable: false,
  });
});

test('stable message IDs contain no unsafe record characters', () => {
  assert.equal(
    stableMessageId('career/123@example.com', 'careerNotification'),
    '<career_123_example.com.careerNotification@notifications.netgainstechnologies.com>',
  );
});

test('career attachment download failure prevents sending', async () => {
  let sendCount = 0;
  const storage = {
    from() {
      return {
        async download() {
          return { data: null, error: new Error('private storage error') };
        },
      };
    },
  };
  await assert.rejects(
    sendCareerNotification({
      id: 'career_1',
      fullName: 'Candidate',
      email: 'candidate@example.test',
      phone: 'redacted',
      position: 'Engineer',
      resumeStoragePath: 'career_1/resume.pdf',
      resumeFileName: 'resume.pdf',
      resumeFileType: 'application/pdf',
    }, storage, async () => { sendCount += 1; }),
    (error) => error.code === 'RESUME_DOWNLOAD_FAILED',
  );
  assert.equal(sendCount, 0);
});

test('ownership validation runs immediately before contact delivery', async () => {
  let sendCount = 0;
  await assert.rejects(
    sendContactNotification({
      id: 'contact_1',
      name: 'Candidate',
      email: 'candidate@example.test',
      service: 'Other',
      submittedAt: '2026-03-20T12:00:00.000Z',
    }, 'contactConfirmation', async () => { sendCount += 1; }, async () => {
      const error = new Error('lost');
      error.code = 'CLAIM_LOST';
      throw error;
    }),
    (error) => error.code === 'CLAIM_LOST',
  );
  assert.equal(sendCount, 0);
});

test('contact email HTML escapes all submitted fields', async () => {
  const submission = {
    id: 'contact_<id>',
    name: '<img src=x onerror=alert(1)>',
    email: 'candidate@example.test\"><script>alert(1)</script>',
    phone: '<b>phone</b>',
    company: '<svg onload=alert(1)>',
    service: 'Other',
    message: '<script>alert(1)</script>',
    submittedAt: '2026-03-20T12:00:00.000Z',
  };
  const sent = [];
  await sendContactNotification(
    submission,
    'salesNotification',
    async (mail) => { sent.push(mail); },
    async () => {},
  );
  assert.equal(sent.length, 1);
  assert.doesNotMatch(sent[0].html, /<script>|<img|<svg|<b>phone/);
  assert.match(sent[0].html, /&lt;script&gt;/);
});

test('career delivery attaches the downloaded non-empty resume exactly once', async () => {
  const storage = {
    from(bucket) {
      assert.equal(bucket, 'make-db37aaf0-resumes');
      return {
        async download(path) {
          assert.equal(path, 'career_2/resume.pdf');
          return {
            data: { async arrayBuffer() { return Buffer.from('resume'); } },
            error: null,
          };
        },
      };
    },
  };
  const sent = [];
  await sendCareerNotification({
    id: 'career_2',
    fullName: 'Candidate',
    email: 'candidate@example.test',
    phone: 'redacted',
    position: 'Engineer',
    message: '',
    resumeStoragePath: 'career_2/resume.pdf',
    resumeFileName: 'resume.pdf',
    resumeFileType: 'application/pdf',
  }, storage, async (mail) => { sent.push(mail); });

  assert.equal(sent.length, 1);
  assert.equal(sent[0].attachments.length, 1);
  assert.equal(sent[0].attachments[0].filename, 'resume.pdf');
  assert.equal(sent[0].attachments[0].content.toString(), 'resume');
});

test('career email escapes submitted HTML and validates ownership before send', async () => {
  const storage = {
    from() {
      return {
        async download() {
          return {
            data: { async arrayBuffer() { return Buffer.from('resume'); } },
            error: null,
          };
        },
      };
    },
  };
  const sent = [];
  let ownershipChecks = 0;
  await sendCareerNotification({
    id: 'career_escaped',
    fullName: '<img src=x onerror=alert(1)>',
    email: 'candidate@example.test',
    phone: '<b>phone</b>',
    position: 'Engineer\r\nBcc: attacker@example.test',
    message: '<script>alert(1)</script>',
    resumeStoragePath: 'career/resume.pdf',
    resumeFileName: 'resume.pdf',
    resumeFileType: 'application/pdf',
  }, storage, async (mail) => { sent.push(mail); }, async () => {
    ownershipChecks += 1;
  });

  assert.equal(ownershipChecks, 1);
  assert.equal(sent.length, 1);
  assert.doesNotMatch(sent[0].html, /<script>|<img|<b>phone/);
  assert.match(sent[0].html, /&lt;script&gt;/);
  assert.doesNotMatch(sent[0].subject, /[\r\n]/);
});

test('empty downloaded resumes fail before sending', async () => {
  const storage = {
    from() {
      return {
        async download() {
          return {
            data: { async arrayBuffer() { return Buffer.alloc(0); } },
            error: null,
          };
        },
      };
    },
  };
  await assert.rejects(
    downloadCareerAttachment({
      resumeStoragePath: 'career_3/resume.pdf',
      resumeFileName: 'resume.pdf',
      resumeFileType: 'application/pdf',
    }, storage),
    (error) => error.code === 'RESUME_EMPTY',
  );
});

test('worker and Edge source enforce new-only enrollment', () => {
  assert.match(edgeSource, /notificationVersion: 2/);
  assert.match(edgeSource, /notificationEnrollment: EMAIL_ENROLLMENT/);
  assert.match(workerSource, /notificationVersion: 2/);
  assert.match(workerSource, /notificationEnrollment: EMAIL_ENROLLMENT/);
  assert.match(workerSource, /netgains-uat-email-v2/);
});

test('admin contact and career updates use revision-guarded retry helper', () => {
  const contactPut = edgeSource.slice(
    edgeSource.indexOf('// Update contact submission status and remarks'),
    edgeSource.indexOf('// Delete contact submission'),
  );
  const careerPut = edgeSource.slice(
    edgeSource.indexOf('// Update career application status and remarks'),
    edgeSource.indexOf('// Delete career application'),
  );
  assert.match(contactPut, /updateSubmissionWithRetry/);
  assert.match(careerPut, /updateSubmissionWithRetry/);
  assert.doesNotMatch(contactPut, /kv\.set/);
  assert.doesNotMatch(careerPut, /kv\.set/);
  assert.match(edgeSource, /value->>notificationRevision/);
});

test('deletion is revision guarded and refuses active claims', () => {
  assert.match(edgeSource, /hasActiveNotificationClaim/);
  assert.match(edgeSource, /deleteSubmissionWithRetry/);
  assert.match(edgeSource, /Notification delivery is in progress; retry deletion later/);
  assert.match(edgeSource, /\.delete\(\)[\s\S]*value->>notificationRevision/);
});

test('lost completion cannot log notification_sent', () => {
  const processSource = workerSource.slice(
    workerSource.indexOf('async function processNotification'),
    workerSource.indexOf('async function pollForNotifications'),
  );
  assert.match(processSource, /const persisted = await finishClaim/);
  assert.match(processSource, /if \(!persisted\)/);
  assert.ok(
    processSource.indexOf("if (!persisted)") <
      processSource.indexOf("logEvent('notification_sent'"),
  );
  assert.match(processSource, /beforeSend[\s\S]*renewClaim\(claim\)/);
});
