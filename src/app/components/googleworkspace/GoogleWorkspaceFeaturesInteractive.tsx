import { useState } from "react";
import { Mail, Video, FileText, Cloud, Users, Shield, Smartphone, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Mail,
    title: "Gmail",
    description: "Professional email with custom domain and powerful AI-driven search",
    color: "#CE2232",
    bgColor: "#fce8ea",
    details: "Get business email @yourcompany with 30GB+ storage, spam protection, and Smart Compose"
  },
  {
    icon: Video,
    title: "Google Meet",
    description: "HD video meetings with up to 500 participants and live streaming",
    color: "#219E4A",
    bgColor: "#e7f5ed",
    details: "Host secure video calls with recording, breakout rooms, and live captions"
  },
  {
    icon: FileText,
    title: "Docs, Sheets, Slides",
    description: "Real-time collaboration on documents, spreadsheets, and presentations",
    color: "#0974B0",
    bgColor: "#e3f2f9",
    details: "Create and edit together in real-time with version history and commenting"
  },
  {
    icon: Cloud,
    title: "Google Drive",
    description: "Secure cloud storage from 30GB to unlimited based on plan",
    color: "#0974B0",
    bgColor: "#e3f2f9",
    details: "Store, share, and access files from anywhere with advanced search and sharing controls"
  },
  {
    icon: Users,
    title: "Google Chat",
    description: "Team messaging with spaces, direct messages, and integrations",
    color: "#219E4A",
    bgColor: "#e7f5ed",
    details: "Keep conversations organized in dedicated spaces with file sharing and task management"
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "2-step verification, endpoint management, and data loss prevention",
    color: "#FFE004",
    bgColor: "#fffbe6",
    details: "Enterprise-grade security with encryption, admin controls, and compliance certifications"
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Full-featured apps for iOS and Android with offline access",
    color: "#0974B0",
    bgColor: "#e3f2f9",
    details: "Work seamlessly across devices with native mobile apps and offline functionality"
  },
  {
    icon: Sparkles,
    title: "AI Features",
    description: "Smart Compose, grammar suggestions, and intelligent insights",
    color: "#CE2232",
    bgColor: "#fce8ea",
    details: "Leverage AI to write emails faster, get insights from data, and improve productivity"
  },
];

export function GoogleWorkspaceFeaturesInteractive() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-20 bg-blue-50/40 relative overflow-visible md:overflow-hidden" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-8 md:mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-[#e3f2f9] px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-4 md:mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-[#0974B0]" />
              <span className="text-sm md:text-base text-[#0974B0]">Powerful Features</span>
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 text-gray-900 px-4">
              Built for modern collaboration
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Google Workspace brings together everything your team needs — email, storage, 
              collaboration tools, and more — in one integrated platform.
            </p>
          </motion.div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isHovered = hoveredCard === index;
              
              return (
                <motion.div 
                  key={index}
                  className="p-4 md:p-6 rounded-xl border-2 bg-white cursor-pointer overflow-hidden group relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ 
                    y: -4,
                    boxShadow: "0 8px 16px -4px rgba(0, 0, 0, 0.08)"
                  }}
                  style={{
                    borderColor: isHovered ? "#0974B0" : "rgb(229, 231, 235)"
                  }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                  onTap={() => setHoveredCard(hoveredCard === index ? null : index)}
                >
                  {/* Icon */}
                  <motion.div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4 relative"
                    style={{ backgroundColor: feature.bgColor }}
                    animate={{ 
                      scale: isHovered ? 1.05 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: feature.color }} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-gray-900 mb-2 group-hover:text-[#0974B0] transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-3">
                    {feature.description}
                  </p>

                  {/* Details - always visible on mobile, hover on desktop */}
                  <div
                    className="text-xs text-gray-500 p-3 rounded-lg border-l-4 md:hidden"
                    style={{
                      borderLeftColor: "#0974B0",
                      backgroundColor: feature.bgColor
                    }}
                  >
                    {feature.details}
                  </div>

                  {/* Details on hover - desktop only */}
                  <motion.div
                    className="hidden md:block text-xs text-gray-500 p-3 rounded-lg border-l-4"
                    style={{
                      borderLeftColor: isHovered ? "#0974B0" : "transparent",
                      backgroundColor: feature.bgColor
                    }}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ 
                      opacity: isHovered ? 1 : 0,
                      height: isHovered ? "auto" : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {feature.details}
                  </motion.div>

                  {/* Hover indicator - desktop only */}
                  <motion.div
                    className="hidden md:flex mt-4 text-xs text-[#0974B0] font-medium items-center gap-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span>Learn more</span>
                    <span>→</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div 
            className="mt-8 md:mt-12 lg:mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceFeaturesInteractive;