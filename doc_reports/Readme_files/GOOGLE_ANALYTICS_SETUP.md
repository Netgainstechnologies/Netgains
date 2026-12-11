# Google Analytics Integration Guide

## Overview
Google Analytics 4 (GA4) has been successfully integrated into the NetGains Technologies website using the standard gtag.js snippet. The integration automatically tracks page views and can be extended to track custom events.

## Current Configuration

✅ **Active Measurement ID:** `G-ES9DCFWZJL`  
✅ **Implementation Method:** Standard gtag.js snippet in `index.html`  
✅ **Page View Tracking:** Automatic (SPA-aware)  
✅ **Custom Events:** Supported via `trackEvent()` helper function  

## How It Works

### Standard gtag.js Snippet (index.html)
The Google Analytics script is loaded directly in `/index.html`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ES9DCFWZJL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ES9DCFWZJL');
</script>
```

### SPA Page Tracking (usePageTracking hook)
Since this is a Single Page Application, page views are tracked automatically on route changes using `/src/app/hooks/usePageTracking.tsx`:

```typescript
// Automatically called in App.tsx on every page change
usePageTracking(currentPage);
```

## Verify Installation

1. Deploy your website
2. Visit your website
3. Open Google Analytics → **Reports** → **Realtime**
4. You should see your visit tracked in real-time

## Features Implemented

### ✅ Automatic Page View Tracking
- Tracks every page navigation automatically
- Works with your Single Page Application (SPA) architecture
- Implemented via `usePageTracking` hook
- No additional code needed for basic page tracking

### ✅ Custom Event Tracking
You can track custom events using the `trackEvent` function from `/src/app/components/analytics/GoogleAnalytics.tsx`.

#### Example: Track Contact Form Submissions

```typescript
import { trackEvent } from './components/analytics/GoogleAnalytics';

// When form is submitted successfully:
trackEvent('contact_form_submit', {
  service: 'M3C Quantum',
  source: 'service_page'
});
```

#### Example: Track Button Clicks

```typescript
import { trackEvent } from './components/analytics/GoogleAnalytics';

// On button click:
trackEvent('cta_click', {
  button_name: 'Get Started',
  page: 'homepage'
});
```

#### Example: Track Service Enquiries

```typescript
import { trackEvent } from './components/analytics/GoogleAnalytics';

// When user enquires about a service:
trackEvent('service_enquiry', {
  service_name: 'SpamFence',
  enquiry_type: 'pricing'
});
```

## File Structure

```
/index.html                            # gtag.js script loaded here
/src/app/
├── components/
│   └── analytics/
│       └── GoogleAnalytics.tsx        # trackEvent() helper function
├── hooks/
│   └── usePageTracking.tsx            # SPA page tracking hook
└── App.tsx                            # usePageTracking integrated here
```

## Available Functions

### `trackEvent(eventName, eventParams)`
Track custom events.

**Location:** `/src/app/components/analytics/GoogleAnalytics.tsx`

**Parameters:**
- `eventName` (string): Name of the event
- `eventParams` (object, optional): Additional event parameters

**Example:**
```typescript
import { trackEvent } from './components/analytics/GoogleAnalytics';

trackEvent('form_submit', {
  form_name: 'contact',
  service: 'Microsoft 365'
});
```

### `usePageTracking(currentPage, pageTitle)`
Custom hook for automatic SPA page tracking.

**Location:** `/src/app/hooks/usePageTracking.tsx`

**Usage:** Already integrated in `App.tsx`. Automatically tracks page changes using:
```typescript
usePageTracking(currentPage);
```

## Common Events to Track

Here are recommended events for your SaaS website:

```typescript
// Contact form submissions (already implemented)
trackEvent('contact_form_submit', { service: 'Service Name' });

// Service enquiries
trackEvent('service_enquiry', { service_name: 'Service Name' });

// CTA button clicks
trackEvent('cta_click', { button_name: 'Button Name', page: 'Page Name' });

// Partner applications
trackEvent('partner_application', { partner_type: 'Type' });

// Career applications
trackEvent('career_application', { position: 'Position Name' });

// Resource downloads
trackEvent('resource_download', { resource_name: 'Document Name' });

// Video plays
trackEvent('video_play', { video_name: 'Video Title' });

// Chat widget interactions
trackEvent('chat_interaction', { action: 'open/close/message' });
```

## Google Analytics Dashboard

### Key Metrics to Monitor

1. **Real-time Users** - See who's on your site right now
2. **Page Views** - Most visited pages
3. **User Demographics** - Location, language, device
4. **Acquisition** - Where users come from
5. **Engagement** - Time on site, bounce rate
6. **Conversions** - Custom events (form submissions, enquiries)

### Setting Up Conversions

1. Go to **Admin** → **Events**
2. Click **Create Event** or **Mark as conversion**
3. Mark important events like `contact_form_submit` as conversions
4. View conversion data in **Reports** → **Conversions**

## Troubleshooting

### Events not showing up?

1. **Check browser console** - Look for network requests to `google-analytics.com`
2. **Verify Measurement ID** - Ensure `G-ES9DCFWZJL` is correct in `index.html`
3. **Check ad blockers** - Disable browser extensions that block analytics
4. **Wait 24-48 hours** - Some reports have delays
5. **Use DebugView** - Go to Admin → DebugView in GA4 for real-time debugging

### Page views not tracking in SPA?

- Page views are tracked automatically via the `usePageTracking` hook
- The hook calls `gtag('config', 'G-ES9DCFWZJL', { page_path: '/path' })` on every route change
- Check browser console for any JavaScript errors

## Changing the Measurement ID

If you need to use a different GA4 property:

1. **Update `/index.html`** - Replace `G-ES9DCFWZJL` in both script URLs and config
2. **Update `/src/app/hooks/usePageTracking.tsx`** - Replace the measurement ID in the `gtag('config')` call

## Best Practices

✅ **DO:**
- Track meaningful user actions
- Use consistent event naming conventions
- Monitor weekly to identify trends
- Set up conversion tracking for business goals
- Use the `trackEvent()` helper for consistency

❌ **DON'T:**
- Track personally identifiable information (PII)
- Track sensitive data (passwords, credit cards)
- Over-track (creates noise in data)
- Ignore GDPR/privacy requirements
- Modify the gtag snippet in index.html unnecessarily

## Privacy Considerations

- Consider adding a cookie consent banner for GDPR compliance
- Update your Privacy Policy to mention Google Analytics usage
- GA4 provides IP anonymization by default
- Review [Google's data privacy practices](https://support.google.com/analytics/answer/6004245)

## Support

For Google Analytics support:
- [GA4 Documentation](https://support.google.com/analytics/answer/10089681)
- [GA4 Setup Guide](https://support.google.com/analytics/answer/9304153)
- [Event Tracking Guide](https://support.google.com/analytics/answer/9267735)
- [DebugView Guide](https://support.google.com/analytics/answer/7201382)

---

**Last Updated:** February 16, 2026  
**Version:** 2.0 - Simplified to standard gtag.js implementation  
**NetGains Technologies Pvt. Ltd.**
