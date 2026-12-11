# NetGains Email Notification Worker

This supervised Node.js service is the single SMTP delivery owner for new
contact and career notifications. The Supabase Edge Function persists contact
submissions, career applications, and resumes independently; it does not wait
for or connect to SMTP.

## Supported notifications

- Contact confirmation to the submitter
- Internal contact notification to sales
- Career application notification with the resume downloaded from Supabase Storage

Partner notification behavior is unchanged and is not handled by this service.

## Safety model

Only records with `notificationVersion: 2` and the exact
`netgains-uat-email-v2` enrollment marker are processed. Existing legacy or
version-1 records are not changed or emailed retroactively. Application
workflow `status` is never used or changed by email processing.

Contact confirmation and sales notification have separate states. A career
notification cannot be sent unless its stored resume downloads successfully and
is non-empty.

### Conditional claims

The generated `kv_store.tsx` helper does not implement transactions or
compare-and-set. It only provides unconditional upsert, read, and delete
operations.

The worker therefore sends a direct PostgREST update to the existing
`kv_store_db37aaf0` table, filtered by both the key and current JSON revision:

```js
await supabase
  .from('kv_store_db37aaf0')
  .update({ value: nextValue })
  .eq('key', key)
  .eq('value->>notificationRevision', String(expectedRevision))
  .select('key')
  .maybeSingle();
```

PostgreSQL evaluates this conditional update as one statement. Exactly one
worker can change a given revision; a zero-row result means another worker
changed it first. This requires no table or schema migration.

Active workers renew their claims before expiry and verify ownership immediately
before SMTP delivery. Admin updates use the same revision guard, and deletion is
refused while a claim is processing. Claims still expire so work can recover
after a worker terminates. Stable Message-IDs, revision claims, and stored
`sent` state reduce duplicate risk. SMTP cannot guarantee exactly-once delivery
if a worker loses connectivity after the SMTP server accepts a message but
before the result is persisted.

## Notification state

Each enrolled record has:

- `notificationVersion: 2`
- `notificationEnrollment: "netgains-uat-email-v2"`
- `notificationRevision`: incremented after every conditional update
- One or more entries under `notifications`

Notification statuses are:

- `pending`
- `processing`
- `retrying`
- `sent`
- `failed`

Attempts, next retry time, claim expiry, sent time, and a sanitized error code
are stored in the existing JSON value. Raw SMTP errors and credentials are not
stored.

## Configuration

The existing runtime must provide:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`

Optional non-secret settings:

- `PORT`, default `3001`
- `EMAIL_POLL_INTERVAL_MS`, default `10000`
- `EMAIL_CLAIM_LEASE_MS`, default `180000`
- `EMAIL_MAX_ATTEMPTS`, default `5`

Do not commit or log environment-variable values.

Startup accepts only the HTTPS Supabase URL whose hostname is
`efrehhkjmormfhcbbozn.supabase.co`. Any other project URL is rejected before a
Supabase client or SMTP transporter is created.

## Commands

```bash
npm start
npm test
npm run test:connection
npm run diagnose
```

`npm test` is local and non-networked. `test:connection` and `diagnose` access
configured services and must only be used with separate authorization.

## Health endpoints

- `GET /health`
- `GET /stats`

They return only service status and uptime. SMTP configuration, recipients,
submission details, and credentials are not returned.

## Deployment requirements

This worker requires a supervised, long-running Node.js runtime. Vite, static
Make Publish, and the Supabase Edge Function do not start it. The runtime needs
HTTPS access to the existing NetGains UAT Supabase project and outbound access
to the configured SMTP endpoint.

Safe rollout order:

1. Run local non-networked tests.
2. Deploy one worker instance first; it ignores legacy records.
3. Verify the non-sensitive health endpoint.
4. Deploy the Edge Function change so only new records are enrolled.
5. Perform live delivery testing only after separate approval.

The Edge source must be deployed to the existing managed
`make-server-db37aaf0` function. Static site publication does not deploy it.
