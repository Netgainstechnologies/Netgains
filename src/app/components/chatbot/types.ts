export type ChatIntent =
  | 'overview'
  | 'features'
  | 'benefits'
  | 'pricing'
  | 'migration'
  | 'security'
  | 'compliance'
  | 'hosting'
  | 'technical'
  | 'comparison'
  | 'recommendation'
  | 'problem'
  | 'demo'
  | 'contact'
  | 'company'
  | 'greeting'
  | 'acknowledgement'
  | 'farewell'
  | 'unknown';

export interface KnowledgeFAQ {
  question: string;
  answer: string;
  keywords?: string[];
}

export interface ProductKnowledge {
  id: string;
  name: string;
  aliases: string[];
  problemSignals?: string[];
  category: string;
  description: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  faqs: KnowledgeFAQ[];
  migration?: string;
  security?: string;
  compliance?: string;
  hosting?: string;
  pricing: string;
  relatedProducts: string[];
  route: string;
  contactServiceId: string;
}

export type ResponseType =
  | 'product-overview'
  | 'product-features'
  | 'product-benefits'
  | 'product-pricing'
  | 'product-detail'
  | 'product-recommendation'
  | 'comparison'
  | 'recommendation-clarification'
  | 'category-options'
  | 'sales-handoff'
  | 'company'
  | 'conversational'
  | 'multi-requirement'
  | 'clarification'
  | 'unknown';

export interface ConversationContext {
  activeProductId?: string;
  previousIntent?: ChatIntent;
  comparisonProductIds: string[];
  salesRequested: boolean;
}

export interface ChatCTA {
  label: string;
  action: string;
}

export interface EngineResponse {
  text: string;
  quickActions?: string[];
  ctaButtons?: ChatCTA[];
  confidence: 'high' | 'medium' | 'low';
  intent: ChatIntent;
  responseType: ResponseType;
  context: ConversationContext;
}

export interface Message {
  id: string;
  type: 'user' | 'ai';
  text: string;
  timestamp: Date;
  quickActions?: string[];
  ctaButtons?: ChatCTA[];
  feedbackGiven?: 'up' | 'down' | null;
}
