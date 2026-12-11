import { Brain, Zap, ShieldCheck } from "lucide-react";
import { FeatureCard } from "../shared/FeatureCard";
import { SectionHeader } from "../shared/SectionHeader";

const features = [
  {
    icon: Brain,
    title: "Behavioral AI Detection",
    description: "Identifies phishing and impersonation attempts originating from compromised corporate networks — even when headers pass SPF/DKIM/DMARC checks."
  },
  {
    icon: Zap,
    title: "Real-Time Threat Response",
    description: "Continuously learns from attack patterns across networks to prevent emerging threats before they reach your inbox."
  },
  {
    icon: ShieldCheck,
    title: "Zero Trust Email Gateway",
    description: "Enforces identity verification, geo-anomaly detection, and adaptive access policies for every email flow."
  }
];

export function Features() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="The Solution — SpamFence™ Email Security"
          subtitle="Advanced AI-driven inbound email protection that catches sophisticated threats traditional filters miss."
        />
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              accentColor="#11a958"
              borderColor="#bad3c160"
            />
          ))}
        </div>
      </div>
    </section>
  );
}