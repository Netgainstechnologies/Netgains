import { Brain, Target, Zap } from "lucide-react";
import { FeatureCard } from "../shared/FeatureCard";
import { SectionHeader } from "../shared/SectionHeader";

const features = [
  {
    icon: Brain,
    title: "Behavioral AI That Learns & Adapts",
    description: "Unlike rule-based DLP, our AI analyzes email behavior patterns, sender reputation, and contextual anomalies to catch sophisticated data exfiltration attempts — including zero-day threats and attacks from compromised trusted services like Salesforce and Microsoft 365."
  },
  {
    icon: Target,
    title: "High Accuracy, Zero Alert Fatigue",
    description: "Advanced machine learning reduces false positives by 95% compared to legacy DLP. Intelligent context-aware detection means your security team focuses on real threats, not endless policy tuning and alert triage."
  },
  {
    icon: Zap,
    title: "Real-Time Protection, Zero Setup",
    description: "Instant deployment with pre-built AI models trained on billions of emails. No regex configuration or complex rule writing required. Our AI detects sensitive data across 60+ types (PII, PHI, PCI-DSS) and adapts automatically as threats evolve."
  }
];

export function Features() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="The Solution — SpamFence™ DLP Security"
          subtitle="Next-generation AI DLP that goes beyond static rules to detect sophisticated data exfiltration attempts with behavioral intelligence — delivering enterprise-grade protection without the complexity."
        />
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              accentColor="#6366f1"
              borderColor="#bfdbfe"
            />
          ))}
        </div>
      </div>
    </section>
  );
}