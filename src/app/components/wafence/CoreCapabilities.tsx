import { Shield, Activity, FileCheck, Brain, AlertTriangle } from "lucide-react";

const capabilities = [
  {
    icon: Shield,
    title: "Comprehensive Bot and DDoS Shield",
    highlight: "Layer 7 DDoS and Bot Defense",
    description: "Advanced multi-layer protection safeguards applications from DDoS attacks and malicious bots while allowing legitimate traffic to pass seamlessly.",
    primaryColor: "#e52c6f",
    secondaryColor: "#1d71b7",
  },
  {
    icon: Activity,
    title: "Advanced Behavioral Analysis",
    highlight: "Adaptive App Protection",
    description: "Continuously monitors user behavior to identify suspicious activity and adapt defenses dynamically against evolving attack patterns.",
    primaryColor: "#1d71b7",
    secondaryColor: "#e52c6f",
  },
  {
    icon: FileCheck,
    title: "Comprehensive OWASP Coverage",
    highlight: "OWASP Top 10 Protection",
    description: "Protects against OWASP Top 10 vulnerabilities including SQL injection, XSS, insecure deserialization, and emerging threats.",
    primaryColor: "#e52c6f",
    secondaryColor: "#1d71b7",
  },
  {
    icon: Brain,
    title: "ML and AI-Based Threat Insight",
    highlight: "Smart Security Intelligence",
    description: "Uses AI-driven analytics to detect sophisticated attack patterns in real time and enhance threat prevention accuracy.",
    primaryColor: "#1d71b7",
    secondaryColor: "#e52c6f",
  },
  {
    icon: AlertTriangle,
    title: "Zero-Day Vulnerability Protection",
    highlight: "Proactive Defense System",
    description: "Proactively detects unknown vulnerabilities through anomaly detection and behavioral monitoring before patches are available.",
    primaryColor: "#e52c6f",
    secondaryColor: "#1d71b7",
  },
];

export function CoreCapabilities() {
  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Core Capabilities
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Enterprise-grade protection powered by advanced threat intelligence and real-time defense mechanisms
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {capabilities.map((capability, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-5 sm:p-6 md:p-8 lg:p-10 shadow-lg border-2 border-gray-200 bg-white hover:shadow-xl transition-all duration-150 group ${
                  index === capabilities.length - 1 ? 'md:col-span-2 md:max-w-3xl md:mx-auto' : ''
                }`}
                style={{
                  borderColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = capability.primaryColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon Box */}
                  <div 
                    className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl shadow-lg mb-4 sm:mb-5 md:mb-6 flex items-center justify-center"
                    style={{
                      backgroundColor: '#E52C6F',
                    }}
                  >
                    <capability.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" strokeWidth={2} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4 text-gray-900 leading-tight">
                    {capability.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-5">
                    {capability.description}
                  </p>

                  {/* Badge */}
                  <div 
                    className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm border-2"
                    style={{
                      borderColor: capability.primaryColor,
                      backgroundColor: `${capability.primaryColor}10`,
                      color: capability.primaryColor,
                    }}
                  >
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: capability.primaryColor }}
                    />
                    <span className="font-medium">{capability.highlight}</span>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div 
                  className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 opacity-5 rounded-bl-full pointer-events-none"
                  style={{ backgroundColor: capability.primaryColor }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}