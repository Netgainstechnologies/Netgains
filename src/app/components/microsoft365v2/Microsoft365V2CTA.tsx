import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ArrowRight, Phone, Mail, Calendar, CheckCircle2 } from "lucide-react";

interface Microsoft365V2CTAProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365V2CTA({ onNavigate }: Microsoft365V2CTAProps) {
  return (
    <section className="py-20 bg-[#0060b4] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/5" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Ready to Get Started with Microsoft 365?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join 2,500+ businesses that trust NetGains for their Microsoft 365 deployment
            </p>
          </div>

          <Card className="border-2 border-white/20 shadow-2xl bg-white/95 backdrop-blur-sm">
            <CardContent className="pt-8 pb-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-[#0060b4] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-3xl">1</span>
                  </div>
                  <h3 className="text-lg mb-2">Choose Your Plan</h3>
                  <p className="text-sm text-gray-600">Select the Microsoft 365 plan that fits your needs and budget</p>
                </div>

                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-[#0060b4] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-3xl">2</span>
                  </div>
                  <h3 className="text-lg mb-2">We Migrate Everything</h3>
                  <p className="text-sm text-gray-600">Sit back while we handle the entire migration process</p>
                </div>

                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-[#0060b4] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-3xl">3</span>
                  </div>
                  <h3 className="text-lg mb-2">Start Collaborating</h3>
                  <p className="text-sm text-gray-600">Go live with full 24/7 support from our team</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button 
                  size="lg" 
                  className="bg-[#0060b4] hover:shadow-lg text-lg px-8"
                  onClick={() => onNavigate?.('contact?service=microsoft365')}
                >
                  Start 30-Day Free Trial
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-[#0060b4] text-[#0060b4] hover:shadow-md text-lg px-8"
                  onClick={() => onNavigate?.('contact?service=microsoft365')}
                >
                  Talk to Sales
                </Button>
              </div>

              <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>Setup in 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>Cancel anytime</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <p className="text-center text-gray-700 mb-6 text-sm sm:text-base">
                  <span className="font-semibold">Prefer to speak with an expert?</span> We're here to help!
                </p>
                <div className="flex flex-col gap-4">
                  <Card className="border border-gray-200 hover:border-[#0060b4] hover:shadow-md transition-all">
                    <CardContent className="pt-4 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-[#0060b4]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-gray-600 mb-0.5">Call Us Now</p>
                          <p className="text-gray-900 text-sm font-medium">+91-22-48966000</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-gray-200 hover:border-[#0060b4] hover:shadow-md transition-all">
                    <CardContent className="pt-4 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-[#0060b4]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-gray-600 mb-0.5">Email Us</p>
                          <p className="text-gray-900 max-[320px]:text-[0.65rem] text-[0.7rem] sm:text-sm md:text-base font-medium whitespace-nowrap overflow-hidden text-ellipsis">sales@netgainstechnologies.com</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-gray-200 hover:border-[#0060b4] hover:shadow-md transition-all">
                    <CardContent className="pt-4 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0060b4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-[#0060b4]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-gray-600 mb-0.5">Book a Call</p>
                          <p className="text-gray-900 text-sm font-medium">15-min consultation</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <p className="text-center text-xs sm:text-sm text-gray-500 mt-4 px-2">
                  Available Mon-Sat, 9 AM - 7 PM IST • 24/7 emergency support for existing customers
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8 text-white">
            <p className="text-sm text-white/90">
              🎉 <span className="font-semibold">Limited Time Offer:</span> Get 2 months free when you buy annual Microsoft 365 plans through NetGains
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}