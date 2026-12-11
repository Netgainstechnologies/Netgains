import { 
  Zap, 
  BarChart3, 
  Code2, 
  Shield, 
  Mail, 
  Globe,
  FileCheck
} from "lucide-react";
import { FeatureCardWithList } from "../shared/FeatureCardWithList";
import { SectionHeader } from "../shared/SectionHeader";

export function FeaturesSection() {
  const features = [
    {
      icon: FileCheck,
      title: "DPDPA Compliance",
      description: "Built from the ground up to meet India's Digital Personal Data Protection Act requirements with complete data residency.",
      benefits: [
        "Indian data centers only",
        "Consent management",
        "Data localization ready"
      ]
    },
    {
      icon: Zap,
      title: "Lightning-Fast Delivery",
      description: "Send emails in under 5 seconds with our India-based infrastructure in Mumbai, Bangalore, and Hyderabad.",
      benefits: [
        "India edge network",
        "Automatic failover",
        "Priority queue processing"
      ]
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track every email with comprehensive logging, delivery status, opens, clicks, and bounce analytics - all stored in India.",
      benefits: [
        "Live delivery dashboard",
        "Bounce categorization",
        "Engagement tracking"
      ]
    },
    {
      icon: Code2,
      title: "Powerful APIs with Webhooks",
      description: "REST API and SMTP relay with comprehensive documentation, SDKs for popular languages, and webhook-driven event notifications.",
      benefits: [
        "RESTful API",
        "SMTP support",
        "Real-time webhooks"
      ]
    },
    {
      icon: Mail,
      title: "Template Management",
      description: "Create, version, and deploy email templates with dynamic variables and multi-language support including Indian languages.",
      benefits: [
        "HTML & plain text",
        "Variable substitution",
        "Template versioning"
      ]
    },
    {
      icon: Shield,
      title: "Advanced Security",
      description: "Enterprise-grade encryption, SPF/DKIM/DMARC authentication, and compliance with Indian regulations (IT Act, SEBI, RBI).",
      benefits: [
        "TLS encryption",
        "DKIM signing",
        "Indian compliance ready"
      ]
    },
    {
      icon: Globe,
      title: "Domain Management",
      description: "Manage multiple sending domains with dedicated Indian IPs, reputation monitoring, and automatic warmup.",
      benefits: [
        "Multi-domain support",
        "IP warmup automation",
        "Reputation monitoring"
      ]
    }
  ];

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Everything You Need for Transactional Email"
            subtitle="M3C.quantum provides enterprise-grade infrastructure and developer-friendly tools in one platform"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {features.map((feature, index) => (
              <FeatureCardWithList
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                benefits={feature.benefits}
                accentColor="#F54900"
                borderColor="#fed7aa"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}