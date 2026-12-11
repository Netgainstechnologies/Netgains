import assert from 'node:assert/strict';
import test from 'node:test';
import {
  detectRequirementIntents,
  resolveEnhancedChatIntent,
} from './chatIntents.ts';

test('handles common greetings without using the unknown-query fallback', () => {
  for (const greeting of ['Hi', 'Hello', 'Hey', 'Good morning']) {
    const response = resolveEnhancedChatIntent(greeting);
    assert.equal(response?.kind, 'greeting', greeting);
    assert.match(response?.text ?? '', /NetGains/);
  }
});

test('handles acknowledgements and farewells professionally', () => {
  for (const acknowledgement of ['Thank you', 'Thanks', 'Thanks for your help']) {
    assert.equal(
      resolveEnhancedChatIntent(acknowledgement)?.kind,
      'acknowledgement',
      acknowledgement
    );
  }

  for (const farewell of ['Bye', 'Goodbye', 'See you later']) {
    assert.equal(resolveEnhancedChatIntent(farewell)?.kind, 'farewell', farewell);
  }
});

test('recognizes business email and spam protection as separate requirements', () => {
  const response = resolveEnhancedChatIntent(
    'I need email hosting and spam protection'
  );

  assert.equal(response?.kind, 'multi-intent');
  assert.match(response?.text ?? '', /OfficeConnect/);
  assert.match(response?.text ?? '', /Microsoft 365/);
  assert.match(response?.text ?? '', /Google Workspace/);
  assert.match(response?.text ?? '', /SpamFence/);
});

test('recognizes more than two requirements from generic phrasing', () => {
  const requirements = detectRequirementIntents(
    'We want business email, phishing protection, and email archiving'
  );

  assert.deepEqual(
    requirements.map((requirement) => requirement.id),
    ['business-email', 'email-security', 'email-archiving']
  );
});

test('does not treat products in one requirement category as multiple intents', () => {
  const requirements = detectRequirementIntents(
    'Compare Microsoft 365 and Google Workspace'
  );

  assert.deepEqual(
    requirements.map((requirement) => requirement.id),
    ['business-email']
  );
  assert.equal(
    resolveEnhancedChatIntent('Compare Microsoft 365 and Google Workspace'),
    null
  );
});

test('does not let a greeting hide a product request', () => {
  assert.equal(
    resolveEnhancedChatIntent('Hello, tell me about DNSSync'),
    null
  );
});

test('returns null for unrelated text so existing chatbot rules remain active', () => {
  assert.equal(resolveEnhancedChatIntent('How much does it cost?'), null);
});
