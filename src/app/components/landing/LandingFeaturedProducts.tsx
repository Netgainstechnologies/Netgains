import { motion } from "motion/react";
import { FileSignature, Shield, Zap, Cloud, ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface LandingFeaturedProductsProps {
  onNavigate?: (page: string) => void;
}

export function LandingFeaturedProducts({ onNavigate }: LandingFeaturedProductsProps) {
  const featuredProducts = [
    {
      name: "eSigner.NET",
      tagline: "Digital Contract Signing",
      description: "Enterprise-grade digital contract signing and delivery platform with Class III certificate support.",
      icon: FileSignature,
      gradient: "from-blue-600 to-indigo-600",
      bgGradient: "from-blue-50 to-indigo-50",
      stats: [
        { value: "60K", label: "Contracts/Hour" },
        { value: "100%", label: "Web-Based" },
        { value: "Class III", label: "Certificates" },
      ],
      features: [
        "Sign & encrypt emails with attachments",
        "Independent SMTP gateway",
        "Multi-user access control",
        "NSE, BSE, MCX, NCDEX compatible",
      ],
      page: getServiceRoute("esigner"),
    },
    {
      name: "SpamFence",
      tagline: "AI-Powered Email Security",
      description: "Advanced email security solution protecting your business from spam, phishing, malware, and sophisticated threats.",
      icon: Shield,
      gradient: "from-purple-600 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
      stats: [
        { value: "99.9%", label: "Accuracy" },
        { value: "<1ms", label: "Scan Time" },
        { value: "0.01%", label: "False Positive" },
      ],
      features: [
        "AI-powered threat detection",
        "Real-time malware scanning",
        "SOC 2 & ISO 27001 compliant",
        "Zero-day threat protection",
      ],
      page: getServiceRoute("spamfence"),
    },
    {
      name: "M3C Quantum",
      tagline: "Transactional Email API",
      description: "Lightning-fast transactional email platform with 99.99% uptime SLA and real-time delivery tracking.",
      icon: Zap,
      gradient: "from-orange-600 to-red-600",
      bgGradient: "from-orange-50 to-red-50",
      stats: [
        { value: "99.99%", label: "Uptime SLA" },
        { value: "<100ms", label: "API Response" },
        { value: "Real-time", label: "Webhooks" },
      ],
      features: [
        "REST API with SDKs",
        "Real-time delivery tracking",
        "Advanced analytics dashboard",
        "DPDPA-ready infrastructure",
      ],
      page: getServiceRoute("m3c"),
    },
  ];

  return null;
}