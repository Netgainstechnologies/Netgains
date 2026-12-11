# NetGains Technologies — AI Development Guidelines

## 1. Strict Change Scope (Highest Priority)
- Modify ONLY the files and pages explicitly named in the user's prompt.
- Do NOT modify unrelated files, pages, components or modules.
- Do NOT refactor, rename, reformat or optimize unrelated code.
- If another file must be modified, STOP and request approval first.
- Work on one page or one clearly defined task per prompt.
- Never make additional improvements that were not requested.

## 2. Protect Shared Components and Modules
Do NOT modify these unless explicitly authorized:
- Shared Header, Footer and navigation components.
- App.tsx, routing, route aliases and URL handling.
- Global CSS, themes and design tokens.
- Shared forms and reusable components.
- Chatbot, analytics and Supabase integrations.
- Authentication and partner portal functionality.
- Other pages, products and business modules.

## 3. Preserve Existing UI and Functionality
- Preserve the existing design, layout, typography, spacing, colors and branding.
- Do NOT redesign or replace existing sections.
- Preserve all existing buttons, links, forms and validation.
- Preserve existing navigation and business logic.
- Maintain desktop, tablet and mobile responsiveness.
- Reuse existing components. Do NOT create duplicates.
- Do NOT remove existing content or functionality unless explicitly requested.

## 4. SEO and URL Protection
- Do NOT change page titles, meta descriptions, canonical URLs, robots directives, heading hierarchy or image alt text unless explicitly requested.
- Maintain exactly one primary H1 per page.
- Never change existing routes or URL slugs without approval.
- Keep UAT and production SEO configurations separate.
- UAT MUST remain noindex,nofollow, blocked by robots.txt and without a public sitemap.
- Never make UAT indexable.
- Production sitemap must contain only approved indexable URLs.
- Every sitemap URL must match the final canonical URL.

## 5. Security and Backend Protection
- Never expose, log or store passwords, access tokens, API secrets or sensitive credentials.
- Do NOT introduce fake authentication or demo success responses as real functionality.
- Do NOT change backend integrations, API contracts or database behaviour without approval.
- Preserve existing privacy, consent and security controls.
- Never replace a working backend integration with mock data.

## 6. Plan Before Implementation
- For larger changes, first provide the exact files you intend to modify and explain why.
- Do NOT start implementation until the user approves the plan.
- If the requested change requires modifications outside the approved scope, STOP and request approval.
- Use one page per prompt wherever possible.
- Do not combine unrelated tasks into one implementation.

## 7. Mandatory Validation After Every Change
- Check the affected page visually.
- Test desktop, tablet and mobile layouts.
- Test relevant links, buttons, forms and navigation.
- Check browser console for errors.
- Check build output for errors.
- Verify SEO metadata and prerendered HTML when relevant.
- Verify that unrelated pages and shared components remain unaffected.
- Do not claim a test passed unless it was actually performed.

## 8. Mandatory Completion Report
After every implementation, provide:
1. Exact list of files modified.
2. Reason for modifying each file.
3. Summary of changes implemented.
4. Existing functionality preserved.
5. Tests performed and actual results.
6. Any unresolved issues or additional files requiring approval.

**Final rule:** If a change exceeds the approved scope, STOP. Do not modify additional files without explicit user approval.