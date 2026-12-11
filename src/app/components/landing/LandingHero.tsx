import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, PlayCircle, CheckCircle2, Zap, Mail, Shield, Server, Globe, Layers, Radar, TrendingUp, Lock, Cloud, Database, Network, Workflow, DollarSign, Users } from "lucide-react";
import { useState, useEffect } from "react";
import microsoft365Logo from "@/assets/1e921ab8b769bb1ebfbc5cd05676543c0f774f88.png";
import googleWorkspaceLogo from "@/assets/707751446753a76b3c2470828084b4cdbc08cf1b.png";
import officeConnectLogo from "@/assets/fca9650c264573caf8cf3ced0f5cea4058fa449e.png";
import m3cLogo from "@/assets/9aa7ec0bcc6cc28f8856898200f65a5abcaaa61b.png";
import emailSolutionsLogo from "@/assets/7d190655b9120799047db7ea7ca5a33a5dea3e0f.png";
import emailSolutionsLogoNew from "@/assets/c79e7b9805d2a6855f4064a9309577ba0a21899f.png";
import emailSolutionsLogoUpdated from "@/assets/33f6c424961640d700040921739827e24510ef45.png";
import transactionalEmailLogo from "@/assets/b144d3335fe9a8bb98b354ec3314827e7389b6a8.png";
import m3cLogoNew from "@/assets/06a17880ee09fd7b89225b6d6726dc696bdbf0cc.png";
import m3cQuantumLogoUpdated from "@/assets/a803775bdbe66d3bf0e883fe725e73cfd9c1f449.png";
import m3cPromoLogoUpdated from "@/assets/75ccc72c1b7dc491e11c7493d902be8e1113fe11.png";
import troveLogo from "@/assets/78facc47cd887df58115e2ee93abdff5c4b7dcc2.png";
import troveLogoNew from "@/assets/9e4ec8de0ba46799ed67509a1b029a1d6c368358.png";
import troveLogoUpdated from "@/assets/20bd9d09d8b770885444829ff9a5c35c490e6ce7.png";
import dnsSyncLogo from "@/assets/14930b8f3ed7dfe8e849ee8ae115214fcefaa008.png";
import dnsSyncLogoUpdated from "@/assets/6b10b9762210ac8690fb2d4ef6f48e13f84c77f2.png";
import flexCloudLogo from "@/assets/e27c6f1461939c1df365cf3a3ab34648e622bebd.png";
import flexCloudLogoNew from "@/assets/732fdb56f6c4ce05da8ab5401d9340e7bd395891.png";
import smartHybridLogo from "@/assets/940224d825241619baae34c2e1765488a9ef3c5a.png";
import smartHybridLogoNew from "@/assets/5f90c64e8723e5247ab051817c3e9c4dc925d652.png";
import smartHybridLogoUpdated from "@/assets/01bbf79ac5326a91b1ea81a87351383bcab0b687.png";
import m3cPromoLogo from "@/assets/5364642ae14ebd880c32350c813a0f432b03334b.png";
import { ServiceSelectorPopup, Service } from "./ServiceSelectorPopup";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface LandingHeroProps {
  onNavigate?: (page: string) => void;
}

interface SlideCard {
  iconName: string;
  gradient: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  illustration?: string;
}

interface Slide {
  id: number;
  badge: string;
  accentColor: string;
  badgeIcon: string;
  badgeBg: string;
  badgeTextColor: string;
  badgeBorderColor: string;
  heading: string;
  headlineParts: { text: string; color: string | null }[];
  subheading: string;
  description: string;
  cards: SlideCard[];
  logoImage: string;
}

// Service slider data
const services: Slide[] = [
  {
    id: 1,
    badge: "Email Solutions",
    accentColor: "#226DB4",
    badgeIcon: "Mail",
    badgeBg: "bg-[#E8F1FA]",
    badgeTextColor: "text-[#226DB4]",
    badgeBorderColor: "border-[#226DB4]/20",
    heading: "Microsoft 365, Google Workspace, or OfficeConnect",
    headlineParts: [
      { text: "Microsoft 365, Google Workspace, or ", color: null },
      { text: "OfficeConnect", color: "#226DB4" }
    ],
    subheading: "Your choice, our expertise",
    description: "NetGains takes operational ownership of enterprise email, delivering same-day L1 resolution and managing Microsoft and Google escalations end-to-end — so your IT team doesn't have to.",
    cards: [
      {
        iconName: "Mail",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "OfficeConnect",
        subtitle: "Business email and collaboration platform with unified communication tools",
        badge: "Popular Choice",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]"
      },
      {
        iconName: "Cloud",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "Microsoft 365",
        subtitle: "Office Apps, Teams, and enterprise collaboration with premium licensing",
        badge: "Premium Suite",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]"
      },
      {
        iconName: "Globe",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Google Workspace",
        subtitle: "Gmail, Drive, Meet, and cloud productivity tools for modern teams",
        badge: "Cloud-Native",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      }
    ],
    logoImage: emailSolutionsLogoUpdated
  },
  {
    id: 2,
    badge: "Smart Hybrid Email",
    accentColor: "#089949",
    badgeIcon: "Network",
    badgeBg: "bg-[#E6F7EE]",
    badgeTextColor: "text-[#089949]",
    badgeBorderColor: "border-[#089949]/20",
    heading: "Cost-Smart Hybrid Email Solution",
    headlineParts: [
      { text: "Cost-Smart ", color: null },
      { text: "Hybrid Email", color: "#089949" },
      { text: " Solution", color: null }
    ],
    subheading: "One domain, smarter licensing—30-40% cost savings",
    description: "Give power users premium mailboxes (Microsoft 365 or Google Workspace). Keep everyone else efficient with OfficeConnect—unified management, one admin panel.",
    cards: [
      {
        iconName: "Network",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Seamless Integration",
        subtitle: "Cross-platform email management with intelligent routing",
        badge: "Flexible",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      },
      {
        iconName: "DollarSign",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "30-40% Cost Savings",
        subtitle: "Mixed pricing—premium for power users, standard for others",
        badge: "Smart Pricing",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]"
      },
      {
        iconName: "Shield",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "Unified Security",
        subtitle: "Single DLP policy across all platforms and users",
        badge: "Compliant",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]"
      }
    ],
    logoImage: smartHybridLogoUpdated
  },
  {
    id: 3,
    badge: "Transactional Email",
    accentColor: "#E42527",
    badgeIcon: "Zap",
    badgeBg: "bg-[#FEF2F2]",
    badgeTextColor: "text-[#E42527]",
    badgeBorderColor: "border-[#E42527]/20",
    heading: "Lightning-Fast Transactional Email API",
    headlineParts: [
      { text: "Lightning-Fast ", color: null },
      { text: "Transactional Email", color: "#E42527" },
      { text: " API", color: null }
    ],
    subheading: "M3C Quantum—Enterprise messaging platform with 99.99% uptime",
    description: "Multi-channel messaging orchestration for email, SMS, and WhatsApp from a single unified API. Perfect for order confirmations, password resets, and critical alerts.",
    cards: [
      {
        iconName: "Zap",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "Real-Time Delivery",
        subtitle: "Lightning-fast message delivery with intelligent channel failover",
        badge: "99.99% Uptime",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]"
      },
      {
        iconName: "Mail",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "Multi-Channel API",
        subtitle: "Email, SMS, and WhatsApp from a single REST API endpoint",
        badge: "Unified API",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]"
      },
      {
        iconName: "CheckCircle2",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Advanced Analytics",
        subtitle: "Real-time tracking and detailed delivery insights for every message",
        badge: "Data-Driven",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      }
    ],
    logoImage: m3cQuantumLogoUpdated
  },
  {
    id: 4,
    badge: "Email Marketing",
    accentColor: "#F9B21D",
    badgeIcon: "TrendingUp",
    badgeBg: "bg-[#FEF9E7]",
    badgeTextColor: "text-[#F9B21D]",
    badgeBorderColor: "border-[#F9B21D]/20",
    heading: "Professional Email Marketing at Scale",
    headlineParts: [
      { text: "Professional Email Marketing at ", color: null },
      { text: "Scale", color: "#F9B21D" }
    ],
    subheading: "M3C Promo—Powerful promotional email delivery platform",
    description: "Send promotional campaigns with advanced analytics, deliverability optimization, and compliance tools. Maximize ROI with data-driven email marketing.",
    cards: [
      {
        iconName: "TrendingUp",
        gradient: "from-[#F9B21D] to-[#D99A16]",
        title: "High-Volume Delivery",
        subtitle: "Send millions of emails with optimized delivery and high ROI",
        badge: "High ROI",
        badgeColor: "text-[#F9B21D] bg-[#FEF9E7]"
      },
      {
        iconName: "Mail",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "Real-Time Analytics",
        subtitle: "Data-driven campaign insights with detailed performance metrics",
        badge: "Data-Driven",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]"
      },
      {
        iconName: "CheckCircle2",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Inbox Optimization",
        subtitle: "Advanced deliverability ensuring 99% inbox placement rate",
        badge: "99% Success",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      }
    ],
    logoImage: m3cPromoLogoUpdated
  },
  {
    id: 5,
    badge: "Email Archival",
    accentColor: "#226DB4",
    badgeIcon: "Database",
    badgeBg: "bg-[#E8F1FA]",
    badgeTextColor: "text-[#226DB4]",
    badgeBorderColor: "border-[#226DB4]/20",
    heading: "Enterprise Email Archiving & eDiscovery",
    headlineParts: [
      { text: "Enterprise Email ", color: null },
      { text: "Archiving", color: "#226DB4" },
      { text: " & eDiscovery", color: null }
    ],
    subheading: "Trove.M365—Compliance-ready archival with instant search",
    description: "Automated email archiving for Microsoft 365 with tamper-proof storage, legal hold capabilities, and powerful eDiscovery tools. Ensure compliance and reduce litigation risks.",
    cards: [
      {
        iconName: "Database",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "Automated Archival",
        subtitle: "Real-time email archiving with tamper-proof storage and indexing",
        badge: "Compliant",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]",
        illustration: "database"
      },
      {
        iconName: "Lock",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "Legal Hold & Retention",
        subtitle: "Flexible retention policies with legal hold for litigation support",
        badge: "Secure",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]"
      },
      {
        iconName: "CheckCircle2",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Instant eDiscovery",
        subtitle: "Powerful search across archived emails with advanced filtering",
        badge: "Fast Search",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      }
    ],
    logoImage: troveLogoUpdated
  },
  {
    id: 6,
    badge: "DNS & Network",
    accentColor: "#F9B21D",
    badgeIcon: "Globe",
    badgeBg: "bg-[#FEF9E7]",
    badgeTextColor: "text-[#F9B21D]",
    badgeBorderColor: "border-[#F9B21D]/20",
    heading: "Zero-Downtime DNS Management",
    headlineParts: [
      { text: "Zero-Downtime DNS ", color: null },
      { text: "Management", color: "#F9B21D" }
    ],
    subheading: "DNSSync—The world's first multi-provider DNS orchestration",
    description: "Automated DNS synchronization across AWS Route53, Cloudflare, Google DNS, and Azure. Eliminate DNS downtime with intelligent failover and unified control.",
    cards: [
      {
        iconName: "Globe",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "DNSSync",
        subtitle: "Multi-provider DNS sync eliminating single points of failure",
        badge: "Industry First",
        badgeColor: "text-[#089949] bg-[#E6F7EE]"
      },
      {
        iconName: "Zap",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "Auto-Failover & Health Checks",
        subtitle: "Real-time monitoring with automatic failover for maximum availability",
        badge: "Real-time",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]"
      },
      {
        iconName: "Workflow",
        gradient: "from-[#F9B21D] to-[#D99A16]",
        title: "Unified Control Panel",
        subtitle: "Centralized dashboard for all DNS operations and monitoring",
        badge: "Unified",
        badgeColor: "text-[#F9B21D] bg-[#FEF9E7]"
      }
    ],
    logoImage: dnsSyncLogoUpdated
  },
  {
    id: 7,
    badge: "Cloud Infrastructure",
    accentColor: "#089949",
    badgeIcon: "Cloud",
    badgeBg: "bg-[#E6F7EE]",
    badgeTextColor: "text-[#089949]",
    badgeBorderColor: "border-[#089949]/20",
    heading: "FlexCloud Platform for Modern Enterprises",
    headlineParts: [
      { text: "FlexCloud Platform for ", color: null },
      { text: "Modern Enterprises", color: "#089949" }
    ],
    subheading: "Scalable infrastructure built for Indian businesses",
    description: "Auto-scaling resources, high-availability architecture, and robust infrastructure management. Built for performance, security, and compliance with Indian data regulations.",
    cards: [
      {
        iconName: "Server",
        gradient: "from-[#089949] to-[#067A3A]",
        title: "Auto-Scaling Infrastructure",
        subtitle: "Scale resources automatically based on demand with zero downtime",
        badge: "Scalable",
        badgeColor: "text-[#089949] bg-[#E6F7EE]",
        illustration: "server"
      },
      {
        iconName: "Database",
        gradient: "from-[#226DB4] to-[#1B5A94]",
        title: "India-Hosted Data Centers",
        subtitle: "Secure data hosting compliant with Indian regulations and standards",
        badge: "Compliant",
        badgeColor: "text-[#226DB4] bg-[#E8F1FA]",
        illustration: "database"
      },
      {
        iconName: "Layers",
        gradient: "from-[#E42527] to-[#B71C1E]",
        title: "High-Availability Load Balancing",
        subtitle: "Intelligent traffic distribution ensuring 99.99% uptime SLA",
        badge: "99.99% SLA",
        badgeColor: "text-[#E42527] bg-[#FEF2F2]",
        illustration: "loadbalancer"
      }
    ],
    logoImage: flexCloudLogoNew
  }
];

// Icon mapping
const iconMap: Record<string, any> = {
  Mail,
  Shield,
  Server,
  Globe,
  Layers,
  Radar,
  TrendingUp,
  Lock,
  Cloud,
  Database,
  Network,
  Workflow,
  CheckCircle2,
  Zap,
  DollarSign,
  Users
};

// Mapping of each slide to its navigable services
const slideServiceMapping: Record<number, Service[]> = {
  1: [ // Email Solutions - Multiple services
    {
      id: 1,
      name: "Microsoft 365",
      description: "Office Apps, Teams, and enterprise collaboration with premium licensing",
      icon: "Mail",
      accentColor: "#226DB4",
      route: "microsoft365"
    },
    {
      id: 2,
      name: "Google Workspace",
      description: "Gmail, Drive, Meet, and cloud productivity tools for modern teams",
      icon: "Globe",
      accentColor: "#089949",
      route: "googleworkspace"
    },
    {
      id: 3,
      name: "OfficeConnect",
      description: "Business email and collaboration platform with unified communication tools",
      icon: "Server",
      accentColor: "#226DB4",
      route: "officeconnect"
    }
  ],
  2: [ // Smart Hybrid Email - Single service
    {
      id: 4,
      name: "SmartHybrid Email",
      description: "Cost-smart hybrid solution mixing premium and standard mailboxes—30-40% savings",
      icon: "Network",
      accentColor: "#089949",
      route: "smarthybrid"
    }
  ],
  3: [ // Transactional Email - Single service
    {
      id: 5,
      name: "M3C Quantum",
      description: "Lightning-fast transactional email API for critical business communications",
      icon: "Zap",
      accentColor: "#E42527",
      route: "m3c"
    }
  ],
  4: [ // Email Marketing - Single service
    {
      id: 6,
      name: "M3C Promo",
      description: "Professional email marketing platform with advanced analytics and deliverability",
      icon: "TrendingUp",
      accentColor: "#F9B21D",
      route: "promo"
    }
  ],
  5: [ // Email Archival - Multiple services (Data Management)
    {
      id: 7,
      name: "Trove",
      description: "Email archiving and eDiscovery platform for compliance and legal hold",
      icon: "Database",
      accentColor: "#226DB4",
      route: "trove"
    },
    {
      id: 8,
      name: "Trove.M365",
      description: "Microsoft 365 email archiving solution with AI intelligence and compliance automation",
      icon: "Database",
      accentColor: "#8B5CF6",
      route: "trovem365"
    }
  ],
  6: [ // DNS & Network - Single service
    {
      id: 9,
      name: "DNSSync",
      description: "Zero-downtime DNS management with multi-provider orchestration",
      icon: "Radar",
      accentColor: "#F9B21D",
      route: "dnssync"
    }
  ],
  7: [ // Cloud Infrastructure - Single service
    {
      id: 10,
      name: "FlexCloud",
      description: "Scalable cloud infrastructure with auto-scaling and high-availability",
      icon: "Cloud",
      accentColor: "#089949",
      route: "flexcloud"
    }
  ]
};

export function LandingHero({ onNavigate }: LandingHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isServiceSelectorOpen, setIsServiceSelectorOpen] = useState(false);
  const [popupSlideId, setPopupSlideId] = useState<number>(1); // Frozen slide ID for popup content

  // Auto-play slider
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % services.length);
    }, 7000); // Change slide every 7 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentService = services[currentSlide];

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false); // Stop auto-play when user manually navigates
  };

  const renderIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent className="w-6 h-6 text-white" /> : null;
  };

  // Context-aware CTA handler
  const handleGetStartedClick = () => {
    // Sliders with multiple services (Email Solutions & Data Management)
    if (currentSlide === 0 || currentSlide === 4) {
      // Slider 1 (Email Solutions - index 0) or Slider 5 (Data Management - index 4)
      // Capture the current slide ID and open popup
      setPopupSlideId(currentSlide + 1);
      setIsServiceSelectorOpen(true);
    } else {
      // For all other sliders (2-4, 6-7), navigate directly to their single service page
      const slideServices = slideServiceMapping[currentSlide + 1];
      if (slideServices.length > 0) {
        onNavigate?.(getServiceRoute(slideServices[0].route));
      }
    }
  };

  // Get dynamic popup title based on frozen popup slide
  const getPopupTitle = () => {
    const popupService = services[popupSlideId - 1];
    return popupService ? `Get Started with ${popupService.badge}` : 'Get Started';
  };

  // Render abstract background illustrations
  const renderBackgroundIllustration = (type?: string, gradient?: string) => {
    if (!type) return null;
    
    const baseColor = gradient?.includes('[#226DB4]') ? '#226DB4' 
      : gradient?.includes('[#089949]') ? '#089949' 
      : gradient?.includes('[#E42527]') ? '#E42527' 
      : gradient?.includes('[#F9B21D]') ? '#F9B21D' 
      : '#226DB4';

    if (type === 'server') {
      return (
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 200 200" fill="none">
          <rect x="40" y="30" width="120" height="25" rx="4" fill={baseColor} />
          <rect x="40" y="65" width="120" height="25" rx="4" fill={baseColor} />
          <rect x="40" y="100" width="120" height="25" rx="4" fill={baseColor} />
          <circle cx="55" cy="42.5" r="3" fill="white" />
          <circle cx="55" cy="77.5" r="3" fill="white" />
          <circle cx="55" cy="112.5" r="3" fill="white" />
          <rect x="70" y="38" width="70" height="9" rx="2" fill="white" opacity="0.5" />
          <rect x="70" y="73" width="70" height="9" rx="2" fill="white" opacity="0.5" />
          <rect x="70" y="108" width="70" height="9" rx="2" fill="white" opacity="0.5" />
        </svg>
      );
    } else if (type === 'database') {
      return (
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 200 200" fill="none">
          <ellipse cx="100" cy="50" rx="60" ry="15" fill={baseColor} />
          <path d="M40 50 V100 Q40 110 100 110 Q160 110 160 100 V50" fill={baseColor} fillOpacity="0.6" />
          <ellipse cx="100" cy="100" rx="60" ry="10" fill={baseColor} />
          <path d="M40 100 V140 Q40 150 100 150 Q160 150 160 140 V100" fill={baseColor} fillOpacity="0.4" />
          <ellipse cx="100" cy="140" rx="60" ry="10" fill={baseColor} />
        </svg>
      );
    } else if (type === 'loadbalancer') {
      return (
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="50" r="20" fill={baseColor} />
          <circle cx="50" cy="130" r="15" fill={baseColor} opacity="0.7" />
          <circle cx="100" cy="150" r="15" fill={baseColor} opacity="0.7" />
          <circle cx="150" cy="130" r="15" fill={baseColor} opacity="0.7" />
          <path d="M100 70 L50 115" stroke={baseColor} strokeWidth="3" opacity="0.5" />
          <path d="M100 70 L100 135" stroke={baseColor} strokeWidth="3" opacity="0.5" />
          <path d="M100 70 L150 115" stroke={baseColor} strokeWidth="3" opacity="0.5" />
        </svg>
      );
    }
    return null;
  };

  return (
    <section className="relative bg-white pt-6 sm:pt-8 lg:pt-10 pb-6 sm:pb-8 lg:pb-10 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#E8F1FA] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 sm:w-96 lg:w-[500px] h-80 sm:h-96 lg:h-[500px] bg-[#E6F7EE] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-48 sm:w-56 lg:w-64 h-48 sm:h-56 lg:h-64 bg-[#FEF9E7] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full">
        <div className="max-w-7xl mx-auto h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center w-full">
            {/* Left Content */}
            <div className="order-1 lg:order-1">
              <h1 className="mb-3 text-left text-sm font-medium leading-snug text-gray-500 sm:text-base lg:text-lg">
                Enterprise Email, Cloud, Security and Compliance Solutions
              </h1>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Service Badge */}
                  <div className={`inline-flex items-center gap-2 ${currentService.badgeBg} ${currentService.badgeTextColor} border-2 ${currentService.badgeBorderColor} px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm sm:text-base shadow-sm`}>
                    {(() => {
                      const IconComponent = iconMap[currentService.badgeIcon];
                      return IconComponent ? <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" /> : null;
                    })()}
                    <span className="font-semibold">{currentService.badge}</span>
                    {currentService.badge === "Email Solutions" && (
                      <div className="flex items-center gap-1.5 ml-1">
                                 
                      </div>
                    )}
                  </div>

                  {/* Service Heading with Colored Highlights */}
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 text-[#1A1A1A] leading-tight">
                    {currentService.headlineParts.map((part, index) => (
                      part.color ? (
                        <span key={index} style={{ color: part.color }} className="font-bold">
                          {part.text}
                        </span>
                      ) : (
                        <span key={index}>{part.text}</span>
                      )
                    ))}
                  </h2>

                  {/* Service Subheading */}
                  <p className="text-lg sm:text-xl lg:text-2xl text-[#4A4A4A] mb-3 sm:mb-4">
                    {currentService.subheading}
                  </p>

                  {/* Service Description */}
                  <p className="text-base sm:text-lg text-[#7A7A7A] mb-4 sm:mb-6 leading-relaxed">
                    {currentService.description}
                  </p>

                  {/* Key Benefits */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-6 sm:mb-8">
                    {[
                      "24/7 Expert Support",
                      "India-Hosted Infrastructure",
                      "99.99% Uptime SLA",
                      "Enterprise-Grade Security",
                    ].map((benefit, index) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05, duration: 0.2 }}
                        className="flex items-center gap-2 sm:gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#089949] flex-shrink-0" />
                        <span className="text-sm sm:text-base text-[#4A4A4A]">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <motion.button
                      onClick={handleGetStartedClick}
                      style={{
                        backgroundColor: currentService.accentColor,
                      }}
                      className="text-white px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-95"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'brightness(0.9)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'brightness(1)';
                      }}
                    >
                      <span className="text-base sm:text-lg">Get Started</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Indicators */}
              <div className="flex items-center gap-2 sm:gap-3 mt-4">
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    onClick={() => handleDotClick(index)}
                    style={{
                      backgroundColor: index === currentSlide ? service.accentColor : '#E5E5E5'
                    }}
                    className={`h-3 rounded-full transition-all duration-200 flex items-center justify-center ${
                      index === currentSlide 
                        ? 'w-8 sm:w-12' 
                        : 'w-3 hover:opacity-60'
                    }`}
                    aria-label={`Go to ${service.badge} slide`}
                  />
                ))}
              </div>
            </div>

            {/* Right Content - Floating Cards */}
            <div className="relative block pt-0 order-2 lg:order-2">
              <div className="relative w-full h-auto lg:min-h-[540px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="hero-product-slider w-full"
                  >
                    {/* Layout container with conditional classes based on slide */}
                    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-6"
                    style={{
                      gridTemplateColumns: 'repeat(2, 224px)',
                      justifyContent: 'center'
                    }}>
                      {/* Empty Card - First Card */}
                      <motion.div
                        className="relative w-full lg:w-56 h-auto lg:h-56 bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-5 lg:p-4 border border-[#E5E5E5] overflow-hidden transition-shadow duration-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1, 
                          y: [0, 6, 0],
                        }}
                        transition={{
                          opacity: { duration: 0.3, delay: 0 },
                          y: {
                            duration: 4.5,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: 0,
                          }
                        }}
                        whileHover={{ 
                          y: -8,
                          boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
                          transition: { duration: 0.2, ease: "easeOut" }
                        }}
                      >
                        <div className="relative z-10 flex flex-col h-full items-center justify-center">
                          <img src={currentService.logoImage} alt={`${currentService.badge} Logo`} className="w-full h-full object-contain" />
                        </div>
                      </motion.div>

                      {/* Card 1 */}
                      <motion.div
                        className="relative w-full lg:w-56 h-auto lg:h-56 bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-5 lg:p-4 border border-[#E5E5E5] overflow-hidden transition-shadow duration-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1, 
                          y: [0, 6, 0],
                        }}
                        transition={{
                          opacity: { duration: 0.4, delay: 0 },
                          y: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: 0,
                          }
                        }}
                        whileHover={{ 
                          y: -8,
                          boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
                          transition: { duration: 0.2, ease: "easeOut" }
                        }}
                      >
                        {/* Background Illustration */}
                        <div className="absolute inset-0 pointer-events-none opacity-50">
                          {renderBackgroundIllustration(currentService.cards[0].illustration, currentService.cards[0].gradient)}
                        </div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className={`w-12 h-12 lg:w-11 lg:h-11 ${currentService.cards[0].title === "OfficeConnect" ? "" : `bg-gradient-to-br ${currentService.cards[0].gradient}`} rounded-xl flex items-center justify-center mb-3 lg:mb-2.5 shadow-lg flex-shrink-0`}>
                            {currentService.cards[0].title === "OfficeConnect" ? (
                              <img src={officeConnectLogo} alt="OfficeConnect" className="w-8 h-8 lg:w-7 lg:h-7 object-contain" />
                            ) : (
                              renderIcon(currentService.cards[0].iconName)
                            )}
                          </div>
                          <h3 className="text-lg lg:text-base mb-2 lg:mb-1.5 text-[#1A1A1A] leading-tight line-clamp-2">{currentService.cards[0].title}</h3>
                          <p className="text-sm lg:text-xs text-[#7A7A7A] mb-3 lg:mb-2.5 leading-snug line-clamp-3 flex-grow">{currentService.cards[0].subtitle}</p>
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${currentService.cards[0].badgeColor} flex-shrink-0 self-start`}>
                            <div className={`w-1.5 h-1.5 ${currentService.cards[0].badgeColor.split(' ')[0].replace('text-', 'bg-')} rounded-full animate-pulse`}></div>
                            <span>{currentService.cards[0].badge}</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Card 2 */}
                      <motion.div
                        className="relative w-full lg:w-56 h-auto lg:h-56 bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-5 lg:p-4 border border-[#E5E5E5] overflow-hidden transition-shadow duration-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1, 
                          y: [0, -6, 0],
                        }}
                        transition={{
                          opacity: { duration: 0.5, delay: 0.12 },
                          y: {
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: 0.12,
                          }
                        }}
                        whileHover={{ 
                          y: -8,
                          boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
                          transition: { duration: 0.2, ease: "easeOut" }
                        }}
                      >
                        {/* Background Illustration */}
                        <div className="absolute inset-0 pointer-events-none opacity-50">
                          {renderBackgroundIllustration(currentService.cards[1].illustration, currentService.cards[1].gradient)}
                        </div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className={`w-12 h-12 lg:w-11 lg:h-11 ${currentService.cards[1].title === "Microsoft 365" ? "" : `bg-gradient-to-br ${currentService.cards[1].gradient}`} rounded-xl flex items-center justify-center mb-3 lg:mb-2.5 shadow-lg flex-shrink-0`}>
                            {currentService.cards[1].title === "Microsoft 365" ? (
                              <img src={microsoft365Logo} alt="Microsoft 365" className="w-8 h-8 lg:w-7 lg:h-7 object-contain" />
                            ) : (
                              renderIcon(currentService.cards[1].iconName)
                            )}
                          </div>
                          <h3 className="text-lg lg:text-base mb-2 lg:mb-1.5 text-[#1A1A1A] leading-tight line-clamp-2">{currentService.cards[1].title}</h3>
                          <p className="text-sm lg:text-xs text-[#7A7A7A] mb-3 lg:mb-2.5 leading-snug line-clamp-3 flex-grow">{currentService.cards[1].subtitle}</p>
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${currentService.cards[1].badgeColor} flex-shrink-0 self-start`}>
                            <div className={`w-1.5 h-1.5 ${currentService.cards[1].badgeColor.split(' ')[0].replace('text-', 'bg-')} rounded-full animate-pulse`}></div>
                            <span>{currentService.cards[1].badge}</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Card 3 */}
                      <motion.div
                        className="relative w-full lg:w-56 h-auto lg:h-56 bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-5 lg:p-4 border border-[#E5E5E5] overflow-hidden transition-shadow duration-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1, 
                          y: [0, -6, 0],
                        }}
                        transition={{
                          opacity: { duration: 0.6, delay: 0.24 },
                          y: {
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: 0.24,
                          }
                        }}
                        whileHover={{ 
                          y: -8,
                          boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
                          transition: { duration: 0.2, ease: "easeOut" }
                        }}
                      >
                        {/* Background Illustration */}
                        <div className="absolute inset-0 pointer-events-none opacity-50">
                          {renderBackgroundIllustration(currentService.cards[2].illustration, currentService.cards[2].gradient)}
                        </div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className={`w-12 h-12 lg:w-11 lg:h-11 ${currentService.cards[2].title === "Google Workspace" ? "" : `bg-gradient-to-br ${currentService.cards[2].gradient}`} rounded-xl flex items-center justify-center mb-3 lg:mb-2.5 shadow-lg flex-shrink-0`}>
                            {currentService.cards[2].title === "Google Workspace" ? (
                              <img src={googleWorkspaceLogo} alt="Google Workspace" className="w-8 h-8 lg:w-7 lg:h-7 object-contain" />
                            ) : (
                              renderIcon(currentService.cards[2].iconName)
                            )}
                          </div>
                          <h3 className="text-lg lg:text-base mb-2 lg:mb-1.5 text-[#1A1A1A] leading-tight line-clamp-2">{currentService.cards[2].title}</h3>
                          <p className="text-sm lg:text-xs text-[#7A7A7A] mb-3 lg:mb-2.5 leading-snug line-clamp-3 flex-grow">{currentService.cards[2].subtitle}</p>
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${currentService.cards[2].badgeColor} flex-shrink-0 self-start`}>
                            <div className={`w-1.5 h-1.5 ${currentService.cards[2].badgeColor.split(' ')[0].replace('text-', 'bg-')} rounded-full animate-pulse`}></div>
                            <span>{currentService.cards[2].badge}</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Selector Popup */}
      <ServiceSelectorPopup
        isOpen={isServiceSelectorOpen}
        onClose={() => setIsServiceSelectorOpen(false)}
        onNavigate={onNavigate}
        services={slideServiceMapping[popupSlideId]}
        title={getPopupTitle()}
      />
    </section>
  );
}
