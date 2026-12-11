import { Button } from "../ui/button";
import { Cloud, Server, Shield, Zap } from "lucide-react";
import { Badge } from "../ui/badge";
import { ArrowRight } from "lucide-react";

interface HeroDNSSyncProps {
  onNavigate?: (page: string) => void;
}

export function HeroDNSSync({ onNavigate }: HeroDNSSyncProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.03] bg-[size:20px_20px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-2 rounded-full w-fit text-xs sm:text-sm">
              <Server className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Enterprise DNS Infrastructure</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">
              DNSSync
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-900 leading-tight">
              Enterprise-Grade DNS Orchestration & Redundancy
            </p>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              Eliminate single points of failure with intelligent multi-provider DNS synchronization. 
              Unify DNS management across AWS Route53, Cloudflare, Google Cloud DNS, and Azure DNS 
              from a single control plane.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1 bg-cyan-100 text-cyan-700 border-cyan-200">
                <Cloud className="w-3 h-3 mr-1" />
                Multi-Provider Sync
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700 border-blue-200">
                <Shield className="w-3 h-3 mr-1" />
                99.99% Uptime SLA
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 bg-indigo-100 text-indigo-700 border-indigo-200">
                <Zap className="w-3 h-3 mr-1" />
                Real-Time Monitoring
              </Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="bg-cyan-600 hover:bg-cyan-700 text-white transition-all duration-150 min-h-[48px]"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50 transition-all duration-150 min-h-[48px]"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Book Demo
              </Button>
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            {/* DNS Topology Visualization */}
            <div className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-2xl border-2 border-cyan-200">
              <div className="space-y-4 sm:space-y-6">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-base sm:text-lg md:text-xl text-cyan-700 mb-1 sm:mb-2">DNS Redundancy Architecture</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Zero-downtime multi-provider synchronization</p>
                </div>
                
                {/* Central Management Node */}
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl sm:rounded-2xl blur-xl opacity-30"></div>
                    <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
                      <Server className="w-10 h-10 sm:w-12 sm:h-12 text-white mx-auto mb-2" />
                      <p className="text-white text-xs sm:text-sm text-center">DNSSync</p>
                      <p className="text-cyan-100 text-xs text-center">Control Plane</p>
                    </div>
                  </div>
                </div>
                
                {/* Connection Lines */}
                <div className="relative h-6 sm:h-8">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-300 to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-6 sm:h-8 bg-cyan-300 -translate-x-1/2"></div>
                </div>
                
                {/* DNS Providers Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border-2 border-orange-200 text-center">
                    <Cloud className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-orange-900">AWS Route53</p>
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-700">Synced</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border-2 border-blue-200 text-center">
                    <Cloud className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-blue-900">Cloudflare</p>
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-700">Synced</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border-2 border-green-200 text-center">
                    <Cloud className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-green-900">Google DNS</p>
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-700">Synced</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border-2 border-indigo-200 text-center">
                    <Cloud className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600 mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-indigo-900">Azure DNS</p>
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-700">Synced</span>
                    </div>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 mt-4 border-t-2 border-cyan-100">
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl text-cyan-600 mb-1 font-bold">{'<100ms'}</div>
                    <div className="text-xs text-gray-600">Sync Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl text-blue-600 mb-1 font-bold">99.99%</div>
                    <div className="text-xs text-gray-600">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl text-indigo-600 mb-1 font-bold">4+</div>
                    <div className="text-xs text-gray-600">Providers</div>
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