import image_414a8611ed7bdf46466f3802711c118c0265c02e from '@/assets/414a8611ed7bdf46466f3802711c118c0265c02e.png';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { DollarSign, Shield, Workflow, CheckCircle2 } from "lucide-react";

interface SmartHybridHeroProps {
  onNavigate?: (page: string) => void;
}

export function SmartHybridHero({ onNavigate }: SmartHybridHeroProps) {
  return (
    <section className="relative pt-8 pb-12 sm:pb-16 md:pb-20 lg:pb-32 overflow-hidden">
      {/* Split background - Microsoft blue left, Google colors middle, OfficeConnect green right */}
      <div className="absolute inset-0">
        <div className="absolute left-0 w-1/3 h-full bg-gradient-to-r from-blue-600/10 to-blue-400/5" />
        <div className="absolute left-1/3 w-1/3 h-full bg-gradient-to-r from-yellow-400/5 via-red-400/5 to-green-400/5" />
        <div className="absolute right-0 w-1/3 h-full bg-gradient-to-l from-green-600/10 to-green-400/5" />
      </div>
      
      <div className="absolute inset-0 bg-grid-gray-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-6">
                <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100 w-fit">
                  <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                  <span className="text-xs sm:text-sm">Smart Licensing</span>
                </Badge>
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100 w-fit">
                  <Workflow className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                  <span className="text-xs sm:text-sm">Hybrid Integration</span>
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6">
                <span className="text-gray-900">SmartHybrid</span>
              </h1>
              
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6 text-gray-700">
                Cost-smart email that works with Google Workspace or Microsoft 365
              </p>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8">
                Give power users premium mailboxes. Keep everyone else efficient with OfficeConnect — one domain, 
                one admin panel, smarter licensing.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 w-full sm:w-auto" onClick={() => onNavigate?.("contact?service=smarthybrid")}>
                  Book a Demo
                </Button>
                <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 w-full sm:w-auto" onClick={() => {
                  const pricingSection = document.getElementById('pricing');
                  if (pricingSection) {
                    pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}>
                  See Savings Estimate
                </Button>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                15-minute demo • Hosted in India
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">Hosted in India</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">24×7 Support</span>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <img 
                src={image_414a8611ed7bdf46466f3802711c118c0265c02e} 
                alt="Enterprise Hybrid Email diagram showing integration between Microsoft 365, Google Workspace, and OfficeConnect platforms"
                className="w-full h-auto opacity-90 mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}