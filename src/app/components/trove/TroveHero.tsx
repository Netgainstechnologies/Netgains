import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Archive, Shield, Search, Lock, CheckCircle2 } from "lucide-react";

interface TroveHeroProps {
  onNavigate?: (page: string) => void;
}

export function TroveHero({ onNavigate }: TroveHeroProps) {
  return (
    <section className="relative pt-8 pb-20 md:pb-32 bg-white overflow-hidden">
      {/* Background grid pattern removed for flat design */}
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge className="bg-[#0974B0] text-white border-[#0974B0] hover:bg-[#0974B0] w-fit shadow-lg">
                  <Archive className="w-4 h-4 mr-2" />
                  Email Archiving SaaS
                </Badge>
                <Badge className="bg-[#219E4A] text-white border-[#219E4A] hover:bg-[#219E4A] w-fit shadow-lg">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Compliance Ready
                </Badge>
              </div>
              
              <h1 className="text-5xl md:text-6xl mb-6 text-[#000000]">
                <span className="text-[rgb(0,96,180)]">Trove</span> <span className="text-3xl md:text-4xl font-[Manrope]">– Your Digital Archive</span>
              </h1>
              
              <p className="text-xl text-[#000000] mb-8 opacity-70">
                Enterprise email archiving powered by NetGains FlexCloud. 
                Secure, searchable, and compliant email retention for legal discovery, 
                regulatory compliance, and business continuity.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="bg-[#CE2232] hover:bg-[#B01D2A] text-white shadow-xl"
                  onClick={() => onNavigate?.("contact?service=trove")}
                >
                  Start Free 30-Day Trial
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-[#0974B0] text-[rgb(0,96,180)] hover:bg-[#0974B0] hover:text-white shadow-lg"
                  onClick={() => onNavigate?.("contact?service=trove")}
                >
                  Schedule a Demo
                </Button>
              </div>
              
              <p className="text-sm text-[#000000] opacity-50">
                No credit card required • Archive unlimited emails • Cancel anytime
              </p>
            </div>
            
            <div className="relative lg:block hidden">
              <div className="relative bg-[#F5F5F5] rounded-3xl shadow-2xl p-10 border-2 border-[#CCCCCC]">
                <div className="grid grid-cols-2 gap-5">
                  <div className="group bg-white rounded-2xl p-7 border-2 border-[#CCCCCC] hover:border-[#0974B0] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className="bg-[rgb(0,96,180)] rounded-xl p-3 w-fit mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Archive className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-[#000000]">Auto Archive</h3>
                    <p className="text-sm text-[#000000] opacity-70 mb-3">Automatic email capture and retention</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-[#FFE004] rounded-full"></div>
                    </div>
                  </div>
                  <div className="group bg-white rounded-2xl p-7 border-2 border-[#CCCCCC] hover:border-[#0974B0] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className="bg-[rgb(0,96,180)] rounded-xl p-3 w-fit mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Search className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-[#000000]">Instant Search</h3>
                    <p className="text-sm text-[#000000] opacity-70 mb-3">Find any email in milliseconds</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-[#FFE004] rounded-full"></div>
                    </div>
                  </div>
                  <div className="group bg-white rounded-2xl p-7 border-2 border-[#CCCCCC] hover:border-[#219E4A] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className="bg-[#219E4A] rounded-xl p-3 w-fit mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-[#000000]">Compliance</h3>
                    <p className="text-sm text-[#000000] opacity-70 mb-3">Meet legal and regulatory requirements</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-[#FFE004] rounded-full"></div>
                    </div>
                  </div>
                  <div className="group bg-white rounded-2xl p-7 border-2 border-[#CCCCCC] hover:border-[#219E4A] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className="bg-[#219E4A] rounded-xl p-3 w-fit mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Lock className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-[#000000]">Secure</h3>
                    <p className="text-sm text-[#000000] opacity-70 mb-3">Encrypted, tamper-proof storage</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-[#FFE004] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}