import { FileSignature, Lock, Send, BarChart3, Archive, Globe, Users, Award, FileText, Shield, Mail, Database } from "lucide-react";

export function FeaturesESigner() {
  const features = [
    {
      category: "Signing & Encryption",
      icon: FileSignature,
      color: "blue",
      items: [
        {
          icon: Shield,
          title: "Comprehensive Protection",
          description: "Sign and encrypt entire emails and all attachments for end-to-end security."
        },
        {
          icon: Award,
          title: "Advanced Signing Methods",
          description: "Supports attached and detached signing, including Class III certificates."
        },
        {
          icon: FileText,
          title: "Multi-Document Handling",
          description: "Process TXT, HTML, and PDF files for flexible document workflows."
        }
      ]
    },
    {
      category: "Delivery & Reporting",
      icon: Send,
      color: "blue",
      items: [
        {
          icon: BarChart3,
          title: "Delivery Reports",
          description: "Track and receive detailed email delivery status reports."
        },
        {
          icon: Database,
          title: "Automated Data Archival",
          description: "Built-in archival system for secure storage and easy retrieval."
        }
      ]
    },
    {
      category: "Integration & Accessibility",
      icon: Globe,
      color: "blue",
      items: [
        {
          icon: Mail,
          title: "Independent SMTP Gateway",
          description: "Uses its own SMTP gateway—no dependency on IIS SMTP or Outlook."
        },
        {
          icon: Globe,
          title: "Web Publishing",
          description: "Publish documents online to meet compliance and audit requirements."
        }
      ]
    },
    {
      category: "User Management & Certificates",
      icon: Users,
      color: "blue",
      items: [
        {
          icon: Users,
          title: "Multi-User Access Control",
          description: "Role-based permissions for secure and controlled usage."
        },
        {
          icon: Lock,
          title: "Exchange & Certificate Support",
          description: "Compatible with NSE, BSE, MCX, NCDEX, and multiple digital certificates."
        }
      ]
    }
  ];

  const colorMap = {
    blue: {
      bg: "bg-[#EAF4FB]",
      border: "border-[#E5E7EB]",
      text: "text-[#1E88C8]",
      iconBg: "bg-white",
      solid: "bg-[#1E88C8]"
    }
  };

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#1F2937] mb-3 sm:mb-4 leading-tight">
            NetGains eSigner.NET Features
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#6B7280] leading-relaxed">
            Unifying Secure Signing, Seamless Delivery, and Comprehensive Document Management for Total Efficiency
          </p>
        </div>

        {/* Feature Categories */}
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          {features.map((category, categoryIndex) => {
            const colors = colorMap[category.color as keyof typeof colorMap];
            return (
              <div key={categoryIndex} className="space-y-5 sm:space-y-6">
                {/* Category Header */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl ${colors.solid} flex items-center justify-center shadow-md`}>
                    <category.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl text-[#1F2937] leading-tight">{category.category}</h2>
                </div>

                {/* Feature Items Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`${colors.bg} border ${colors.border} rounded-xl p-4 sm:p-5 md:p-6 hover:shadow-md transition-all duration-150`}
                    >
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colors.iconBg} rounded-lg flex items-center justify-center mb-3 sm:mb-4 border ${colors.border}`}>
                        <item.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.text}`} />
                      </div>
                      <h3 className="text-base sm:text-lg md:text-xl text-[#1F2937] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm md:text-base text-[#6B7280] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}