import { Server, Zap, Shield, Globe } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: Server,
      value: "99.99%",
      label: "Platform Uptime",
      description: "Enterprise-grade reliability with redundant infrastructure",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: Zap,
      value: "<100ms",
      label: "Sync Latency",
      description: "Near-instant DNS record propagation across providers",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Shield,
      value: "500+",
      label: "Enterprise Customers",
      description: "Trusted by Fortune 500 and leading technology companies",
      color: "from-indigo-500 to-purple-600"
    },
    {
      icon: Globe,
      value: "50K+",
      label: "Domains Managed",
      description: "Managing critical DNS infrastructure worldwide",
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-cyan-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border-2 border-gray-100 hover:border-cyan-200 hover:shadow-xl transition-all duration-150 text-center group"
                >
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-150 shadow-lg`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                  </div>
                  
                  <div className="text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-2 font-light leading-tight">
                    {stat.value}
                  </div>
                  
                  <div className="text-base sm:text-lg text-gray-900 mb-2 leading-tight">
                    {stat.label}
                  </div>
                  
                  <div className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}