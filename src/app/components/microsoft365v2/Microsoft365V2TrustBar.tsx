import { Shield, Users, Award, Clock } from "lucide-react";

export function Microsoft365V2TrustBar() {
  const stats = [
    {
      icon: Users,
      value: "500K+",
      label: "Active Users"
    },
    {
      icon: Award,
      value: "15+ Years",
      label: "Microsoft Partner"
    },
    {
      icon: Shield,
      value: "99.99%",
      label: "Uptime SLA"
    },
    {
      icon: Clock,
      value: "24/7",
      label: "Indian Support"
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/5 bg-[#0060b4]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl text-white mb-1">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}