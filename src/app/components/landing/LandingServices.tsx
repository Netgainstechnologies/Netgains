import { motion } from "motion/react";
import { 
  Mail, 
  Shield, 
  Server, 
  Archive, 
  Globe,
  Cloud,
  ArrowRight,
} from "lucide-react";
import microsoft365Logo from "@/assets/1e921ab8b769bb1ebfbc5cd05676543c0f774f88.png";
import googleWorkspaceLogo from "@/assets/707751446753a76b3c2470828084b4cdbc08cf1b.png";
import officeConnectLogo from "@/assets/fca9650c264573caf8cf3ced0f5cea4058fa449e.png";
import spamFenceLogo from "@/assets/9f81a4c1326dff66d005eac28623762e7ffe37e8.png";
import waFenceLogo from "@/assets/2c5db2c4f8053aecd057a61c381c0ede110ec1b0.png";
import esignerLogo from "@/assets/68cc423f521b5418d442e090dbd0c37ec469dad5.png";
import troveLogo from "@/assets/64267e627e614125bf6a90f67464d35883bc0424.png";
import flexCloudLogo from "@/assets/401a962d05682cfabeaca99e0824c59fbe029b61.png";
import dnsSyncLogo from "@/assets/9218bb85d595ef5a6bf928029d9960765df5ba98.png";
import m3cLogo from "@/assets/9aa7ec0bcc6cc28f8856898200f65a5abcaaa61b.png";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface LandingServicesProps {
  onNavigate?: (page: string) => void;
}

export function LandingServices({ onNavigate }: LandingServicesProps) {
  
  const serviceCategories = [
    {
      category: "Security & Compliance",
      icon: Shield,
      description: "Enterprise-grade security & compliance tools",
      color: "#089949",
      rowHoverClass: "hover:border-[#089949]",
      services: [
        { name: "SpamFence", benefit: "AI-powered spam & malware defense", page: getServiceRoute("spamfence"), logo: spamFenceLogo },
        { name: "WAFence", benefit: "Web Application Firewall & API security", page: getServiceRoute("wafence"), logo: waFenceLogo },
        { name: "Data Loss Prevention", benefit: "DLP policies & compliance management", page: getServiceRoute("dlp"), logo: spamFenceLogo },
        { name: "eSigner.NET", benefit: "Digital contract signing with 60K contracts/hour", page: getServiceRoute("esigner"), logo: esignerLogo },
        { name: "Trove Archival", benefit: "Compliance-ready archival with eDiscovery", page: getServiceRoute("trove"), logo: troveLogo },
        { name: "Trove.M365", benefit: "Microsoft 365 email archiving solution", page: getServiceRoute("trovem365"), logo: troveLogo },
      ],
    },
    {
      category: "Business Email",
      icon: Mail,
      description: "Professional email & collaboration platforms",
      color: "#E42527",
      rowHoverClass: "hover:border-[#E42527]",
      services: [
        { name: "Microsoft 365", benefit: "Office Apps & Teams collaboration", page: getServiceRoute("microsoft365"), logo: microsoft365Logo },
        { name: "Google Workspace", benefit: "Gmail, Drive & cloud productivity", page: getServiceRoute("googleworkspace"), logo: googleWorkspaceLogo },
        { name: "OfficeConnect", benefit: "Secure enterprise email platform", page: getServiceRoute("officeconnect"), logo: officeConnectLogo },
        { name: "SmartHybrid", benefit: "Cost-optimized hybrid licensing (30-40% savings)", page: getServiceRoute("smarthybrid"), logo: officeConnectLogo },
        { name: "M3C Quantum", benefit: "Lightning-fast transactional email API", page: getServiceRoute("m3c"), logo: m3cLogo },
        { name: "M3C Promo", benefit: "Powerful promotional email campaigns", page: getServiceRoute("promo"), logo: m3cLogo },
      ],
    },
    {
      category: "Cloud Infrastructure",
      icon: Server,
      description: "Managed private cloud solutions",
      color: "#226DB4",
      rowHoverClass: "hover:border-[#226DB4]",
      services: [
        { name: "FlexCloud Platform", benefit: "Fully managed private cloud with 99.99% uptime", page: getServiceRoute("flexcloud"), logo: flexCloudLogo },
      ],
    },
    {
      category: "Infrastructure Tools",
      icon: Globe,
      description: "Network & DNS management tools",
      color: "#F9B21D",
      rowHoverClass: "hover:border-[#F9B21D]",
      services: [
        { name: "DNSSync", benefit: "Real-time DNS sync across providers", page: getServiceRoute("dnssync"), logo: dnsSyncLogo },
      ],
    },
  ];

  return (
    <section id="services-section" className="py-8 sm:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-[#E8F1FA] border border-[#226DB4]/20 text-[#226DB4] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium">
              <Server className="w-4 h-4" />
              <span>Comprehensive Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-[#1A1A1A]">
              Our <span className="text-[#226DB4]">Services</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
              Complete suite of cloud solutions organized by your business needs
            </p>
          </motion.div>

          {/* Service Categories Grid */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            {serviceCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.05, duration: 0.2 }}
                  className="group"
                >
                  <div className="bg-white border border-[#E5E5E5] rounded-xl p-5 sm:p-6 hover:border-[#E42527] hover:shadow-lg transition-[border-color,box-shadow] duration-200 ease-out h-full">
                    
                    {/* Category Header */}
                    <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
                      <div
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: category.color }}
                      >
                        <CategoryIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1A1A1A] mb-1">
                          {category.category}
                        </h3>
                        <p className="text-xs sm:text-sm md:text-base text-[#6A6A6A]">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Services List */}
                    <div className="space-y-2">
                      {category.services.map((service, serviceIndex) => (
                        <motion.a
                          key={`${service.page}-${serviceIndex}`}
                          href={service.page}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: categoryIndex * 0.05 + serviceIndex * 0.03, duration: 0.15 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onNavigate) e.preventDefault();
                            
                            // MOBILE ONLY: Aggressive scroll reset before navigation
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                              || window.innerWidth < 768;
                            
                            if (isMobile) {
                              window.scrollTo(0, 0);
                              document.documentElement.scrollTop = 0;
                              document.body.scrollTop = 0;
                              
                              // Force instant scroll behavior
                              document.documentElement.style.scrollBehavior = 'auto';
                              document.body.style.scrollBehavior = 'auto';
                            }
                            
                            onNavigate?.(service.page);
                          }}
                          className={`block w-full rounded-lg p-3 sm:p-3.5 cursor-pointer hover:bg-[#F8FAFC] hover:shadow-sm transition-[background-color,border-color,box-shadow] duration-200 ease-out border border-transparent ${category.rowHoverClass} group/item min-h-[60px] sm:min-h-[68px]`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0 text-left">
                              <div className="font-semibold text-sm sm:text-base text-[#1A1A1A] mb-0.5 flex items-center gap-2">
                                {service.logo ? (
                                  <img 
                                    src={service.logo} 
                                    alt={`${service.name} logo`}
                                    width={40}
                                    height={40}
                                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain flex-shrink-0 mix-blend-multiply"
                                    loading="lazy"
                                  />
                                ) : (
                                  <div
                                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: category.color }}
                                  ></div>
                                )}
                                <span className="truncate">{service.name}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#5A5A5A] line-clamp-1">
                                {service.benefit}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#9A9A9A] group-hover/item:text-[#E42527] group-hover/item:translate-x-1 transition-[color,transform] duration-200 ease-out flex-shrink-0 mt-0.5" />
                          </div>
                        </motion.a>
                      ))}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mt-8 sm:mt-10 lg:mt-12"
          >
            <p className="text-[#5A5A5A] mb-4 text-base sm:text-lg">
              Need help choosing the right solution?
            </p>
            <motion.a
              href="/contact/"
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate('contact');
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-[#E42527] text-white px-6 sm:px-8 py-3 sm:py-3.5 min-h-[48px] rounded-lg font-semibold hover:bg-[#C71F21] transition-all duration-150 shadow-md inline-flex items-center gap-2"
            >
              Talk to Our Experts
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
