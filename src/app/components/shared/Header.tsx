import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ChevronDown,
  Mail,
  Cloud,
  Users,
  FileText,
  Shield,
  Zap,
  BookOpen,
  Briefcase,
  ArrowRight,
  Building2,
  Server,
  Globe,
  Package,
  Database,
  TrendingUp,
  LogOut,
} from "lucide-react";
import logoImage from "@/assets/a3f4e27285049d68939f3fb5b401c7e8f710b34f.png";
import microsoft365Logo from "@/assets/1e921ab8b769bb1ebfbc5cd05676543c0f774f88.png";
import googleWorkspaceLogo from "@/assets/707751446753a76b3c2470828084b4cdbc08cf1b.png";
import officeConnectLogo from "@/assets/fca9650c264573caf8cf3ced0f5cea4058fa449e.png";
import spamFenceLogo from "@/assets/9f81a4c1326dff66d005eac28623762e7ffe37e8.png";
import waFenceLogo from "@/assets/3ce28e6df964b15dfe48b2e30c4f775cdbca7f72.png";
import dlpLogo from "@/assets/ee08698ee8c5e208c4449005d37a0c71e6eb4090.png";
import esignerLogo from "@/assets/1aee905c8ffd4e071972957ca9bbf28d2be5a671.png";
import troveLogo from "@/assets/64267e627e614125bf6a90f67464d35883bc0424.png";
import flexCloudLogo from "@/assets/401a962d05682cfabeaca99e0824c59fbe029b61.png";
import dnsSyncLogo from "@/assets/9218bb85d595ef5a6bf928029d9960765df5ba98.png";
import m3cLogo from "@/assets/9aa7ec0bcc6cc28f8856898200f65a5abcaaa61b.png";
import { getServiceRoute, getResourceRoute } from "../../utils/serviceRoutes";

interface HeaderProps {
  activeService?: string;
  onNavigate?: (page: string) => void;
}

// NetGains Header - Navigation Component
export function Header({
  activeService = "M3C Quantum",
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Business Email");
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "Business Email",
    "Email Security",
    "Transactional Email",
    "Marketing Solutions",
    "Data Management",
    "Infrastructure"
  ]);
  const [isMobile, setIsMobile] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const productsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  // Check authentication status
  useEffect(() => {
    const checkAuth = () => {
      const authToken = localStorage.getItem('netgains_auth_token');
      setIsAuthenticated(!!authToken);
    };
    
    checkAuth();
    
    // Listen for storage changes (if user logs in/out in another tab)
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Handle logout
  const handleLogout = () => {
    // Clear all auth data from localStorage
    localStorage.removeItem('netgains_auth_token');
    localStorage.removeItem('netgains_user_email');
    localStorage.removeItem('netgains_user_name');
    localStorage.removeItem('netgains_company_name');
    
    // Update auth state
    setIsAuthenticated(false);
    
    // Close mobile menu if open
    setMobileMenuOpen(false);
    
    // Redirect to home
    onNavigate?.('home');
  };

  // Track if screen is mobile for sticky header
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile(); // Initial check
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle scroll for enhanced header styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Close products menu on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && productsMenuOpen) {
        setProductsMenuOpen(false);
        productsButtonRef.current?.focus();
      }
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [productsMenuOpen, mobileMenuOpen]);

  /* ---------------- SERVICES ---------------- */

  const serviceCategories = [
    {
      name: "Business Email",
      description: "Enterprise email solutions for modern businesses",
      icon: Mail,
      iconColor: "text-[#226DB4]",
      iconBg: "bg-[#226DB4]",
      services: [
        { 
          name: "Microsoft 365", 
          id: "microsoft365", 
          description: "Office Apps & Microsoft Teams collaboration", 
          icon: Mail, 
          logo: microsoft365Logo,
          color: "text-white",
          bgColor: "bg-[#226DB4]",
          hoverBorder: "hover:border-[#226DB4]"
        },
        { 
          name: "Google Workspace", 
          id: "googleworkspace", 
          description: "Gmail, Drive & collaborative cloud apps", 
          icon: Cloud, 
          logo: googleWorkspaceLogo,
          color: "text-white",
          bgColor: "bg-[#089949]",
          hoverBorder: "hover:border-[#089949]"
        },
        { 
          name: "OfficeConnect", 
          id: "officeconnect", 
          description: "Secure enterprise email platform", 
          icon: Users, 
          logo: officeConnectLogo,
          color: "text-white",
          bgColor: "bg-[#089949]",
          hoverBorder: "hover:border-[#089949]"
        },
        { 
          name: "SmartHybrid", 
          id: "smarthybrid", 
          description: "Best of Microsoft + Google combined", 
          icon: FileText, 
          logo: officeConnectLogo,
          color: "text-white",
          bgColor: "bg-[#F9B21D]",
          hoverBorder: "hover:border-[#F9B21D]"
        },
      ],
    },
    {
      name: "Email Security",
      description: "Advanced protection and compliance solutions",
      icon: Shield,
      iconColor: "text-[#E42527]",
      iconBg: "bg-[#E42527]",
      services: [
        { 
          name: "SpamFence", 
          id: "spamfence", 
          description: "Advanced spam & threat protection", 
          icon: Shield, 
          logo: spamFenceLogo,
          color: "text-white",
          bgColor: "bg-[#E42527]",
          hoverBorder: "hover:border-[#E42527]"
        },
        { 
          name: "WAFence", 
          id: "wafence", 
          description: "Web Application Firewall & API security", 
          icon: Shield, 
          logo: waFenceLogo,
          color: "text-white",
          bgColor: "bg-[#E42527]",
          hoverBorder: "hover:border-[#E42527]"
        },
        { 
          name: "Data Loss Prevention", 
          id: "dlp", 
          description: "DLP policies & compliance management", 
          icon: Shield, 
          logo: spamFenceLogo,
          color: "text-white",
          bgColor: "bg-[#E42527]",
          hoverBorder: "hover:border-[#E42527]"
        },
        { 
          name: "eSigner.NET", 
          id: "esigner", 
          description: "Digital contract signing & secure delivery", 
          icon: FileText, 
          logo: esignerLogo,
          color: "text-white",
          bgColor: "bg-[#226DB4]",
          hoverBorder: "hover:border-[#226DB4]"
        },
      ],
    },
    {
      name: "Transactional Email",
      description: "High-performance API for transactional messages",
      icon: Zap,
      iconColor: "text-[#F9B21D]",
      iconBg: "bg-[#F9B21D]",
      services: [
        { 
          name: "M3C Quantum", 
          id: "m3c", 
          description: "Lightning-fast transactional email API", 
          icon: Zap, 
          logo: m3cLogo,
          color: "text-white",
          bgColor: "bg-[#F9B21D]",
          hoverBorder: "hover:border-[#F9B21D]"
        },
      ],
    },
    {
      name: "Marketing Solutions",
      description: "Engage customers with promotional campaigns",
      icon: Zap,
      iconColor: "text-[#089949]",
      iconBg: "bg-[#089949]",
      services: [
        { 
          name: "M3C Promo", 
          id: "promo", 
          description: "Powerful promotional email campaigns", 
          icon: Zap, 
          logo: m3cLogo,
          color: "text-white",
          bgColor: "bg-[#089949]",
          hoverBorder: "hover:border-[#089949]"
        },
      ],
    },
    {
      name: "Data Management",
      description: "Enterprise-grade archival and compliance",
      icon: FileText,
      iconColor: "text-[#226DB4]",
      iconBg: "bg-[#226DB4]",
      services: [
        { 
          name: "Trove", 
          id: "trove", 
          description: "Comprehensive enterprise archival system", 
          icon: FileText, 
          logo: troveLogo,
          color: "text-white",
          bgColor: "bg-[#226DB4]",
          hoverBorder: "hover:border-[#226DB4]"
        },
        { 
          name: "Trove.M365", 
          id: "trovem365", 
          description: "Microsoft 365 email archiving solution", 
          icon: FileText, 
          logo: troveLogo,
          color: "text-white",
          bgColor: "bg-[#226DB4]",
          hoverBorder: "hover:border-[#226DB4]"
        },
      ],
    },
    {
      name: "Infrastructure",
      description: "Enterprise infrastructure & reliability",
      icon: Server,
      iconColor: "text-[#4A4A4A]",
      iconBg: "bg-[#4A4A4A]",
      services: [
        { 
          name: "FlexCloud Platform", 
          id: "flexcloud", 
          description: "Fully managed private cloud infrastructure with enterprise-grade security and 99.99% uptime SLA", 
          icon: Server, 
          logo: flexCloudLogo,
          color: "text-white",
          bgColor: "bg-[#4A4A4A]",
          hoverBorder: "hover:border-[#4A4A4A]"
        },
        { 
          name: "DNSSync", 
          id: "dnssync", 
          description: "Automated DNS management and synchronization across providers", 
          icon: Globe, 
          logo: dnsSyncLogo,
          color: "text-white",
          bgColor: "bg-[#226DB4]",
          hoverBorder: "hover:border-[#226DB4]"
        },
      ],
    },
  ];

  const activeServiceDetails = serviceCategories
    .flatMap((c) => c.services)
    .find((s) => s.name === activeService);

  const activeServiceId = activeServiceDetails?.id;

  const handleServiceClick = (serviceId: string) => {
    // MOBILE ONLY: Aggressive scroll reset before navigation
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
      || window.innerWidth < 768 
      || ('ontouchstart' in window);
    
    if (isMobile) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
    }
    
    // Close menus and navigate to new /service/* route
    setMobileMenuOpen(false);
    setProductsMenuOpen(false);
    
    // Convert service ID to new public route (/service/microsoft365)
    const serviceRoute = getServiceRoute(serviceId);
    onNavigate?.(serviceRoute);
  };

  /* ================================================= */

  return (
    <header
      className={`bg-white border-b transition-all duration-300 ${
        scrolled ? "shadow-lg border-gray-200" : "shadow-sm border-gray-100"
      }`}
    >
      {/* Full-width background with centered content container */}
      <div className="w-full">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 xl:h-20">
            {/* Left Side: Logo */}
            <div className="flex items-center flex-shrink-0">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('home');
                }}
                aria-label="NetGains Home"
              >
                <img
                  src={logoImage}
                  alt="NetGains"
                  width={804}
                  height={354}
                  className="h-12 w-auto object-contain sm:h-16 xl:h-20 cursor-pointer"
                />
              </a>
            </div>

            {/* ================= DESKTOP NAVIGATION (CENTERED) ================= */}
            <nav className="hidden xl:flex items-center gap-8 flex-1 justify-center">
              {/* Home Link */}
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.('home');
                }}
                className="py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative group"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
              </a>

              {/* Solutions */}
              <a
                href="/solutions/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.('solutions');
                }}
                className="py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative group"
              >
                Solutions
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
              </a>

              {/* Products Mega Menu */}
              <div className="relative">
                <button
                  ref={productsButtonRef}
                  className="flex items-center gap-1.5 py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative group"
                  onMouseEnter={() => setProductsMenuOpen(true)}
                  onClick={() => setProductsMenuOpen((open) => !open)}
                  aria-expanded={productsMenuOpen}
                  aria-haspopup="true"
                >
                  Services
                  <motion.div
                    animate={{ rotate: productsMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.15, ease: "easeInOut" }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
                </button>

                {/* Background Overlay with Light Dim Effect - Zoho Style */}
                <AnimatePresence>
                  {productsMenuOpen && (
                    <>
                      {/* Soft white overlay with blur - creates light dim effect */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.1, ease: "easeOut" }}
                        className="fixed inset-0 bg-white/75 backdrop-blur-[2px] z-40"
                        style={{ 
                          top: '80px',
                          filter: 'saturate(0.9)' 
                        }}
                        onClick={() => setProductsMenuOpen(false)}
                        aria-label="Close menu"
                      />

                      {/* Full-Width Centered Mega Menu - Sharp and Clear */}
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed left-0 right-0 top-[80px] bg-white border-t border-b border-gray-200 shadow-xl z-50"
                        onMouseEnter={() => setProductsMenuOpen(true)}
                        onMouseLeave={() => setProductsMenuOpen(false)}
                        onClick={(e) => e.stopPropagation()}
                      >
                      <div className="max-w-[1400px] mx-auto">
                        {/* Two-Column Layout: Left Sidebar + Right Grid */}
                        <div className="grid grid-cols-[220px_1fr]">
                          {/* LEFT SIDEBAR - Category Navigation */}
                          <div className="border-r border-gray-200 bg-white py-6 px-4">
                            <div className="space-y-1">
                              {/* Categories */}
                              {serviceCategories.map((category, idx) => {
                                const CategoryIcon = category.icon;
                                const isActive = activeCategory === category.name;
                                
                                return (
                                  <button
                                    key={category.name}
                                    className={`group w-full text-left px-3 py-2.5 text-sm rounded-lg transition-all duration-100 relative active:scale-[0.98] ${
                                      isActive
                                        ? 'text-blue-600 font-medium bg-blue-50'
                                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                                    onClick={() => setActiveCategory(category.name)}
                                  >
                                    <div className="flex items-center gap-3">
                                      {/* Icon - Simple, no background */}
                                      <CategoryIcon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-500'} transition-colors duration-100`} />
                                      
                                      {/* Category Name */}
                                      <div className="flex-1 min-w-0">
                                        <div className="truncate">
                                          {category.name}
                                        </div>
                                      </div>
                                    </div>
                                    
                                    {/* Arrow Pointer for Active Category */}
                                    {isActive && (
                                      <span
                                        className="absolute right-[-17px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-blue-600 transition-opacity duration-100"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* RIGHT CONTENT - Product Grid */}
                          <div className="py-8 px-12 max-h-[600px] overflow-y-auto bg-gray-50/30">
                            {/* Business Email Products */}
                            {activeCategory === "Business Email" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[0].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        {/* Icon + Title */}
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>

                                        {/* Description */}
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>

                                        {/* CTA Link */}
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Security & Compliance Section */}
                            {activeCategory === "Email Security" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[1].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Email Solutions Section - Transactional Email */}
                            {activeCategory === "Transactional Email" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[2].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Marketing Solutions Section */}
                            {activeCategory === "Marketing Solutions" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[3].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Data Management Section */}
                            {activeCategory === "Data Management" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[4].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Infrastructure Section */}
                            {activeCategory === "Infrastructure" && (
                              <div>
                                <div className="grid grid-cols-3 gap-5">
                                  {serviceCategories[5].services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                      <a
                                        key={service.id}
                                        href={getServiceRoute(service.id)}
                                        onClick={(event) => {
                                          if (onNavigate) {
                                            event.preventDefault();
                                            handleServiceClick(service.id);
                                          }
                                        }}
                                        className={`group text-left p-5 rounded-lg border border-[#0000001A] ${service.hoverBorder} hover:shadow-md transition-all bg-white`}
                                      >
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className={`w-10 h-10 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center shadow-sm`}>
                                            {service.logo ? (
                                              <img src={service.logo} alt={`${service.name} logo`} width={24} height={24} loading="lazy" className="w-6 h-6 object-contain" />
                                            ) : (
                                              <Icon className={`w-5 h-5 ${service.color}`} />
                                            )}
                                          </div>
                                          <h3 className="text-[#1A1A1A]">
                                            {service.name}
                                          </h3>
                                        </div>
                                        <p className="text-sm text-[#7A7A7A] leading-relaxed mb-4 min-h-[40px]">
                                          {service.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-sm text-[#226DB4] group-hover:text-[#1B5A94] group-hover:gap-2 transition-all cta-text">
                                          Explore
                                          <ArrowRight className="w-4 h-4" />
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Resources */}
              <div className="relative group">
                <button
                  className="flex items-center gap-1.5 py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative"
                  onClick={() => setResourcesOpen((open) => !open)}
                  aria-expanded={resourcesOpen}
                  aria-haspopup="true"
                >
                  Resources
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 duration-150" />
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
                </button>

                <div className={`absolute left-0 top-full mt-4 transition-all duration-150 transform z-50 ${resourcesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-[-4px] group-hover:opacity-100 group-hover:visible group-hover:translate-y-0'}`}>
                  <div className="bg-white rounded-lg shadow-xl border border-gray-200 py-4 min-w-[400px] max-w-[450px]">
                    <a
                      href="/blog/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate?.(getResourceRoute("blog"));
                      }}
                      className="w-full flex items-start gap-4 px-6 py-3.5 min-h-[48px] hover:bg-gray-50 transition-colors text-left group/item"
                    >
                      <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="font-semibold text-gray-900 group-hover/item:text-blue-600 transition-colors mb-1">Blog</div>
                        <div className="text-sm text-gray-500 leading-snug">Latest insights & updates</div>
                      </div>
                    </a>
                    <a
                      href="/resource/email-architecture/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate?.(getResourceRoute("emailarchitecture"));
                      }}
                      className="w-full flex items-start gap-4 px-6 py-3.5 min-h-[48px] hover:bg-gray-50 transition-colors text-left group/item"
                    >
                      <div className="w-11 h-11 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Building2 className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="font-semibold text-gray-900 group-hover/item:text-blue-600 transition-colors mb-1">Architecture</div>
                        <div className="text-sm text-gray-500 leading-snug">Technical documentation</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* Careers */}
              <a
                href="/careers/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.('careers');
                }}
                onMouseEnter={() => setProductsMenuOpen(false)}
                className="py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative group"
              >
                Careers
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
              </a>

              {/* About */}
              <a
                href="/about/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.('about');
                }}
                onMouseEnter={() => setProductsMenuOpen(false)}
                className="py-2 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative group"
              >
                About us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
              </a>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden xl:flex items-center gap-4 relative z-[60]">
              <a
                href={activeServiceId ? `/contact/?service=${activeServiceId}` : "/contact/"}
                onClick={(event) => {
                  if (onNavigate) {
                    event.preventDefault();
                    onNavigate(activeServiceId ? `contact?service=${activeServiceId}` : "contact");
                  }
                }}
                className="px-6 py-2.5 min-h-[44px] font-medium text-gray-700 hover:text-blue-600 transition-colors relative bg-white"
              >
                Contact Sales
              </a>
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="px-6 py-2.5 min-h-[44px] bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-all shadow-sm hover:shadow-md relative flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <a
                  href="/getstarted/"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      onNavigate("getstarted");
                    }
                  }}
                  className="px-6 py-2.5 min-h-[44px] bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md relative"
                >
                  Get Started
                </a>
              )}
            </div>

            {/* ================= MOBILE HAMBURGER ================= */}
            <button
              ref={mobileMenuButtonRef}
              className="xl:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-haspopup="true"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm xl:hidden z-40"
            onClick={() => setMobileMenuOpen(false)}
            style={{ top: "56px" }}
          />

          {/* Menu Panel - Enhanced Mobile Responsiveness */}
          <div
            className="xl:hidden fixed left-0 right-0 bg-white border-t shadow-2xl overflow-y-auto z-50"
            style={{ 
              top: "56px",
              maxHeight: "calc(100vh - 56px)",
              height: "auto"
            }}
          >
            <div className="p-3 sm:p-4 pb-6 space-y-3 sm:space-y-4">
              {/* Home & Solutions - Quick Links */}
              <div className="space-y-1">
                <a
                  href="/"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate('home');
                    }
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                  style={{ minHeight: '44px' }}
                >
                  <div className="font-semibold text-gray-900 text-sm">
                    Home
                  </div>
                </a>
                <a
                  href="/solutions/"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate('solutions');
                    }
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                  style={{ minHeight: '44px' }}
                >
                  <div className="font-semibold text-gray-900 text-sm">
                    Solutions
                  </div>
                </a>
                <a
                  href="/about/"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate('about');
                    }
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                  style={{ minHeight: '44px' }}
                >
                  <div className="font-semibold text-gray-900 text-sm">
                    About us
                  </div>
                </a>
              </div>

              {/* Products Section - Collapsible Accordion */}
              <div className="border-t pt-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Products
                </h3>
                <div className="space-y-2">
                  {serviceCategories.map((category) => {
                    const CategoryIcon = category.icon;
                    const borderColor = category.iconBg.replace('bg-', 'border-');
                    const isExpanded = expandedCategories.includes(category.name);
                    
                    return (
                      <div key={category.name}>
                        {/* Category Header - Clickable to Toggle */}
                        <button
                          onClick={() => {
                            setExpandedCategories(prev => 
                              prev.includes(category.name)
                                ? prev.filter(name => name !== category.name)
                                : [...prev, category.name]
                            );
                          }}
                          className={`w-full px-3 py-2.5 rounded-lg border-l-4 ${borderColor} bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors`}
                          style={{ minHeight: '44px' }}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-6 h-6 ${category.iconBg} rounded-md flex items-center justify-center flex-shrink-0`}>
                              <CategoryIcon className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                            </div>
                            <div className="flex-1 text-left text-xs font-bold text-gray-900 uppercase tracking-wide">
                              {category.name}
                            </div>
                            <ChevronDown 
                              className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                        </button>
                        
                        {/* Services List - Expandable */}
                        {isExpanded && (
                          <div className="space-y-1 pl-2 pt-2">
                            {category.services.map((service) => {
                              const Icon = service.icon;
                              const isActive = service.name === activeService;

                              return (
                                <a
                                  key={service.id}
                                  href={getServiceRoute(service.id)}
                                  onClick={(event) => {
                                    if (onNavigate) {
                                      event.preventDefault();
                                      handleServiceClick(service.id);
                                    }
                                  }}
                                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${
                                    isActive
                                      ? `${service.bgColor} ${service.color}`
                                      : 'hover:bg-gray-50 active:bg-gray-100 text-gray-700'
                                  }`}
                                  style={{ minHeight: '44px' }}
                                  aria-label={`${service.name}: ${service.description}`}
                                >
                                  <div
                                    className={`w-8 h-8 rounded-lg ${service.logo ? 'bg-white border border-gray-200' : service.bgColor} flex items-center justify-center flex-shrink-0`}
                                  >
                                    {service.logo ? (
                                      <img src={service.logo} alt="" width={20} height={20} loading="lazy" className="w-5 h-5 object-contain" />
                                    ) : (
                                      <Icon className={`w-4 h-4 ${service.color}`} aria-hidden="true" />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium text-sm">
                                      {service.name}
                                    </div>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Resources */}
              <div className="border-t pt-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Resources
                </h3>
                <div className="space-y-1">
                  <a
                    href="/blog/"
                    onClick={(event) => {
                      if (onNavigate) {
                        event.preventDefault();
                        setMobileMenuOpen(false);
                        onNavigate(getResourceRoute("blog"));
                      }
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                  >
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Blog</div>
                      <div className="text-xs text-gray-500">Latest insights & updates</div>
                    </div>
                  </a>
                  <a
                    href="/resource/email-architecture/"
                    onClick={(event) => {
                      if (onNavigate) {
                        event.preventDefault();
                        setMobileMenuOpen(false);
                        onNavigate(getResourceRoute("emailarchitecture"));
                      }
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                  >
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Architecture</div>
                      <div className="text-xs text-gray-500">Technical documentation</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Careers */}
              <div className="border-t pt-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Careers
                </h3>
                <a
                  href="/careers/"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate("careers");
                    }
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 active:bg-gray-100 text-left"
                >
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-medium text-sm text-gray-900">Careers</div>
                    <div className="text-xs text-gray-500">Join our team</div>
                  </div>
                </a>
              </div>

              {/* CTA Buttons */}
              <div className="border-t pt-4 space-y-2">
                <a
                  href={activeServiceId ? `/contact/?service=${activeServiceId}` : "/contact/"}
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate(activeServiceId ? `contact?service=${activeServiceId}` : "contact");
                    }
                  }}
                  className="w-full py-3 px-4 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 active:bg-blue-100 transition-colors text-sm"
                >
                  Contact Sales
                </a>
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="w-full py-3 px-4 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 active:bg-red-800 transition-all shadow-sm text-sm flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                ) : (
                  <a
                    href="/getstarted/"
                    onClick={(event) => {
                      if (onNavigate) {
                        event.preventDefault();
                        setMobileMenuOpen(false);
                        onNavigate("getstarted");
                      }
                    }}
                    className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-all shadow-sm text-sm"
                  >
                    Get Started
                  </a>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
