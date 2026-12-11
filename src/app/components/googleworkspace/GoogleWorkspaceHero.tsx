import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Cloud, Shield, Zap, CheckCircle2 } from "lucide-react";

export function GoogleWorkspaceHero() {
  return (
    <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 w-1/4 h-full bg-gradient-to-r from-blue-500/10 to-transparent" />
        <div className="absolute left-1/4 w-1/4 h-full bg-gradient-to-r from-red-500/10 to-transparent" />
        <div className="absolute left-2/4 w-1/4 h-full bg-gradient-to-r from-yellow-500/10 to-transparent" />
        <div className="absolute right-0 w-1/4 h-full bg-gradient-to-l from-green-500/10 to-transparent" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100 w-fit">
                  <Cloud className="w-4 h-4 mr-2" />
                  Google Cloud
                </Badge>
                <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100 w-fit">
                  <Zap className="w-4 h-4 mr-2" />
                  AI-Powered
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-red-600 to-yellow-600 bg-clip-text text-transparent">Google Workspace</span>
              </h1>
              
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6 text-gray-800 leading-tight">
                Collaborate smarter with Google's productivity suite
              </p>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Get Gmail, Drive, Docs, Sheets, Meet, and more — all integrated seamlessly. 
                Managed by NetGains with dedicated Indian support and data residency options.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 transition-all duration-150 min-h-[48px]">
                  Get Google Workspace
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-150 min-h-[48px]">
                  Compare Plans
                </Button>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                Free migration from any email platform • 24×7 support • India data center
              </p>
              
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <span className="text-xs sm:text-sm">Google Cloud Partner</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  <span className="text-xs sm:text-sm">24×7 Support</span>
                </div>
              </div>
            </div>
            
            <div className="relative lg:block hidden">
              <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 border border-gray-200">
                <div className="space-y-5 sm:space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 via-red-600 via-yellow-600 to-green-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg text-gray-900">Google Workspace</h3>
                      <p className="text-xs sm:text-sm text-gray-500">Complete collaboration suite</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom domain Gmail with AI features</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Google Meet video conferencing</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">30GB to unlimited Drive storage</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Docs, Sheets, Slides collaboration</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Advanced admin controls</span>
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

export default GoogleWorkspaceHero;