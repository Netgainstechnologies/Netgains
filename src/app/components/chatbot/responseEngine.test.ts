import assert from 'node:assert/strict';
import test from 'node:test';
import { productKnowledge } from './knowledgeBase.ts';
import { createConversationContext, getChatbotResponse } from './responseEngine.ts';

test('recognizes every product in the knowledge base', () => {
  for (const product of productKnowledge) {
    const response = getChatbotResponse(`What is ${product.name}?`);
    assert.equal(response.context.activeProductId, product.id, product.name);
    assert.notEqual(response.confidence, 'low', product.name);
    assert.match(response.text, new RegExp(product.name.replace('.', '\\.'), 'i'), product.name);
  }
});

test('answers representative product and intent queries', () => {
  const cases = [
    ['What is OfficeConnect?', 'OfficeConnect'],
    ['Tell me about SmartHybrid.', 'SmartHybrid'],
    ['What are the features of SpamFence?', 'Behavioral'],
    ['How does WAFence work?', 'analyzes application traffic'],
    ['What is M3C Promo?', 'promotional email'],
    ['How much does DNSSync cost?', '\\$99'],
    ['Tell me about Trove.M365.', 'secondary archive'],
    ['Do you provide cloud infrastructure?', 'FlexCloud'],
    ['I need an email solution for my company.', 'Business Email'],
  ];

  for (const [query, expected] of cases) {
    assert.match(getChatbotResponse(query).text, new RegExp(expected, 'i'), query);
  }
});

test('only compares products for an explicit comparison intent', () => {
  const microsoft = getChatbotResponse('Tell me about Microsoft 365');
  assert.doesNotMatch(microsoft.text, /Google Workspace/i);

  const suiteComparison = getChatbotResponse('Compare Microsoft 365 and Google Workspace');
  assert.match(suiteComparison.text, /Microsoft 365/i);
  assert.match(suiteComparison.text, /Google Workspace/i);
  assert.deepEqual(
    new Set(suiteComparison.context.comparisonProductIds),
    new Set(['microsoft365', 'googleworkspace']),
  );

  const deliveryComparison = getChatbotResponse('What is the difference between M3C Promo and M3C Quantum?');
  assert.match(deliveryComparison.text, /M3C Promo/i);
  assert.match(deliveryComparison.text, /M3C Quantum/i);
});

test('supports aliases and basic spelling tolerance', () => {
  const aliases = [
    ['Tell me about M365', 'microsoft365'],
    ['What is Office 365?', 'microsoft365'],
    ['Do you support G Suite?', 'googleworkspace'],
    ['I need a web application firewall', 'wafence'],
    ['Tell me about anti spam', 'spamfence'],
    ['I need a transactional email API', 'm3c'],
    ['Tell me about a private cloud', 'flexcloud'],
    ['What is OffceConnect?', 'officeconnect'],
  ];

  for (const [query, expectedProduct] of aliases) {
    assert.equal(getChatbotResponse(query).context.activeProductId, expectedProduct, query);
  }
});

test('distinguishes Trove products', () => {
  assert.equal(getChatbotResponse('Tell me about Trove').context.activeProductId, 'trove');
  assert.equal(getChatbotResponse('Tell me about Trove.M365').context.activeProductId, 'trovem365');
  assert.equal(getChatbotResponse('Tell me about Trove.OfficeConnect').context.activeProductId, 'troveofficeconnect');
});

test('uses conversation context for follow-ups and product switching', () => {
  const officeConnect = getChatbotResponse('What is OfficeConnect?');
  const features = getChatbotResponse('What are its features?', officeConnect.context);
  assert.equal(features.intent, 'features');
  assert.equal(features.responseType, 'product-features');
  assert.match(features.text, /OfficeConnect[\s\S]*Key features:/i);

  const more = getChatbotResponse('Tell me more', officeConnect.context);
  assert.match(more.text, /OfficeConnect/i);

  const switched = getChatbotResponse('What about SpamFence?', officeConnect.context);
  assert.equal(switched.context.activeProductId, 'spamfence');
  assert.match(switched.text, /SpamFence/i);
});

test('handles sales interest with explicit consent and a preselected contact route', () => {
  const product = getChatbotResponse('Tell me about DNSSync');
  const interest = getChatbotResponse('I am interested in this product', product.context);
  assert.equal(interest.context.salesRequested, true);
  assert.match(interest.text, /Would you like/i);

  const consent = getChatbotResponse('Yes, contact sales', interest.context);
  assert.equal(consent.ctaButtons?.[0].action, 'contact:dnssync');

  for (const query of ['I want to request a quotation', 'I want to schedule a demo', 'Contact sales']) {
    const response = getChatbotResponse(query, product.context);
    assert.ok(response.ctaButtons?.some((cta) => cta.action.startsWith('contact')), query);
  }
});

test('asks focused questions for ambiguous requests', () => {
  const pricing = getChatbotResponse('How much does it cost?');
  assert.equal(pricing.confidence, 'medium');
  assert.match(pricing.text, /Which NetGains product/i);

  const comparison = getChatbotResponse('Compare solutions');
  assert.equal(comparison.confidence, 'medium');
  assert.match(comparison.text, /Which two/i);
});

test('returns a bounded low-confidence answer for unrelated questions', () => {
  const response = getChatbotResponse('Who won the football match yesterday?', createConversationContext());
  assert.equal(response.confidence, 'low');
  assert.match(response.text, /do not have verified information/i);
});

test('handles common conversational intents without using the unknown fallback', () => {
  const cases = [
    ['Hi', 'greeting', /how can i assist/i],
    ['Hello there!', 'greeting', /how can i assist/i],
    ['Hey', 'greeting', /how can i assist/i],
    ['Good morning', 'greeting', /how can i assist/i],
    ['Thank you', 'acknowledgement', /you.re welcome/i],
    ['Thanks very much for your help', 'acknowledgement', /you.re welcome/i],
    ['Bye', 'farewell', /goodbye/i],
  ] as const;

  for (const [query, intent, expected] of cases) {
    const response = getChatbotResponse(query);
    assert.equal(response.intent, intent, query);
    assert.equal(response.responseType, 'conversational', query);
    assert.equal(response.confidence, 'high', query);
    assert.match(response.text, expected, query);
    assert.doesNotMatch(response.text, /do not have verified information/i, query);
  }
});

test('recognizes multiple requirements without selecting only one product', () => {
  const cases = [
    {
      query: 'I need email hosting and spam protection.',
      expected: [/Business Email options/i, /OfficeConnect/i, /Microsoft 365/i, /SpamFence/i],
    },
    {
      query: 'We require email archiving plus protection from spam emails.',
      expected: [/Trove/i, /SpamFence/i],
    },
    {
      query: 'I want Microsoft 365 along with email archiving.',
      expected: [/Microsoft 365/i, /Trove/i],
    },
  ];

  for (const { query, expected } of cases) {
    const response = getChatbotResponse(query);
    assert.equal(response.responseType, 'multi-requirement', query);
    assert.equal(response.intent, 'recommendation', query);
    assert.equal(response.context.activeProductId, undefined, query);
    assert.match(response.text, /multiple requirements/i, query);
    for (const pattern of expected) assert.match(response.text, pattern, query);
  }
});

test('conversational prefixes do not hide a product requirement', () => {
  const response = getChatbotResponse('Hello, I need spam protection.');
  assert.equal(response.context.activeProductId, 'spamfence');
  assert.match(response.text, /SpamFence/i);
});

test('all generated actions use implemented action formats', () => {
  const queries = [
    'View all products',
    'Compare Microsoft 365 and Google Workspace',
    'DNSSync features',
    'DNSSync pricing',
    'Contact sales about DNSSync',
    'Schedule demo for OfficeConnect',
  ];

  for (const query of queries) {
    const response = getChatbotResponse(query);
    for (const cta of response.ctaButtons || []) {
      assert.match(cta.action, /^(product:|contact:|contact$|solutions$|about$)/, `${query}: ${cta.action}`);
    }
  }
});

test('explicit feature intent always uses the verified feature template', () => {
  const queries = [
    'Trove.M365 features',
    'What are the features of Trove.M365?',
    'List Trove.M365 capabilities.',
  ];
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about Google Workspace').context,
  ];

  for (const context of contexts) {
    for (const query of queries) {
      const response = getChatbotResponse(query, context);
      assert.equal(response.context.activeProductId, 'trovem365', query);
      assert.equal(response.intent, 'features', query);
      assert.equal(response.responseType, 'product-features', query);
      assert.match(response.text, /Key features:/i, query);
      assert.match(response.text, /Live IMAP access/i, query);
      assert.doesNotMatch(response.text, /^Yes\./i, query);
    }
  }
});

test('specific spam problems recommend SpamFence over generic email products', () => {
  const queries = [
    'How can I protect my company from spam emails?',
    'How do I stop spam emails?',
    'I need protection from unwanted emails.',
  ];
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about Google Workspace').context,
  ];

  for (const context of contexts) {
    for (const query of queries) {
      const response = getChatbotResponse(query, context);
      assert.equal(response.context.activeProductId, 'spamfence', query);
      assert.equal(response.intent, 'problem', query);
      assert.equal(response.responseType, 'product-recommendation', query);
      assert.match(response.text, /SpamFence/i, query);
      assert.match(response.text, /spam|phishing/i, query);
      assert.doesNotMatch(response.text, /^Google Workspace/i, query);
    }
  }
});

test('broad email recommendations ask for requirements instead of selecting a product', () => {
  const queries = [
    'Which email solution is best for my company?',
    'Which email platform should my organization use?',
    'Recommend an email solution for my business.',
  ];
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about M3C Quantum').context,
  ];

  for (const context of contexts) {
    for (const query of queries) {
      const response = getChatbotResponse(query, context);
      assert.equal(response.context.activeProductId, undefined, query);
      assert.equal(response.intent, 'recommendation', query);
      assert.equal(response.responseType, 'recommendation-clarification', query);
      assert.equal(response.confidence, 'medium', query);
      assert.match(response.text, /primary requirement|depends on/i, query);
      assert.ok((response.quickActions?.length || 0) >= 3, query);
      assert.doesNotMatch(response.text, /most relevant NetGains option/i, query);
    }
  }
});

test('problem requirements select the correct product and ignore unrelated context', () => {
  const cases = [
    {
      query: 'I want to send OTP emails.',
      product: 'm3c',
      intent: 'problem',
      responseType: 'product-recommendation',
      text: /M3C Quantum/i,
    },
    {
      query: 'I need to send marketing campaigns.',
      product: 'promo',
      intent: 'problem',
      responseType: 'product-recommendation',
      text: /M3C Promo/i,
    },
    {
      query: 'I need email archiving.',
      product: 'trove',
      intent: 'recommendation',
      responseType: 'product-recommendation',
      text: /Trove/i,
    },
    {
      query: 'I need protection for my web application.',
      product: 'wafence',
      intent: 'problem',
      responseType: 'product-recommendation',
      text: /WAFence/i,
    },
  ] as const;
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about OfficeConnect').context,
  ];

  for (const context of contexts) {
    for (const expected of cases) {
      const response = getChatbotResponse(expected.query, context);
      assert.equal(response.context.activeProductId, expected.product, expected.query);
      assert.equal(response.intent, expected.intent, expected.query);
      assert.equal(response.responseType, expected.responseType, expected.query);
      assert.match(response.text, expected.text, expected.query);
    }
  }
});

test('business email needs remain a category recommendation', () => {
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about M3C Promo').context,
  ];

  for (const context of contexts) {
    const response = getChatbotResponse('I want business email for my employees.', context);
    assert.equal(response.context.activeProductId, undefined);
    assert.equal(response.intent, 'recommendation');
    assert.equal(response.responseType, 'recommendation-clarification');
    assert.match(response.text, /OfficeConnect/i);
    assert.match(response.text, /Microsoft 365/i);
    assert.match(response.text, /Google Workspace/i);
    assert.doesNotMatch(response.text, /most relevant NetGains option/i);
  }
});

test('explicit security and pricing intents control the answer field', () => {
  const contexts = [
    createConversationContext(),
    getChatbotResponse('Tell me about SpamFence').context,
  ];

  for (const context of contexts) {
    const security = getChatbotResponse('What are the security features of Microsoft 365?', context);
    assert.equal(security.context.activeProductId, 'microsoft365');
    assert.equal(security.intent, 'security');
    assert.equal(security.responseType, 'product-detail');
    assert.match(security.text, /Security information for Microsoft 365/i);

    const pricing = getChatbotResponse('What is the pricing of DNSSync?', context);
    assert.equal(pricing.context.activeProductId, 'dnssync');
    assert.equal(pricing.intent, 'pricing');
    assert.equal(pricing.responseType, 'product-pricing');
    assert.match(pricing.text, /\$99/);
  }
});
