import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Mail, Server, Cloud, Database, Workflow, CheckCircle2, Clock } from "lucide-react";

export function TroveIntegrations() {
  const platforms = [
    { name: "Microsoft Exchange", supported: true },
    { name: "Office 365", supported: true },
    { name: "Google Workspace", supported: true },
    { name: "Zimbra", supported: true },
    { name: "IceWarp", supported: true },
    { name: "Postfix", supported: true },
    { name: "Sendmail", supported: true },
    { name: "Exim", supported: true },
    { name: "Qmail", supported: true },
    { name: "Any SMTP Server", supported: true }
  ];

  const integrationMethods = [
    {
      icon: Mail,
      title: "Journal-Level Capture",
      description: "Automatic BCC or journal copy of all emails",
      color: "#0974B0",
      bg: "#F0F7FB",
      border: "#0974B0"
    },
    {
      icon: Server,
      title: "SMTP Gateway",
      description: "Archive as emails pass through your infrastructure",
      color: "#0974B0",
      bg: "#F0F7FB",
      border: "#0974B0"
    },
    {
      icon: Cloud,
      title: "API Integration",
      description: "Direct integration with cloud email providers",
      color: "#219E4A",
      bg: "#EAF7F0",
      border: "#219E4A"
    },
    {
      icon: Database,
      title: "PST Import",
      description: "Import existing PST/MBOX archives",
      color: "#FFE004",
      bg: "#FFFEF0",
      border: "#FFE004"
    }
  ];

  return (
    <section className="py-20 bg-[#F5F5F5] relative overflow-hidden">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0974B0] text-white border-[#0974B0] hover:bg-[#0974B0] mb-4 shadow-lg">
              Universal Compatibility
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6 text-[#000000]">
              Integrates with <span className="text-[#0974B0]">Any Email Platform</span>
            </h2>
            <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              Seamlessly archive emails from any email server or cloud platform
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-2 border-[#CCCCCC] bg-white hover:border-[#0974B0] hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#0974B0] rounded-xl shadow-lg">
                  <Workflow className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl text-[#000000]">Integration Methods</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {integrationMethods.map((method, index) => (
                  <div key={index} className="rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer border-2" style={{ backgroundColor: method.bg, borderColor: method.border }}>
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: method.bg }}>
                        <method.icon className="w-5 h-5" style={{ color: method.color }} />
                      </div>
                      <div>
                        <div className="mb-1 text-[#000000] font-semibold">{method.title}</div>
                        <p className="text-sm text-[#000000] opacity-70">{method.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#CCCCCC] bg-white hover:border-[#219E4A] hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[#219E4A] rounded-xl shadow-lg">
                  <Server className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl text-[#000000]">Supported Platforms</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map((platform, index) => (
                  <div key={index} className="flex items-center gap-2 bg-[#EAF7F0] border-2 border-[#219E4A] rounded-lg p-3 hover:bg-white hover:border-[#219E4A] transition-colors cursor-pointer">
                    <CheckCircle2 className="w-4 h-4 text-[#219E4A] flex-shrink-0" />
                    <span className="text-sm text-[#000000] opacity-80">{platform.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-8 bg-[rgb(0,96,180)] border-none shadow-2xl text-white">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl mb-2">Quick Setup & Migration</h3>
                  <p className="text-white opacity-90">
                    Our expert team helps you set up archiving in hours, not days. Import existing archives 
                    from PST files or other systems, and start capturing new emails immediately.
                  </p>
                </div>
                <div className="flex flex-col gap-3 w-full md:w-auto">
                  <Badge className="bg-white text-[#0974B0] border-white hover:bg-white px-4 py-2 w-fit shadow-lg">
                    <Clock className="w-4 h-4 mr-2" />
                    Setup in 2-4 Hours
                  </Badge>
                  <Badge className="bg-white text-[#219E4A] border-white hover:bg-white px-4 py-2 w-fit shadow-lg">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Free Migration Support
                  </Badge>
                </div>
              </div>
            </Card>
        </div>
      </div>
    </section>
  );
}