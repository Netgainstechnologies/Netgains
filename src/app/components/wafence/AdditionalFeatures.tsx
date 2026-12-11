import { Settings, Search, RefreshCw, TrendingDown, Lock, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Settings,
    title: "Custom Security Rules",
    description: "Tailor firewall rules to your application's specific security needs with granular control.",
  },
  {
    icon: Search,
    title: "Inbuilt Vulnerability Scanner",
    description: "Continuously scans and reports security weaknesses across your infrastructure.",
  },
  {
    icon: RefreshCw,
    title: "Self-Learning Rule Engine",
    description: "Automatically adapts and refines rules based on emerging threat patterns.",
  },
  {
    icon: TrendingDown,
    title: "Intelligent Rate Limiting",
    description: "Dynamically controls traffic to prevent abuse and DDoS attacks.",
  },
  {
    icon: Lock,
    title: "Free SSL Certificate",
    description: "Enables encrypted communication and enhances user trust with automatic SSL.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    description: "Comprehensive analytics with real-time traffic and security insights.",
  },
];

export function AdditionalFeatures() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Additional Features
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive security tools designed to protect, optimize, and monitor your applications
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group"
              >
                <div className="bg-white rounded-xl p-5 sm:p-6 md:p-8 shadow-lg border-2 border-gray-200 h-full hover:border-[#1d71b7] hover:shadow-xl transition-all duration-150">
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#1d71b7] rounded-lg flex items-center justify-center mb-4 sm:mb-5 md:mb-6 shadow-md group-hover:scale-110 transition-transform duration-150">
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 text-gray-900 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}