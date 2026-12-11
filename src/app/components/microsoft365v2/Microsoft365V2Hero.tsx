import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Shield, Zap, CheckCircle2, ArrowRight } from "lucide-react";

interface Microsoft365V2HeroProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365V2Hero({ onNavigate }: Microsoft365V2HeroProps) {

  const handleViewPlansClick = () => {
    const plansSection = document.getElementById("m365-plans");
    if (!plansSection) return;

    const headerOffset = 80; // fixed/sticky header height
    const elementPosition = plansSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative pt-8 pb-20 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gray-50" />
      <div className="absolute inset-0 bg-grid-gray-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20">
                  <Shield className="w-4 h-4 mr-2" />
                  Microsoft CSP Partner
                </Badge>
                <Badge className="bg-gray-100 text-gray-700 border-gray-200">
                  <Zap className="w-4 h-4 mr-2" />
                  Instant Provisioning
                </Badge>
              </div>

              <h1 className="text-5xl md:text-6xl mb-6">
                <span className="text-[#0060b4]">Microsoft 365</span> for Indian Businesses
              </h1>

              <p className="text-3xl md:text-4xl mb-6 text-gray-800">
                Office apps + email + cloud storage — all managed by NetGains
              </p>

              <p className="text-xl text-gray-600 mb-8">
                Get Outlook, Word, Excel, PowerPoint, Teams, and 1TB OneDrive with
                24×7 Indian support, free migration, and SpamFence security integration.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-[#0060b4] hover:shadow-lg text-lg px-8"
                  onClick={() => onNavigate?.("contact?service=microsoft365")}
                >
                  Get Microsoft 365
                </Button>

                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#0060b4] text-[#0060b4] hover:shadow-md text-lg px-8"
                  onClick={handleViewPlansClick}
                >
                  View Plans & Pricing
                </Button>

              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-green-800">
                  <span className="font-semibold">Limited Time Offer:</span> Free migration + 2 months extra when you buy annual plans
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                {["Free Migration", "24×7 Support", "30-Day Trial"].map((text) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT CARD – DESKTOP ONLY */}
            <div className="relative lg:block hidden">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center text-white">
                      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl text-gray-900">Microsoft 365</h3>
                      <p className="text-gray-600">Business Standard</p>
                    </div>
                  </div>

                  

                  <div className="space-y-3">
                    {[
                      "Desktop & mobile Office apps",
                      "50GB mailbox + Outlook",
                      "1TB OneDrive cloud storage",
                      "Teams with 300-person meetings",
                      "SharePoint & collaboration",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className="w-full bg-[#0060b4] hover:shadow-lg" 
                    size="lg"
                    onClick={() => onNavigate?.("contact?service=microsoft365")}
                  >
                    Start Free Trial
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    No credit card required • Setup in 5 minutes
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}