import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ArrowRight, Phone, Mail, Calendar } from "lucide-react";

interface GoogleWorkspaceCTAProps {
  onNavigate?: (page: string) => void;
}

export function GoogleWorkspaceCTA({ onNavigate }: GoogleWorkspaceCTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 w-1/4 h-full bg-[#0974B0]/5" />
        <div className="absolute left-1/4 w-1/4 h-full bg-[#CE2232]/5" />
        <div className="absolute left-2/4 w-1/4 h-full bg-[#FFE004]/5" />
        <div className="absolute right-0 w-1/4 h-full bg-[#219E4A]/5" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[#219E4A]/30 shadow-2xl bg-white">
            <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 p-4 sm:p-6">
              <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 leading-tight">
                  Ready to Switch to <span className="text-[#0974B0]">Google Workspace</span>?
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                  Get started in 3 simple steps with NetGains support every step of the way
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="text-center p-4 sm:p-6 bg-[#e3f2f9] rounded-lg">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#219E4A] font-bold">1</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Choose Your Plan</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">Select the right Google Workspace plan for your business size</p>
                </div>

                <div className="text-center p-4 sm:p-6 bg-[#e7f5ed] rounded-lg">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#219E4A] font-bold">2</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Free Migration</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">We handle everything — data transfer, DNS, user setup</p>
                </div>

                <div className="text-center p-4 sm:p-6 bg-[#fffbe6] rounded-lg">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                    <span className="text-xl sm:text-2xl text-[#219E4A] font-bold">3</span>
                  </div>
                  <h3 className="text-base sm:text-lg mb-2">Go Live</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">Start collaborating with 24/7 NetGains support</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
                <Button 
                  size="lg" 
                  className="bg-[#219E4A] hover:bg-[#1a7e3b] shadow-lg transition-all duration-150 min-h-[48px] w-full sm:w-auto"
                  onClick={() => onNavigate && onNavigate('contact?service=googleworkspace')}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-[#0974B0] text-[#0974B0] hover:bg-[#e3f2f9] hover:text-[#0974B0] transition-all duration-150 min-h-[48px] w-full sm:w-auto"
                  onClick={() => onNavigate && onNavigate('contact?service=googleworkspace')}
                >
                  Schedule Demo
                </Button>
              </div>

              <div className="border-t border-gray-200 pt-6 sm:pt-8">
                <p className="text-center text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                  Prefer to talk to a Google Workspace expert? We're here to help!
                </p>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  <Card className="border border-gray-200 hover:border-[#219E4A] transition-all duration-150">
                    <CardContent className="pt-3 sm:pt-4 pb-3 sm:pb-4 p-3 sm:p-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#e7f5ed] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#219E4A]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm text-gray-600">Call Us</p>
                          <p className="text-sm sm:text-base text-gray-900">+91-22-48966000</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-gray-200 hover:border-[#219E4A] transition-all duration-150">
                    <CardContent className="pt-3 sm:pt-4 pb-3 sm:pb-4 p-3 sm:p-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#e7f5ed] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#219E4A]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm text-gray-600">Email Us</p>
                          <p className="text-xs sm:text-sm md:text-base text-gray-900">sales@netgainstechnologies.com</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-gray-200 hover:border-[#219E4A] transition-all duration-150">
                    <CardContent className="pt-3 sm:pt-4 pb-3 sm:pb-4 p-3 sm:p-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#e7f5ed] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#219E4A]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm text-gray-600">Book Meeting</p>
                          <p className="text-sm sm:text-base text-gray-900">Schedule 15-min call</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}