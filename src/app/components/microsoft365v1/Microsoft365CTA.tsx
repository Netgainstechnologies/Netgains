import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ArrowRight, Phone, Mail, Calendar } from "lucide-react";

interface Microsoft365CTAProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365CTA({ onNavigate }: Microsoft365CTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-white opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[#0060b4]/20 shadow-2xl bg-white">
            <CardContent className="pt-6 sm:pt-7 pb-6 sm:pb-7 p-4 sm:p-6">
              <div className="text-center mb-6 sm:mb-7">
                <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 leading-tight">
                  Ready to Switch to <span className="text-[#0060b4]">Microsoft 365</span>?
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                  Get started in 3 simple steps with NetGains support every step of the way
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-7">
                <div className="text-center p-4 sm:p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#0060b4] font-bold">1</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Choose Your Plan</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">Select the right Microsoft 365 plan for your business size</p>
                </div>

                <div className="text-center p-4 sm:p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#0060b4] font-bold">2</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Free Migration</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">We handle everything — data transfer, DNS, user setup</p>
                </div>

                <div className="text-center p-4 sm:p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#0060b4] font-bold">3</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Go Live</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">Start collaborating with 24/7 NetGains support</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-7">
                <Button 
                  size="lg" 
                  className="bg-[#0060b4] hover:shadow-lg transition-all duration-150 min-h-[48px] w-full sm:w-auto"
                  onClick={() => onNavigate?.('contact?service=microsoft365v2')}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#0060b4] text-[#0060b4] hover:shadow-md transition-all duration-150 min-h-[48px] w-full sm:w-auto"
                  onClick={() => onNavigate?.('contact?service=microsoft365v2')}
                >
                  Schedule Demo
                </Button>
              </div>

              <div className="border-t border-gray-200 pt-6 sm:pt-7">
                <p className="text-center text-sm sm:text-base text-gray-700 mb-4 sm:mb-5 leading-relaxed">
                  Prefer to talk to a Microsoft 365 expert? We're here to help!
                </p>
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 sm:gap-4">
                  <a href="tel:+912248966000" className="block min-h-[80px]">
                    <Card className="border border-gray-200 hover:border-[#0060b4]/30 hover:shadow-md active:shadow-lg transition-all duration-150 cursor-pointer h-full">
                      <CardContent className="pt-5 sm:pt-6 pb-5 sm:pb-6 px-4 sm:px-5">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Call Us</p>
                            <p className="text-sm sm:text-base text-gray-900 whitespace-nowrap">+91-22-48966000</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </a>

                  <a href="mailto:sales@netgainstechnologies.com" className="block min-h-[80px]">
                    <Card className="border border-gray-200 hover:border-[#0060b4]/30 hover:shadow-md active:shadow-lg transition-all duration-150 cursor-pointer h-full">
                      <CardContent className="pt-5 sm:pt-6 pb-5 sm:pb-6 px-4 sm:px-5">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4]" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Email Us</p>
                            <p className="text-sm sm:text-base text-gray-900 truncate">sales@netgainstechnologies.com</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </a>

                  <a href="#" className="block min-h-[80px]">
                    <Card className="border border-gray-200 hover:border-[#0060b4]/30 hover:shadow-md active:shadow-lg transition-all duration-150 cursor-pointer h-full">
                      <CardContent className="pt-5 sm:pt-6 pb-5 sm:pb-6 px-4 sm:px-5">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm text-gray-600 mb-1">Book Meeting</p>
                            <p className="text-sm sm:text-base text-gray-900 whitespace-nowrap">Schedule 15-min call</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}