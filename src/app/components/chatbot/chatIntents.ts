import { productMetadata } from "../../utils/productMetadata.ts";

export interface ChatIntentResponse {
  kind: 'greeting' | 'acknowledgement' | 'farewell' | 'multi-intent';
  text: string;
  quickActions?: string[];
  ctaButtons?: { label: string; action: string }[];
}

interface RequirementIntent {
  id: string;
  label: string;
  productIds: string[];
  patterns: RegExp[];
}

const requirementIntents: RequirementIntent[] = [
  {
    id: 'business-email',
    label: 'Business email and collaboration',
    productIds: ['officeconnect', 'microsoft365', 'googleworkspace'],
    patterns: [
      /\bemail hosting\b/,
      /\bhosted email\b/,
      /\bbusiness email\b/,
      /\bcompany email\b/,
      /\bprofessional email\b/,
      /\bmail hosting\b/,
      /\bmailboxes?\b/,
      /\bofficeconnect\b/,
      /\bmicrosoft 365\b/,
      /\bgoogle workspace\b/,
    ],
  },
  {
    id: 'email-security',
    label: 'Email security and spam protection',
    productIds: ['spamfence'],
    patterns: [
      /\bspam protection\b/,
      /\bspam filter(?:ing)?\b/,
      /\banti[- ]?spam\b/,
      /\bemail security\b/,
      /\bphishing protection\b/,
      /\bmalware protection\b/,
      /\bspamfence\b/,
    ],
  },
  {
    id: 'data-protection',
    label: 'Data loss prevention',
    productIds: ['dlp'],
    patterns: [
      /\bdata loss prevention\b/,
      /\bdlp\b/,
      /\bdata leak(?:age)? protection\b/,
      /\bprevent(?:ing)? data leaks?\b/,
    ],
  },
  {
    id: 'email-archiving',
    label: 'Email archiving and retention',
    productIds: ['trove', 'troveofficeconnect'],
    patterns: [
      /\bemail archiv(?:e|es|ing)\b/,
      /\bmail archiv(?:e|es|ing)\b/,
      /\bemail retention\b/,
      /\btrove(?:\.officeconnect)?\b/,
    ],
  },
  {
    id: 'transactional-email',
    label: 'Transactional email delivery',
    productIds: ['m3c'],
    patterns: [
      /\btransactional email\b/,
      /\bemail api\b/,
      /\bemail webhooks?\b/,
      /\bm3c quantum\b/,
    ],
  },
  {
    id: 'dns',
    label: 'DNS orchestration and reliability',
    productIds: ['dnssync'],
    patterns: [
      /\bdnssync\b/,
      /\bdns orchestration\b/,
      /\bdns redundancy\b/,
      /\bmulti-provider dns\b/,
    ],
  },
  {
    id: 'cloud-infrastructure',
    label: 'Managed cloud infrastructure',
    productIds: ['flexcloud'],
    patterns: [
      /\bprivate cloud\b/,
      /\bcloud infrastructure\b/,
      /\bmanaged cloud\b/,
      /\bflexcloud\b/,
    ],
  },
];

const normalizeText = (text: string) =>
  text.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?,;:]+$/g, '');

export function detectRequirementIntents(userText: string): RequirementIntent[] {
  const normalized = normalizeText(userText);
  return requirementIntents.filter((intent) =>
    intent.patterns.some((pattern) => pattern.test(normalized))
  );
}

const formatProductNames = (productIds: string[]) =>
  productIds
    .map((productId) => productMetadata[productId]?.displayName)
    .filter((name): name is string => Boolean(name))
    .join(', ');

const buildMultiIntentResponse = (
  intents: RequirementIntent[]
): ChatIntentResponse => {
  const requirementList = intents
    .map((intent) => {
      const productNames = formatProductNames(intent.productIds);
      return `• ${intent.label}: ${productNames}`;
    })
    .join('\n');

  const ctaButtons = intents
    .flatMap((intent) => intent.productIds)
    .filter((productId, index, productIds) => productIds.indexOf(productId) === index)
    .slice(0, 4)
    .map((productId) => ({
      label: `View ${productMetadata[productId].displayName}`,
      action: productId,
    }));

  const clarificationOptions = intents
    .map((intent) => intent.label.toLowerCase())
    .join(' or ');

  return {
    kind: 'multi-intent',
    text:
      `I found multiple requirements in your message:\n\n${requirementList}\n\n` +
      `These requirements should be considered together rather than selecting only one product. ` +
      `Would you like to clarify ${clarificationOptions} first?`,
    quickActions: intents.map((intent) => `Tell me about ${intent.label}`),
    ctaButtons: [
      ...ctaButtons,
      { label: 'Talk to Sales', action: 'contact' },
    ],
  };
};

const getConversationalResponse = (
  normalized: string
): ChatIntentResponse | null => {
  const greetingPattern =
    /^(?:hi|hello|hey)(?: there)?$|^good (?:morning|afternoon|evening)$/;
  const acknowledgementPattern =
    /^(?:thank you|thanks)(?: so much| very much| a lot| for (?:your )?(?:help|assistance|information))?$/;
  const farewellPattern =
    /^(?:bye|goodbye|see you|see you later|bye for now|have a good day)$/;

  if (farewellPattern.test(normalized)) {
    return {
      kind: 'farewell',
      text: "Goodbye! Thank you for contacting NetGains. We're here whenever you need help with our products and services.",
      quickActions: ['Contact sales', 'View all products'],
    };
  }

  if (acknowledgementPattern.test(normalized)) {
    return {
      kind: 'acknowledgement',
      text: "You're welcome. I'm happy to help with any other questions about NetGains products and services.",
      quickActions: ['View all products', 'Compare solutions', 'Contact sales'],
    };
  }

  if (greetingPattern.test(normalized)) {
    const greeting = normalized.startsWith('good ')
      ? `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`
      : 'Hello';

    return {
      kind: 'greeting',
      text: `${greeting}! Welcome to NetGains. I can help you explore our products and services. What business requirement would you like to discuss?`,
      quickActions: [
        'Compare email solutions',
        'Explore email security',
        'View infrastructure solutions',
      ],
    };
  }

  return null;
};

export function resolveEnhancedChatIntent(
  userText: string
): ChatIntentResponse | null {
  const requirementMatches = detectRequirementIntents(userText);

  if (requirementMatches.length > 1) {
    return buildMultiIntentResponse(requirementMatches);
  }

  return getConversationalResponse(normalizeText(userText));
}
