import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle2, Clock, FileText, Database, Users, Shield, CheckCheck } from "lucide-react";
import { Button } from "../ui/button";

interface Microsoft365V2MigrationProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365V2Migration({ onNavigate }: Microsoft365V2MigrationProps) {
  const timeline = [
    {
      day: "Day 1",
      icon: FileText,
      title: "Discovery & Planning",
      tasks: [
        "15-min consultation call",
        "Audit current email system",
        "Map users, mailboxes, and data",
        "Create migration strategy doc"
      ]
    },
    {
      day: "Day 2-3",
      icon: Database,
      title: "Pre-Migration Setup",
      tasks: [
        "Create Microsoft 365 tenant",
        "Configure DNS records",
        "Setup SPF, DKIM, DMARC",
        "Test email flow"
      ]
    },
    {
      day: "Day 4-5",
      icon: Clock,
      title: "Data Migration",
      tasks: [
        "Migrate emails & attachments",
        "Transfer contacts & calendars",
        "Move files to OneDrive",
        "Preserve folder structure"
      ]
    },
    {
      day: "Day 6-7",
      icon: Users,
      title: "User Onboarding",
      tasks: [
        "Create user accounts",
        "Configure Outlook & devices",
        "Conduct training sessions",
        "Distribute access credentials"
      ]
    }
  ];

  const platforms = [
    "Google Workspace", "Gmail", "Yahoo Mail", "Exchange Server",
    "Office 365 (tenant transfer)", "Zimbra", "IceWarp", "cPanel",
    "Plesk", "Lotus Notes", "IMAP/POP servers", "Any email platform"
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-4">
              White-Glove Migration Service
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Switch to Microsoft 365 in Just <span className="text-[#0060b4]">7 Days</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven migration process ensures zero downtime, zero data loss, and zero headaches. 
              We've successfully migrated 2,500+ businesses.
            </p>
          </div>

          {/* Migration Timeline */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {timeline.map((phase, index) => (
              <Card key={index} className="border-2 hover:border-[#0060b4]/30 hover:shadow-lg transition-all relative">
                <CardContent className="pt-6">
                  <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 mb-4">
                    {phase.day}
                  </Badge>
                  <div className="w-12 h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center mb-4">
                    <phase.icon className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-lg mb-4">{phase.title}</h3>
                  <ul className="space-y-2">
                    {phase.tasks.map((task, tIndex) => (
                      <li key={tIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{task}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                {index < timeline.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-6 h-6 bg-[#0060b4] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Guarantees */}
          <Card className="bg-[#0060b4] border-[#0060b4] text-white mb-12">
            <CardContent className="pt-8 pb-8">
              <div className="text-center mb-8">
                <Shield className="w-16 h-16 mx-auto mb-4 text-white" />
                <h3 className="text-3xl mb-2">Our Migration Guarantee</h3>
                <p className="text-white/90">We stand behind every migration with real commitments</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Zero Data Loss",
                    description: "We verify every email, contact, and file is migrated. If anything is missing, we find it."
                  },
                  {
                    title: "Zero Downtime",
                    description: "Your team keeps working during migration. Email flows continuously throughout the process."
                  },
                  {
                    title: "90-Day Support",
                    description: "Dedicated support for 90 days post-migration. We're with you until everything is perfect."
                  }
                ].map((guarantee, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                    <CheckCheck className="w-8 h-8 mb-3" />
                    <h4 className="text-xl mb-2">{guarantee.title}</h4>
                    <p className="text-white/90 text-sm">{guarantee.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Supported Platforms */}
          <div className="text-center mb-12">
            <h3 className="text-2xl mb-4">Migrate From Any Email Platform</h3>
            <p className="text-gray-600 mb-6">
              We've successfully migrated from these platforms and more
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {platforms.map((platform, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="border-gray-300 text-gray-700 hover:border-[#0060b4]/30 hover:bg-[#0060b4]/10 text-sm py-1.5"
                >
                  {platform}
                </Badge>
              ))}
            </div>
          </div>

          {/* Case Study */}
          <Card className="border-2 border-[#0060b4]/20 bg-white">
            <CardContent className="pt-8 pb-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge className="bg-green-100 text-green-700 border-green-200 mb-4">
                    Real Customer Story
                  </Badge>
                  <h3 className="text-2xl mb-4">
                    "450 Users Migrated Over Weekend — Zero Issues"
                  </h3>
                  <p className="text-gray-700 mb-4">
                    "We were terrified of downtime during our Google Workspace to Microsoft 365 migration. 
                    NetGains completed the entire migration over a Friday night. Monday morning, everyone 
                    logged in seamlessly. Not a single email was lost."
                  </p>
                  <p className="text-gray-900 mb-2">— Rajesh Malhotra, IT Director</p>
                  <p className="text-sm text-gray-600">Manufacturing Company, 450 users</p>
                </div>
                <div className="bg-white rounded-lg p-6 border border-blue-200">
                  <h4 className="text-lg mb-4">Migration Statistics</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Total Data Migrated</span>
                        <span className="text-gray-900">2.3 TB</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#0060b4] h-2 rounded-full" style={{width: '100%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Migration Duration</span>
                        <span className="text-gray-900">18 hours</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">User Satisfaction</span>
                        <span className="text-gray-900">98%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#0060b4] h-2 rounded-full" style={{width: '98%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-[#0060b4] hover:shadow-lg text-lg px-8"
              onClick={() => onNavigate?.("contact?service=microsoft365")}
            >
              Get Free Migration Assessment
            </Button>
            <p className="text-sm text-gray-600 mt-4">
              30-minute call • No commitment • Get detailed migration plan in 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}