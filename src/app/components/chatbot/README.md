# NetGains Product & Service Assistant

## Overview

The chatbot is a deterministic, browser-side product assistant. It answers questions from a curated NetGains knowledge catalog and does not use an LLM, external AI API, vector database, or additional backend service.

The existing chatbot interface remains in `ChatWidget.tsx`; product facts and query processing are separated so they can be reviewed and extended without changing the visual component.

## Files

- `ChatWidget.tsx` — existing UI, message state, session context, quick actions, CTA handling, and application navigation.
- `knowledgeBase.ts` — typed catalog of verified product descriptions, aliases, features, use cases, FAQs, commercial guidance, related products, routes, and contact-form identifiers.
- `responseEngine.ts` — normalization, tokenization, entity recognition, intent recognition, fuzzy matching, FAQ retrieval, confidence handling, response composition, and context updates.
- `types.ts` — shared message, knowledge, response, intent, CTA, and context types.
- `responseEngine.test.ts` — Node test-runner coverage for products, aliases, intent handling, context, comparisons, ambiguity, sales consent, and CTA formats.

## Knowledge sources

Catalog content is curated from the existing repository:

- `src/app/utils/productMetadata.ts`
- `src/app/utils/serviceRoutes.ts`
- Product feature and overview components
- Existing product FAQ components
- Existing pricing, migration, security, compliance, and hosting sections

The catalog currently covers:

- OfficeConnect
- SmartHybrid
- Microsoft 365
- Google Workspace
- SpamFence
- WAFence
- Data Loss Prevention
- eSigner.NET
- M3C Quantum
- M3C Promo
- Trove
- Trove.M365
- Trove.OfficeConnect
- FlexCloud
- DNSSync

Missing information is represented as contact or quotation guidance rather than inferred or generated facts.

## Response processing

`getChatbotResponse()` performs the following steps:

1. Normalizes case, punctuation, separators, accents, and whitespace.
2. Tokenizes the query and removes common stop words.
3. Scores canonical names and aliases using exact phrase matches and bounded Levenshtein token matching.
4. Detects the user intent independently from the product.
5. Uses the current conversation product when a follow-up is unambiguous.
6. Scores product FAQs using exact and fuzzy token overlap.
7. Recognizes standalone greetings, acknowledgements, and farewells.
8. Separates compound requirements and presents each relevant product or category option.
9. Returns a verified product answer, a focused clarification, or a bounded low-confidence response.

Supported intents include overview, features, benefits, pricing, migration, security, compliance, hosting, comparison, recommendation, demo, contact, company information, greetings, acknowledgements, and farewells.

Broad descriptions such as “business email” and “cloud infrastructure” are treated as category signals. Specific aliases such as “M365”, “G Suite”, “WAF”, and “private cloud” can identify a product.

## Conversation context

Context exists only in React state for the current mounted chatbot session. It tracks:

- Active product
- Previous relevant intent
- Products in a comparison
- Whether sales contact has been requested

No conversation or personal information is written to local storage, cookies, Supabase, or another persistence system.

## Navigation and lead generation

Chatbot CTAs use the application's existing `onNavigate` handler and canonical service routes.

Sales and demo CTAs navigate to:

```text
contact?service={serviceId}
```

`ContactPage.tsx` already reads that query parameter and preselects the matching service. Visitors then review and submit the existing contact form. The chatbot does not create leads directly.

The existing workflow remains:

```text
Contact form → Supabase contact-submissions endpoint → KV storage
→ Node.js email processor → SMTP notification
```

The chatbot does not claim that an email was delivered.

## Adding or updating knowledge

1. Update the corresponding entry in `knowledgeBase.ts`.
2. Use facts already approved on product pages or supplied by the product owner.
3. Add aliases only when they identify one product reliably.
4. Use category signals for broad needs that could match several products.
5. Add or update focused tests.
6. Run:

```bash
node --experimental-strip-types --test src/app/components/chatbot/responseEngine.test.ts
npm run build
```

## Current limitations

- Responses are limited to the curated catalog and do not generate new prose from external sources.
- The assistant does not persist conversation history.
- It does not store feedback or chatbot analytics.
- It does not submit contact information inside the widget.
- Trove.OfficeConnect does not currently have a separate canonical application route or contact-form service option, so its page/contact actions use the existing Trove destination.
