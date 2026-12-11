import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { DollarSign, Workflow, Zap, Brain, MapPin, Shield } from "lucide-react";

export function SmartHybridFeatures() {
  const features = [
    {
      icon: DollarSign,
      title: "Role-based licensing & intelligent seat allocation",
      description: "Reduce license cost without losing features. Assign expensive seats only to users who need advanced capabilities.",
      color: "green"
    },
    {
      icon: Workflow,
      title: "Seamless email routing & unified domain",
      description: "Consistent sender identity across all users. No split domains, no confusing configurations.",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Easy provisioning & migrations",
      description: "Zero downtime, staged rollouts. Move users between platforms without disruption.",
      color: "purple"
    },
    {
      icon: Brain,
      title: "Context-aware DLP (SpamFence integration)",
      description: "Detects sensitive data in email, images, and password-protected attachments. Works across both platforms.",
      color: "orange"
    },
    {
      icon: MapPin,
      title: "Hosted in India",
      description: "Data residency and latency benefits. Meet local compliance requirements with ease.",
      color: "teal"
    },
    {
      icon: Shield,
      title: "Admin console & audit logs",
      description: "Single pane of glass for policies and compliance. Manage hybrid users from one unified interface.",
      color: "indigo"
    }
  ];

  const colorClasses = {
    green: {
      bg: "#089949",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    },
    blue: {
      bg: "#0060b4",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    },
    purple: {
      bg: "#0060b4",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    },
    orange: {
      bg: "#F9B21D",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    },
    teal: {
      bg: "#089949",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    },
    indigo: {
      bg: "#0060b4",
      border: "#DCE6F1",
      hover: "hover:shadow-lg"
    }
  };

  return (
    <section id="features" className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
      <div className="absolute bottom-40 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Key Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
              Everything you need for <span style={{ color: '#089949' }}>smart hybrid email</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Powerful capabilities that work seamlessly across Microsoft 365, Google Workspace, and OfficeConnect
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const colors = colorClasses[feature.color as keyof typeof colorClasses];
              
              return (
                <Card key={index} className={`group p-6 sm:p-8 border-2 ${colors.hover} transition-all duration-300 cursor-pointer`} style={{ borderColor: colors.border }}>
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl shadow-lg mb-3 sm:mb-4`} style={{ backgroundColor: colors.bg }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg sm:text-xl mb-2 sm:mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}