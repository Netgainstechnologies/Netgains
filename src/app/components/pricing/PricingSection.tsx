/**
 * Complete Pricing Section Example
 * Demonstrates currency toggle and pricing display integration
 */

import { useCurrency } from '../../utils/useCurrency';
import { CurrencyToggle } from './CurrencyToggle';
import { PricingCard } from './PricingDisplay';
import { PriceData } from '../../utils/currency';

interface PricingPlan {
  id: string;
  name: string;
  prices: PriceData;
  features: string[];
  highlighted?: boolean;
}

// Example pricing plans (replace with your actual pricing)
const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    prices: {
      INR: 9999,
      USD: 149
    },
    features: [
      '50,000 emails per month',
      'Email authentication (SPF, DKIM, DMARC)',
      'Basic analytics and reporting',
      'Email support',
      '99.9% uptime SLA'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    prices: {
      INR: 19999,
      USD: 299
    },
    features: [
      '200,000 emails per month',
      'Advanced email authentication',
      'Dedicated IP address',
      'Advanced analytics & insights',
      'Priority support',
      '99.95% uptime SLA',
      'Custom branding'
    ],
    highlighted: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    prices: {
      INR: 49999,
      USD: 749
    },
    features: [
      '1,000,000+ emails per month',
      'Multiple dedicated IPs',
      'Advanced security features',
      'Real-time analytics',
      'Dedicated account manager',
      '99.99% uptime SLA',
      'Custom integrations',
      'White-label options'
    ]
  }
];

export function PricingSection() {
  const { currency, setCurrency } = useCurrency();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="mb-4 text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include our core features and 24/7 support.
          </p>

          {/* Currency Toggle */}
          <CurrencyToggle
            currentCurrency={currency}
            onCurrencyChange={setCurrency}
            showHelper={true}
          />
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              title={plan.name}
              prices={plan.prices}
              currency={currency}
              period="month"
              features={plan.features}
              highlighted={plan.highlighted}
              ctaText={plan.highlighted ? 'Start Free Trial' : 'Get Started'}
              onCtaClick={() => {
                console.log(`Selected plan: ${plan.name} in ${currency}`);
                // Handle CTA click - navigate to signup, etc.
              }}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Minimal pricing section (2-column layout)
 */
export function PricingSectionCompact() {
  const { currency, setCurrency } = useCurrency();

  const compactPlans = PRICING_PLANS.slice(0, 2); // Show only first 2 plans

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="mb-3 text-gray-900">
            Choose Your Plan
          </h3>
          
          <CurrencyToggle
            currentCurrency={currency}
            onCurrencyChange={setCurrency}
            showHelper={true}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {compactPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              title={plan.name}
              prices={plan.prices}
              currency={currency}
              period="month"
              features={plan.features.slice(0, 5)} // Show only first 5 features
              highlighted={plan.highlighted}
              onCtaClick={() => {
                console.log(`Selected plan: ${plan.name} in ${currency}`);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
