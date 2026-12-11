import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle2, ArrowRight, Calendar, Database, Users, Shield } from "lucide-react";
import { Button } from "../ui/button";

interface GoogleWorkspaceMigrationProps {
  onNavigate?: (page: string) => void;
}

export function GoogleWorkspaceMigration({ onNavigate }: GoogleWorkspaceMigrationProps) {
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
      description: "Create accounts, transfer data, configure devices, and train your team on Google Workspace",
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
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-green-50/20 to-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-green-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-green-100 mb-3 sm:mb-4">
              Hassle-Free Migration
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-tight">
              Migrate to Google Workspace in <span className="text-green-600">7 Days</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our white-glove migration service handles everything — from Microsoft 365, Office 365, 
              any IMAP/POP email, or legacy systems to Google Workspace with zero data loss.
            </p>
          </div>

          {/* Migration Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-10 sm:mb-12 lg:mb-14">
            {migrationSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="border-2 hover:border-green-200 hover:shadow-lg transition-all duration-150 h-full">
                  <CardContent className="pt-4 sm:pt-5 md:pt-6 p-4 sm:p-5 md:p-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                    </div>
                    <div className="mb-2">
                      <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
                        {step.duration}
                      </Badge>
                    </div>
                    <h3 className="text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </CardContent>
                </Card>
                {index < migrationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-green-600" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Migration Guarantees */}
          <Card className="bg-[#e3f2f9] border-blue-200 mb-12">
            <CardContent className="pt-6">
              <h3 className="text-2xl mb-6 text-center">Our Migration Guarantee</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {guarantees.map((guarantee, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{guarantee}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Supported Platforms */}
          <div className="text-center">
            <h3 className="text-xl mb-6 text-gray-700">Migrate From Any Platform</h3>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                "Microsoft 365",
                "Office 365", 
                "Exchange Server",
                "Gmail",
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
                  className="border-gray-300 text-gray-700 hover:border-green-300 hover:bg-green-50"
                >
                  {platform}
                </Badge>
              ))}
            </div>
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => onNavigate && onNavigate('contact?service=googleworkspace')}
            >
              Get Free Migration Assessment
            </Button>
            <p className="text-sm text-gray-500 mt-4">
              No commitment required • Get migration plan in 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceMigration;