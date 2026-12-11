import { companyOverview, knowledgeById, productKnowledge } from './knowledgeBase.ts';
import type {
  ChatIntent,
  ConversationContext,
  EngineResponse,
  KnowledgeFAQ,
  ProductKnowledge,
} from './types.ts';

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'about', 'can', 'could', 'do', 'does', 'for', 'from',
  'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'please', 'tell',
  'that', 'the', 'this', 'to', 'what', 'which', 'with', 'you', 'your', 'company',
  'business', 'solution', 'solutions', 'service', 'services', 'help',
]);

const INTENT_PHRASES: Record<ChatIntent, string[]> = {
  overview: ['what is', 'tell me about', 'overview', 'explain', 'tell me more'],
  features: ['feature', 'features', 'capability', 'capabilities', 'what does it do', 'how does it work', 'work'],
  benefits: ['benefit', 'benefits', 'advantage', 'advantages', 'why use', 'why choose'],
  pricing: ['price', 'pricing', 'cost', 'how much', 'quote', 'quotation'],
  migration: ['migration', 'migrate', 'move from', 'move to', 'switch', 'deployment', 'deploy', 'setup'],
  security: ['security', 'secure', 'protect', 'protection', 'phishing', 'spam', 'malware', 'ddos', 'firewall'],
  compliance: ['compliance', 'compliant', 'dpdpa', 'gdpr', 'hipaa', 'pci', 'legal hold', 'ediscovery'],
  hosting: ['hosted', 'hosting', 'data residency', 'india', 'data center', 'where is'],
  technical: ['how does', 'how do', 'supported providers', 'integration', 'integrate', 'api', 'failover', 'how it works'],
  comparison: ['compare', 'comparison', 'difference', 'different', ' vs ', ' versus ', 'better than'],
  recommendation: ['recommend', 'recommendation', 'best for', 'which product', 'which solution', 'which platform', 'should my organization use', 'i need', 'i want', 'looking for'],
  problem: [],
  demo: ['demo', 'demonstration', 'schedule a demo', 'book a demo'],
  contact: ['contact sales', 'talk to sales', 'speak to sales', 'sales team', 'contact me', 'call me', 'interested', 'request a quote', 'request quotation', 'request a quotation', 'want a quote'],
  company: ['about netgains', 'who is netgains', 'what does netgains', 'company information'],
  greeting: [],
  acknowledgement: [],
  farewell: [],
  unknown: [],
};

const CATEGORY_SIGNALS: Record<string, string[]> = {
  'Business Email': ['business email', 'email hosting', 'email solution', 'email platform', 'email for employees', 'employee email', 'collaboration', 'mail platform', 'productivity'],
  'Security & Compliance': ['security solution', 'compliance solution', 'protect email', 'data protection', 'archive solution'],
  'Cloud Infrastructure': ['cloud infrastructure', 'private cloud', 'managed infrastructure', 'application hosting'],
  'Infrastructure Tools': ['infrastructure tool', 'dns management', 'dns redundancy'],
};

const compact = (value: string) => value.replace(/\s+/g, '');

type MatchSource = 'canonical' | 'alias' | 'problem' | 'fuzzy';

interface ProductCandidate {
  product: ProductKnowledge;
  score: number;
  source: MatchSource;
}

interface ProductSelection {
  candidates: ProductCandidate[];
  ambiguous: boolean;
}

interface RequirementMatch {
  label: string;
  products: ProductKnowledge[];
  isCategory: boolean;
}

export function normalizeQuery(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[._/\\-]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s+]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(value: string): string[] {
  return normalizeQuery(value)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function levenshtein(left: string, right: string): number {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const current = [leftIndex];
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      current[rightIndex] = Math.min(
        current[rightIndex - 1] + 1,
        previous[rightIndex] + 1,
        previous[rightIndex - 1] + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      );
    }
    previous.splice(0, previous.length, ...current);
  }
  return previous[right.length];
}

function fuzzyTokenMatch(left: string, right: string): boolean {
  if (left === right) return true;
  if (left.length < 4 || right.length < 4) return false;
  const allowance = Math.max(left.length, right.length) >= 8 ? 2 : 1;
  return Math.abs(left.length - right.length) <= allowance && levenshtein(left, right) <= allowance;
}

function exactProductMatch(query: string, product: ProductKnowledge): ProductCandidate | null {
  const canonical = normalizeQuery(product.name);
  if (` ${query} `.includes(` ${canonical} `)) {
    return {
      product,
      score: 220 + tokenize(canonical).length * 10 + canonical.length / 10,
      source: 'canonical',
    };
  }

  let best = 0;
  for (const rawAlias of product.aliases) {
    const alias = normalizeQuery(rawAlias);
    if (` ${query} `.includes(` ${alias} `)) {
      best = Math.max(best, 180 + tokenize(alias).length * 8 + alias.length / 10);
    }
  }

  return best ? { product, score: best, source: 'alias' } : null;
}

function problemProductMatch(query: string, product: ProductKnowledge): ProductCandidate | null {
  let best = 0;
  for (const rawSignal of product.problemSignals || []) {
    const signal = normalizeQuery(rawSignal);
    if (` ${query} `.includes(` ${signal} `)) {
      best = Math.max(best, 150 + tokenize(signal).length * 8);
      continue;
    }

    const signalTokens = tokenize(signal);
    const queryTokens = new Set(tokenize(query));
    const matchingTokens = signalTokens.filter((signalToken) =>
      queryTokens.has(signalToken),
    ).length;
    if (signalTokens.length >= 2 && matchingTokens === signalTokens.length) {
      best = Math.max(best, 118 + matchingTokens * 6);
    }
  }
  return best ? { product, score: best, source: 'problem' } : null;
}

function fuzzyProductMatch(query: string, product: ProductKnowledge): ProductCandidate | null {
  const queryTokens = tokenize(query);
  let best = 0;

  for (const rawAlias of [product.name, ...product.aliases]) {
    const alias = normalizeQuery(rawAlias);
    const aliasTokens = tokenize(alias);
    if (!alias) continue;

    const fuzzyMatches = aliasTokens.filter((aliasToken) =>
      queryTokens.some((queryToken) => fuzzyTokenMatch(queryToken, aliasToken)),
    ).length;

    if (fuzzyMatches === aliasTokens.length && aliasTokens.length > 0) {
      best = Math.max(best, 80 + fuzzyMatches * 10);
    } else if (
      aliasTokens.length === 1 &&
      compact(query).includes(compact(alias)) &&
      alias.length >= 5
    ) {
      best = Math.max(best, 76);
    }
  }

  return best ? { product, score: best, source: 'fuzzy' } : null;
}

function normalizeCandidates(candidates: ProductCandidate[]): ProductCandidate[] {
  const matches = candidates.sort((left, right) => right.score - left.score);

  const specificTrove = matches.find(({ product }) =>
    product.id === 'trovem365' || product.id === 'troveofficeconnect');
  return specificTrove
    ? matches.filter(({ product }) => product.id !== 'trove')
    : matches;
}

function selectCandidates(candidates: ProductCandidate[], ambiguityGap: number): ProductSelection {
  const normalized = normalizeCandidates(candidates);
  return {
    candidates: normalized,
    ambiguous:
      normalized.length > 1 &&
      normalized[0].score - normalized[1].score <= ambiguityGap,
  };
}

function detectIntent(
  query: string,
  hasExplicitProduct: boolean,
  hasProblemMatch: boolean,
  context: ConversationContext,
): ChatIntent {
  if (/^(yes|yes please|sure|okay|ok|please do|contact me)$/.test(query) && context.salesRequested) {
    return 'contact';
  }

  const highPriority: ChatIntent[] = [
    'comparison',
    'demo',
    'contact',
    'pricing',
    'migration',
    'compliance',
    'hosting',
  ];
  const highPriorityMatch = highPriority.find((intent) =>
    INTENT_PHRASES[intent].some((phrase) =>
      ` ${query} `.includes(` ${normalizeQuery(phrase)} `),
    ),
  );
  if (highPriorityMatch) return highPriorityMatch;
  if (hasProblemMatch && !hasExplicitProduct) return 'problem';

  const remainingPriority: ChatIntent[] = [
    'security',
    'technical',
    'features',
    'benefits',
    'recommendation',
    'company',
    'overview',
  ];
  const matched = remainingPriority.find((intent) =>
    INTENT_PHRASES[intent].some((phrase) =>
      ` ${query} `.includes(` ${normalizeQuery(phrase)} `),
    ),
  );

  if (matched) return matched;
  if (hasExplicitProduct) return 'overview';
  if (/^(yes|no|tell me more|more|what about it)$/.test(query) && context.activeProductId) {
    return context.previousIntent === 'overview' ? 'features' : 'overview';
  }
  return 'unknown';
}

function categoryMatches(query: string): ProductKnowledge[] {
  const category = Object.entries(CATEGORY_SIGNALS).find(([, phrases]) =>
    phrases.some((phrase) => query.includes(normalizeQuery(phrase))),
  )?.[0];
  return category ? productKnowledge.filter((product) => product.category === category) : [];
}

function categoryMatch(query: string): { category: string; products: ProductKnowledge[] } | null {
  const category = Object.entries(CATEGORY_SIGNALS).find(([, phrases]) =>
    phrases.some((phrase) => query.includes(normalizeQuery(phrase))),
  )?.[0];
  return category
    ? { category, products: productKnowledge.filter((product) => product.category === category) }
    : null;
}

function requirementClauses(query: string): string[] {
  return query
    .replace(/\b(?:as well as|along with|together with)\b/g, '|')
    .replace(/\b(?:and|plus|also)\b/g, '|')
    .split(/[|,;]+/)
    .map((clause) => clause.replace(/^(?:i )?(?:also )?(?:need|want|require|am looking for)\s+/, '').trim())
    .filter(Boolean);
}

function findRequirementMatches(query: string): RequirementMatch[] {
  const matches: RequirementMatch[] = [];

  for (const clause of requirementClauses(query)) {
    const exact = selectCandidates(
      productKnowledge.map((product) => exactProductMatch(clause, product)).filter(Boolean) as ProductCandidate[],
      10,
    );
    const problem = selectCandidates(
      productKnowledge.map((product) => problemProductMatch(clause, product)).filter(Boolean) as ProductCandidate[],
      12,
    );
    const product = exact.candidates[0]?.product || problem.candidates[0]?.product;

    if (product) {
      matches.push({ label: product.name, products: [product], isCategory: false });
      continue;
    }

    const category = categoryMatch(clause);
    if (category) {
      matches.push({
        label: category.category,
        products: category.products.slice(0, 4),
        isCategory: true,
      });
    }
  }

  return matches.filter((match, index) =>
    matches.findIndex((candidate) =>
      candidate.label === match.label ||
      (!candidate.isCategory &&
        !match.isCategory &&
        candidate.products[0]?.id === match.products[0]?.id),
    ) === index,
  );
}

function overlapScore(query: string, text: string): number {
  const queryTokens = new Set(tokenize(query));
  const textTokens = new Set(tokenize(text));
  let score = 0;
  queryTokens.forEach((token) => {
    if (textTokens.has(token)) score += token.length >= 7 ? 3 : 2;
    else if ([...textTokens].some((candidate) => fuzzyTokenMatch(token, candidate))) score += 1;
  });
  return score;
}

function findFAQ(product: ProductKnowledge, query: string): { faq: KnowledgeFAQ; score: number } | null {
  const matches = product.faqs
    .map((faq) => ({
      faq,
      score: overlapScore(query, `${faq.question} ${faq.answer} ${(faq.keywords || []).join(' ')}`),
    }))
    .sort((left, right) => right.score - left.score);
  return matches[0]?.score >= 4 ? matches[0] : null;
}

function list(items: string[], limit = 5): string {
  return items.slice(0, limit).map((item) => `• ${item}`).join('\n');
}

function productCTAs(product: ProductKnowledge) {
  return [
    { label: `View ${product.name} Page`, action: `product:${product.id}` },
    { label: 'Contact Sales', action: `contact:${product.contactServiceId}` },
  ];
}

function quickActions(product: ProductKnowledge) {
  return [
    `${product.name} features`,
    `${product.name} pricing`,
    `Contact sales about ${product.name}`,
  ];
}

function comparisonResponse(
  products: ProductKnowledge[],
  context: ConversationContext,
): EngineResponse {
  if (products.length < 2) {
    const active = products[0];
    return {
      text: active
        ? `What would you like to compare ${active.name} with?`
        : 'Which two NetGains products would you like to compare?',
      quickActions: active
        ? active.relatedProducts.slice(0, 3).map((id) => `Compare ${active.name} and ${knowledgeById[id]?.name || id}`)
        : ['Compare Microsoft 365 and Google Workspace', 'Compare M3C Promo and M3C Quantum'],
      confidence: 'medium',
      intent: 'comparison',
      responseType: 'clarification',
      context: {
        ...context,
        activeProductId: active?.id || context.activeProductId,
        previousIntent: 'comparison',
        comparisonProductIds: active ? [active.id] : [],
      },
    };
  }

  const [first, second] = products;
  return {
    text:
      `${first.name}\n${first.description}\nBest suited to: ${first.useCases.slice(0, 2).join(' and ')}.\n\n` +
      `${second.name}\n${second.description}\nBest suited to: ${second.useCases.slice(0, 2).join(' and ')}.\n\n` +
      'The right choice depends on your users, workflow, security, and deployment requirements.',
    quickActions: [`${first.name} features`, `${second.name} features`, `Contact sales about ${first.name}`],
    ctaButtons: [
      { label: `View ${first.name}`, action: `product:${first.id}` },
      { label: `View ${second.name}`, action: `product:${second.id}` },
    ],
    confidence: 'high',
    intent: 'comparison',
    responseType: 'comparison',
    context: {
      ...context,
      activeProductId: first.id,
      previousIntent: 'comparison',
      comparisonProductIds: [first.id, second.id],
    },
  };
}

function productResponse(
  product: ProductKnowledge,
  intent: ChatIntent,
  query: string,
  context: ConversationContext,
): EngineResponse {
  const nextContext: ConversationContext = {
    ...context,
    activeProductId: product.id,
    previousIntent: intent,
    comparisonProductIds: [],
  };

  if (intent === 'demo' || intent === 'contact') {
    return {
      text: `I can help you connect with the NetGains sales team about ${product.name}. The existing contact form will preselect ${product.name}; you can review and submit your details there.`,
      ctaButtons: [{ label: intent === 'demo' ? 'Schedule Demo' : 'Contact Sales', action: `contact:${product.contactServiceId}` }],
      quickActions: [`Tell me more about ${product.name}`, `${product.name} pricing`],
      confidence: 'high',
      intent,
      responseType: 'sales-handoff',
      context: { ...nextContext, salesRequested: true },
    };
  }

  const faq = findFAQ(product, query);
  if (faq && intent === 'technical') {
    return {
      text: faq.faq.answer,
      quickActions: quickActions(product),
      ctaButtons: productCTAs(product),
      confidence: 'high',
      intent,
      responseType: 'product-detail',
      context: nextContext,
    };
  }

  let text: string;
  let responseType: EngineResponse['responseType'];
  switch (intent) {
    case 'features':
      text = `${product.description}\n\nKey features:\n${list(product.features)}`;
      responseType = 'product-features';
      break;
    case 'benefits':
      text = `Key benefits of ${product.name}:\n\n${list(product.benefits)}`;
      responseType = 'product-benefits';
      break;
    case 'pricing':
      text = product.pricing;
      responseType = 'product-pricing';
      break;
    case 'migration':
      text = product.migration || `Migration details for ${product.name} depend on the current environment. NetGains can assess the requirements and provide a verified migration plan.`;
      responseType = 'product-detail';
      break;
    case 'security':
      text = product.security
        ? `Security information for ${product.name}:\n\n${product.security}`
        : `Verified product-specific security details are not available in the current knowledge catalog. Please review the ${product.name} page or contact NetGains for an assessment.`;
      responseType = 'product-detail';
      break;
    case 'compliance':
      text = product.compliance || `Compliance suitability for ${product.name} depends on your requirements and deployment. Contact NetGains for verified details.`;
      responseType = 'product-detail';
      break;
    case 'hosting':
      text = product.hosting || `Hosting and data-residency details for ${product.name} should be confirmed with NetGains for the proposed deployment.`;
      responseType = 'product-detail';
      break;
    case 'technical':
      text = `${product.description}\n\nRelevant capabilities:\n${list(product.features, 4)}`;
      responseType = 'product-detail';
      break;
    case 'problem':
    case 'recommendation':
      text = `${product.name} is the most relevant NetGains option for that requirement.\n\n${product.description}\n\nRelevant capabilities:\n${list(product.features, 3)}`;
      responseType = 'product-recommendation';
      break;
    default:
      text = `${product.description}\n\nCommon uses:\n${list(product.useCases, 4)}`;
      responseType = 'product-overview';
  }

  return {
    text,
    quickActions: quickActions(product),
    ctaButtons: productCTAs(product),
    confidence: 'high',
    intent,
    responseType,
    context: nextContext,
  };
}

function categoryResponse(
  matches: ProductKnowledge[],
  query: string,
  context: ConversationContext,
): EngineResponse {
  const names = matches.map((product) => product.name);
  const category = matches[0]?.category || 'NetGains';
  return {
    text: `For ${category.toLowerCase()}, NetGains offers:\n\n${matches.map((product) => `• ${product.name}: ${product.description}`).join('\n')}\n\nWhich option would you like to explore?`,
    quickActions: names.slice(0, 4).map((name) => `Tell me about ${name}`),
    ctaButtons: [{ label: 'View All Solutions', action: 'solutions' }],
    confidence: overlapScore(query, category) > 0 ? 'high' : 'medium',
    intent: 'recommendation',
    responseType: 'category-options',
    context: { ...context, previousIntent: 'recommendation' },
  };
}

const EMAIL_RECOMMENDATION_ACTIONS = [
  'Business email for employees',
  'Migrate business email',
  'Send marketing campaigns',
  'Send transactional or OTP emails',
  'Protect email from spam and phishing',
  'Archive business email',
];

function emailRecommendationResponse(
  query: string,
  context: ConversationContext,
): EngineResponse {
  const businessEmailNeed = [
    'business email',
    'business email for employees',
    'email for employees',
    'employee email',
    'email platform',
  ].some((phrase) => query.includes(phrase));

  if (businessEmailNeed) {
    return {
      text:
        'For employee business email, NetGains offers OfficeConnect, Microsoft 365, Google Workspace, and SmartHybrid. ' +
        'The right option depends on your preferred productivity tools, user roles, data-residency needs, and whether you want one platform or a hybrid deployment.\n\n' +
        'Which direction best matches your organization?',
      quickActions: [
        'Tell me about OfficeConnect',
        'Compare Microsoft 365 and Google Workspace',
        'Tell me about SmartHybrid',
        'Contact sales',
      ],
      ctaButtons: [{ label: 'View All Email Solutions', action: 'solutions' }],
      confidence: 'medium',
      intent: 'recommendation',
      responseType: 'recommendation-clarification',
      context: {
        ...context,
        activeProductId: undefined,
        previousIntent: 'recommendation',
        comparisonProductIds: [],
      },
    };
  }

  return {
    text:
      'NetGains provides several different types of email solutions. To recommend the right one, I need to understand the primary requirement:\n\n' +
      '• Business email and collaboration for employees\n' +
      '• Migration from an existing email platform\n' +
      '• Promotional and marketing campaigns\n' +
      '• Transactional or OTP email delivery\n' +
      '• Spam and phishing protection\n' +
      '• Email archiving and retention',
    quickActions: EMAIL_RECOMMENDATION_ACTIONS,
    ctaButtons: [{ label: 'View All Email Solutions', action: 'solutions' }],
    confidence: 'medium',
    intent: 'recommendation',
    responseType: 'recommendation-clarification',
    context: {
      ...context,
      activeProductId: undefined,
      previousIntent: 'recommendation',
      comparisonProductIds: [],
    },
  };
}

function ambiguityResponse(
  candidates: ProductCandidate[],
  intent: ChatIntent,
  context: ConversationContext,
): EngineResponse {
  const choices = candidates.slice(0, 3).map(({ product }) => product);
  return {
    text: `That request could relate to more than one NetGains product. Which option did you mean?\n\n${choices.map((product) => `• ${product.name}: ${product.description}`).join('\n')}`,
    quickActions: choices.map((product) => `Tell me about ${product.name}`),
    confidence: 'medium',
    intent,
    responseType: 'clarification',
    context: { ...context, previousIntent: intent },
  };
}

function conversationalResponse(
  intent: 'greeting' | 'acknowledgement' | 'farewell',
  context: ConversationContext,
): EngineResponse {
  const responses = {
    greeting: 'Hello. I can help you explore NetGains products and services, compare options, or answer questions about features, pricing, migration, and security. How can I assist you?',
    acknowledgement: 'You’re welcome. Let me know if you would like help with another NetGains product or service.',
    farewell: 'Goodbye, and thank you for contacting NetGains. You’re welcome to return if you need further assistance.',
  };

  return {
    text: responses[intent],
    quickActions: intent === 'farewell'
      ? undefined
      : ['View all products', 'Compare solutions', 'Contact sales'],
    confidence: 'high',
    intent,
    responseType: 'conversational',
    context: { ...context, previousIntent: intent },
  };
}

function multiRequirementResponse(
  requirements: RequirementMatch[],
  context: ConversationContext,
): EngineResponse {
  const sections = requirements.map((requirement) => {
    if (requirement.isCategory) {
      return `${requirement.label} options:\n${requirement.products
        .map((product) => `• ${product.name}: ${product.description}`)
        .join('\n')}`;
    }

    const product = requirement.products[0];
    return `${requirement.label}:\n• ${product.description}`;
  });
  const specificProducts = requirements
    .filter((requirement) => !requirement.isCategory)
    .flatMap((requirement) => requirement.products);
  const actionProducts = requirements.flatMap((requirement) => requirement.products)
    .filter((product, index, products) =>
      products.findIndex((candidate) => candidate.id === product.id) === index,
    )
    .slice(0, 4);

  return {
    text:
      `You mentioned multiple requirements. Here are the relevant NetGains options from the product catalog:\n\n` +
      `${sections.join('\n\n')}\n\n` +
      'For the broader options, which platform or deployment direction best matches your organization?',
    quickActions: actionProducts.map((product) => `Tell me about ${product.name}`),
    ctaButtons: specificProducts.length === 1
      ? productCTAs(specificProducts[0])
      : [{ label: 'View All Solutions', action: 'solutions' }],
    confidence: 'medium',
    intent: 'recommendation',
    responseType: 'multi-requirement',
    context: {
      ...context,
      activeProductId: undefined,
      previousIntent: 'recommendation',
      comparisonProductIds: [],
    },
  };
}

export function createConversationContext(): ConversationContext {
  return {
    comparisonProductIds: [],
    salesRequested: false,
  };
}

export function getChatbotResponse(
  userText: string,
  currentContext: ConversationContext = createConversationContext(),
): EngineResponse {
  const query = normalizeQuery(userText);

  if (/^(?:hi|hello|hey|good (?:morning|afternoon|evening))(?: there)?$/.test(query)) {
    return conversationalResponse('greeting', currentContext);
  }
  if (/^(?:thank you|thanks)(?: very much| so much)?(?: for (?:your )?(?:help|assistance))?$/.test(query)) {
    return conversationalResponse('acknowledgement', currentContext);
  }
  if (/^(?:bye|goodbye|see you|see you later|have a good day)$/.test(query)) {
    return conversationalResponse('farewell', currentContext);
  }

  const exactSelection = selectCandidates(
    productKnowledge.map((product) => exactProductMatch(query, product)).filter(Boolean) as ProductCandidate[],
    10,
  );
  const problemSelection = selectCandidates(
    productKnowledge.map((product) => problemProductMatch(query, product)).filter(Boolean) as ProductCandidate[],
    12,
  );
  const categoryProducts = categoryMatches(query);
  const activeProduct = currentContext.activeProductId
    ? knowledgeById[currentContext.activeProductId]
    : undefined;
  const intent = detectIntent(
    query,
    exactSelection.candidates.length > 0,
    problemSelection.candidates.length > 0,
    currentContext,
  );
  const exactProducts = exactSelection.candidates.map(({ product }) => product);

  if (/^(view|show|explore) (all )?(products|solutions|services)$/.test(query)) {
    return {
      text: `NetGains offers:\n\n${productKnowledge.map((product) => `• ${product.name} — ${product.category}`).join('\n')}\n\nChoose a product to learn more.`,
      quickActions: ['OfficeConnect', 'SpamFence', 'FlexCloud', 'DNSSync'],
      ctaButtons: [{ label: 'View All Solutions', action: 'solutions' }],
      confidence: 'high',
      intent: 'overview',
      responseType: 'category-options',
      context: { ...currentContext, previousIntent: 'overview' },
    };
  }

  if (/^(no|no thanks|not now)$/.test(query) && currentContext.salesRequested) {
    return {
      text: 'No problem. I can continue helping with product features, pricing guidance, migration, security, or comparisons.',
      quickActions: activeProduct ? quickActions(activeProduct) : ['View all products', 'Compare solutions'],
      confidence: 'high',
      intent: 'contact',
      responseType: 'clarification',
      context: { ...currentContext, salesRequested: false },
    };
  }

  if (
    /^(yes\b|sure\b|okay\b|ok\b|please do\b|contact me\b)/.test(query) &&
    currentContext.salesRequested
  ) {
    return activeProduct
      ? productResponse(activeProduct, 'contact', query, currentContext)
      : {
          text: 'Use the existing NetGains contact form to send your request to the sales team.',
          ctaButtons: [{ label: 'Contact Sales', action: 'contact' }],
          confidence: 'high',
          intent: 'contact',
          responseType: 'sales-handoff',
          context: { ...currentContext, previousIntent: 'contact' },
        };
  }

  if (intent === 'company') {
    return {
      text: companyOverview,
      quickActions: ['View all products', 'I need an email solution', 'Contact sales'],
      ctaButtons: [{ label: 'About NetGains', action: 'about' }],
      confidence: 'high',
      intent: 'company',
      responseType: 'company',
      context: { ...currentContext, previousIntent: 'company' },
    };
  }

  if (intent === 'comparison') {
    const products = exactProducts.length
      ? exactProducts
      : currentContext.comparisonProductIds.map((id) => knowledgeById[id]).filter(Boolean);
    return comparisonResponse(products, currentContext);
  }

  const requirementMatches = findRequirementMatches(query);
  if (
    ['problem', 'recommendation', 'security', 'hosting', 'unknown'].includes(intent) &&
    requirementMatches.length > 1
  ) {
    return multiRequirementResponse(requirementMatches, currentContext);
  }

  const isInterestOnly = /\b(i am interested|i'm interested|interested in this|sounds good)\b/.test(query);
  const contextualFollowUp =
    isInterestOnly ||
    /^(tell me more|more|what about it|what are its|how much|is it|can it|does it)/.test(query) ||
    (!exactProducts.length &&
      !problemSelection.candidates.length &&
      !categoryProducts.length &&
      ['features', 'benefits', 'pricing', 'migration', 'security', 'compliance', 'hosting', 'technical'].includes(intent));

  if (exactSelection.ambiguous) {
    return ambiguityResponse(exactSelection.candidates, intent, currentContext);
  }

  if (!exactProducts.length && problemSelection.ambiguous) {
    return ambiguityResponse(problemSelection.candidates, intent, currentContext);
  }

  const problemProduct = problemSelection.candidates[0]?.product;
  const fuzzySelection =
    !exactProducts.length && !problemProduct && !categoryProducts.length
      ? selectCandidates(
          productKnowledge.map((product) => fuzzyProductMatch(query, product)).filter(Boolean) as ProductCandidate[],
          10,
        )
      : { candidates: [], ambiguous: false };

  if (fuzzySelection.ambiguous) {
    return ambiguityResponse(fuzzySelection.candidates, intent, currentContext);
  }

  const resolvedProduct =
    exactProducts[0] ||
    problemProduct ||
    (contextualFollowUp ? activeProduct : undefined) ||
    fuzzySelection.candidates[0]?.product;
  if (isInterestOnly && resolvedProduct) {
    return {
      text: `Would you like the NetGains sales team to contact you about ${resolvedProduct.name}?`,
      quickActions: ['Yes, contact sales', 'No, tell me more'],
      confidence: 'high',
      intent: 'contact',
      responseType: 'clarification',
      context: {
        ...currentContext,
        activeProductId: resolvedProduct.id,
        previousIntent: 'contact',
        salesRequested: true,
      },
    };
  }

  if ((intent === 'demo' || intent === 'contact') && !resolvedProduct) {
    return {
      text: 'I can take you to the existing NetGains contact form. Which product or service are you interested in? You can also continue without selecting one.',
      quickActions: ['Microsoft 365', 'OfficeConnect', 'FlexCloud', 'DNSSync'],
      ctaButtons: [{ label: intent === 'demo' ? 'Schedule Demo' : 'Contact Sales', action: 'contact' }],
      confidence: 'high',
      intent,
      responseType: 'sales-handoff',
      context: { ...currentContext, previousIntent: intent, salesRequested: true },
    };
  }

  if (resolvedProduct) {
    return productResponse(resolvedProduct, intent === 'unknown' ? 'overview' : intent, query, currentContext);
  }

  const isEmailRecommendation =
    intent === 'recommendation' &&
    (categoryProducts.some((product) => product.category === 'Business Email') ||
      query.includes('email'));
  if (isEmailRecommendation) {
    return emailRecommendationResponse(query, currentContext);
  }

  if (intent === 'recommendation') {
    return {
      text: 'I can narrow this down. Are you looking for business email and collaboration, security and compliance, cloud infrastructure, DNS management, email delivery, or archiving?',
      quickActions: ['Business email solutions', 'Security and compliance solutions', 'Cloud infrastructure', 'Email archiving'],
      ctaButtons: [{ label: 'View All Solutions', action: 'solutions' }],
      confidence: 'medium',
      intent: 'recommendation',
      responseType: 'recommendation-clarification',
      context: { ...currentContext, previousIntent: 'recommendation' },
    };
  }

  if (categoryProducts.length > 0) {
    return categoryResponse(categoryProducts, query, currentContext);
  }

  if (intent === 'pricing' && !activeProduct) {
    return {
      text: 'Pricing is product-specific. Which NetGains product would you like pricing information for?',
      quickActions: ['DNSSync pricing', 'Microsoft 365 pricing', 'OfficeConnect pricing', 'FlexCloud pricing'],
      confidence: 'medium',
      intent: 'pricing',
      responseType: 'clarification',
      context: { ...currentContext, previousIntent: 'pricing' },
    };
  }

  return {
    text: 'I do not have verified information for that topic in the NetGains product catalog. I can help with NetGains products, features, pricing guidance, migration, security, comparisons, demos, or sales contact.',
    quickActions: ['View all products', 'Compare solutions', 'Contact sales'],
    ctaButtons: [{ label: 'Explore Products', action: 'solutions' }],
    confidence: 'low',
    intent: 'unknown',
    responseType: 'unknown',
    context: { ...currentContext, previousIntent: 'unknown' },
  };
}
