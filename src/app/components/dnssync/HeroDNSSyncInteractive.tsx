import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Cloud, Server, Shield, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { Badge } from "../ui/badge";
import { motion } from "motion/react";
import { ProductDeckAccess } from "../shared/ProductDeckAccess";

interface HeroDNSSyncProps {
  onNavigate?: (page: string) => void;
}

export function HeroDNSSyncInteractive({ onNavigate }: HeroDNSSyncProps) {
  const [activeProvider, setActiveProvider] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  const providers = [
    { name: "AWS Route53", color: "#FF9900", bgColor: "#FFF5E6", borderColor: "#FF9900" },
    { name: "Cloudflare", color: "#F38020", bgColor: "#FFF4ED", borderColor: "#F38020" },
    { name: "Google DNS", color: "#4285F4", bgColor: "#E8F0FE", borderColor: "#4285F4" },
    { name: "Azure DNS", color: "#0078D4", bgColor: "#E5F1FB", borderColor: "#0078D4" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProvider((prev) => (prev + 1) % 4);
      setPulseCount((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#E8F4FC] pt-6 pb-12 sm:pt-8 sm:pb-16">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.03] bg-[size:20px_20px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Column - Content */}
          <motion.div 
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-[#E8F4FC] text-[#0060b4] px-4 py-2 rounded-full w-fit transition-colors duration-200 hover:bg-[#D6E9F7]"
            >
              <Server className="w-4 h-4" />
              <span>Enterprise DNS Infrastructure</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl lg:text-6xl text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              DNSSync
            </motion.h1>
            
            <motion.p 
              className="text-2xl text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Enterprise-Grade DNS Orchestration & Redundancy
            </motion.p>
            
            <motion.p 
              className="text-xl text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Eliminate single points of failure with intelligent multi-provider DNS synchronization. 
              Unify DNS management across AWS Route53, Cloudflare, Google Cloud DNS, and Azure DNS 
              from a single control plane.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Badge variant="secondary" className="px-3 py-1 bg-[#E8F4FC] text-[#0060b4] border-[#0060b4]/20">
                <Cloud className="w-3 h-3 mr-1" />
                Multi-Provider Sync
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 bg-[#E8F4FC] text-[#0060b4] border-[#0060b4]/20">
                <Shield className="w-3 h-3 mr-1" />
                99.99% Uptime SLA
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 bg-[#E8F4FC] text-[#0060b4] border-[#0060b4]/20">
                <Zap className="w-3 h-3 mr-1" />
                Real-Time Monitoring
              </Badge>
            </motion.div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Button 
                size="lg" 
                className="bg-[#0060b4] hover:bg-[#004d94] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#0060b4] text-[#0060b4] hover:bg-[#E8F4FC] hover:text-[#004a8f] transition-all duration-200"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Book Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <ProductDeckAccess 
                pdfUrl="https://efrehhkjmormfhcbbozn.supabase.co/storage/v1/object/public/doc/NetGains_DNSSync_V1.0.pdf"
              />
            </motion.div>
          </motion.div>
          
          {/* Right Column - Interactive Topology */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative bg-white rounded-2xl p-8 shadow-2xl border-2 border-[#0060b4]/20">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl text-[#0060b4] mb-2">DNS Redundancy Architecture</h3>
                  <p className="text-sm text-gray-600">Live synchronization across providers</p>
                </div>
                
                {/* Central Management Node - Flat Design */}
                <div className="flex justify-center mb-6">
                  <div className="relative bg-[#0060b4] rounded-2xl p-6 shadow-lg">
                    <Server className="w-12 h-12 text-white mx-auto mb-2" />
                    <p className="text-white text-sm text-center">DNSSync</p>
                    <p className="text-[#E8F4FC] text-xs text-center">Control Plane</p>
                  </div>
                </div>
                
                {/* Connection Lines - Flat */}
                <div className="relative h-8">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#06b6d4]/40"></div>
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-8 bg-[#06b6d4]/40 -translate-x-1/2"></div>
                  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[#06b6d4] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                
                {/* DNS Providers Grid - Flat Design */}
                <div className="grid grid-cols-2 gap-4">
                  {providers.map((provider, index) => {
                    const isActive = activeProvider === index;
                    return (
                      <div
                        key={provider.name}
                        className={`rounded-xl p-4 border-2 text-center cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          isActive ? 'shadow-lg' : ''
                        }`}
                        style={{
                          backgroundColor: provider.bgColor,
                          borderColor: isActive ? provider.borderColor : '#E5E7EB'
                        }}
                        onClick={() => setActiveProvider(index)}
                      >
                        <Cloud className="w-8 h-8 mx-auto mb-2" style={{ color: provider.color }} />
                        <p className="text-sm text-gray-900">{provider.name}</p>
                        <div className="mt-2 flex items-center justify-center gap-1">
                          <div 
                            className="w-2 h-2 bg-[#089949] rounded-full"
                            style={{
                              animation: isActive ? 'pulse 1s infinite' : 'none'
                            }}
                          />
                          <span className="text-xs text-[#089949]">
                            {isActive ? 'Syncing...' : 'Ready'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Stats - Flat Design */}
                <div className="grid grid-cols-3 gap-4 pt-4 mt-4 border-t-2 border-[#E5E7EB]">
                  <div className="text-center">
                    <div className="text-2xl text-[#0060b4] mb-1">{'<100ms'}</div>
                    <div className="text-xs text-gray-600">Sync Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-[#0060b4] mb-1">99.99%</div>
                    <div className="text-xs text-gray-600">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-[#0060b4] mb-1">4+</div>
                    <div className="text-xs text-gray-600">Providers</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}