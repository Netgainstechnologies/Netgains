import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle2, ArrowRight, Calendar, Database, Users, Shield } from "lucide-react";
import { Button } from "../ui/button";

export function Microsoft365Migration() {
  const migrationSteps = [
    {
      icon: Calendar,
      title: "Free Assessment",
      description: "15-minute call to understand your current setup, user count, and migration timeline",
      duration: "Day 1"
    },
    {
      icon: Database,
      title: "Data Migration Planning",
      description: "We map your email, contacts, calendars, and files. Setup DNS records and verify domains",
      duration: "Day 2-3"
    },
    {
      icon: Users,
      title: "User Onboarding",
      description: "Create accounts, transfer data, configure devices, and train your team on Microsoft 365",
      duration: "Day 4-7"
    },
    {
      icon: Shield,
      title: "Post-Migration Support",
      description: "90 days of dedicated support to ensure smooth transition and resolve any issues",
      duration: "90 Days"
    }
  ];

  const guarantees = [
    "Zero data loss guarantee",
    "No downtime during migration",
    "Free DNS configuration support",
    "Unlimited migration retries if needed",
    "User training included at no cost",
    "90-day post-migration support"
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-3 sm:mb-4">
              Hassle-Free Migration
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 leading-tight">
              Migrate to Microsoft 365 in <span className="text-[#0060b4]">7 Days</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our white-glove migration service handles everything — from Google Workspace, Exchange Server, 
              any IMAP/POP email, or legacy systems to Microsoft 365 with zero data loss.
            </p>
          </div>

          {/* Migration Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10 sm:mb-12 lg:mb-14">
            {migrationSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="border-2 hover:border-[#0060b4]/20 hover:shadow-lg transition-all duration-150 h-full">
                  <CardContent className="pt-4 sm:pt-5 p-4 sm:p-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4]" />
                    </div>
                    <div className="mb-2">
                      <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 text-xs">
                        {step.duration}
                      </Badge>
                    </div>
                    <h3 className="text-base sm:text-lg mb-2">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
                {index < migrationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-[#0060b4]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Migration Guarantees */}
          <Card className="bg-gray-50 border-gray-200 mb-8 sm:mb-10 lg:mb-11">
            <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
              <h3 className="text-xl sm:text-2xl mb-4 sm:mb-5 text-center">Our Migration Guarantee</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {guarantees.map((guarantee, index) => (
                  <div key={index} className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0060b4] flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700">{guarantee}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Supported Platforms */}
          <div className="text-center">
            <h3 className="text-lg sm:text-xl mb-4 sm:mb-5 text-gray-700">Migrate From Any Platform</h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-7">
              {[
                "Google Workspace",
                "Gmail",
                "Exchange Server",
                "Office 365",
                "Yahoo Mail",
                "IMAP/POP Servers",
                "Zimbra",
                "IceWarp",
                "Lotus Notes",
                "Any Email System"
              ].map((platform, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="border-gray-300 text-gray-700 hover:border-[#0060b4]/30 hover:shadow-sm transition-all duration-150 text-xs sm:text-sm"
                >
                  {platform}
                </Badge>
              ))}
            </div>
            <Button size="lg" className="bg-[#0060b4] hover:shadow-lg transition-all duration-150 min-h-[48px] w-full sm:w-auto">
              Get Free Migration Assessment
            </Button>
            <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
              No commitment required • Get migration plan in 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}