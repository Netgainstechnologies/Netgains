import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Users, Award, Building2, ArrowRight } from "lucide-react";

export function SmartHybridHowItWorks() {
  const steps = [
    {
      number: "1",
      icon: Users,
      title: "Identify power users",
      description: "Executives, procurement, legal — determine who needs advanced features",
      color: "blue"
    },
    {
      number: "2",
      icon: Award,
      title: "Assign premium mailboxes",
      description: "Microsoft 365 or Google Workspace for those users",
      color: "purple"
    },
    {
      number: "3",
      icon: Building2,
      title: "Move rest to OfficeConnect",
      description: "Same domain, unified policies, lower licensing costs",
      color: "green"
    }
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      <div className="absolute bottom-20 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Simple Process
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
              How <span style={{ color: '#089949' }}>SmartHybrid</span> works
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Deploy in 2–5 business days with our staged rollout process
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colorClasses = {
                blue: { bg: "#0060b4", border: "#DCE6F1" },
                purple: { bg: "#0060b4", border: "#DCE6F1" },
                green: { bg: "#089949", border: "#DCE6F1" }
              };
              
              return (
                <div key={index} className="relative">
                  <Card className={`p-6 sm:p-8 border-2 hover:shadow-xl transition-all duration-300`} style={{ borderColor: colorClasses[step.color as keyof typeof colorClasses].border }}>
                    <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full border-4 border-gray-100 flex items-center justify-center shadow-lg">
                      <span className="text-lg sm:text-xl text-gray-700">{step.number}</span>
                    </div>
                    
                    <div className={`w-12 h-12 flex items-center justify-center rounded-xl shadow-lg mb-3 sm:mb-4`} style={{ backgroundColor: colorClasses[step.color as keyof typeof colorClasses].bg }}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 text-gray-900">{step.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600">{step.description}</p>
                  </Card>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl p-6 sm:p-8 border-2" style={{ backgroundColor: 'rgba(0, 96, 180, 0.05)', borderColor: '#089949' }}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#089949' }}>
                <span className="text-white text-lg sm:text-xl">✓</span>
              </div>
              <div>
                <h4 className="text-lg sm:text-xl mb-2 text-gray-900">No domain split, no mailbox migration panic</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Hybrid routing and identity mapping handled by OfficeConnect. Your users won't even notice 
                  they're on different platforms — it all looks like one unified system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}