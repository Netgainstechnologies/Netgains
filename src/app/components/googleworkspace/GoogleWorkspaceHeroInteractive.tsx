import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Cloud, Shield, Zap, CheckCircle2, Mail, Video, FileText, HardDrive } from "lucide-react";
import { motion } from "motion/react";

interface GoogleWorkspaceHeroInteractiveProps {
  onNavigate?: (page: string) => void;
}

export function GoogleWorkspaceHeroInteractive({ onNavigate }: GoogleWorkspaceHeroInteractiveProps) {
  const [activeApp, setActiveApp] = useState(0);

  const handleViewPlansClick = () => {
    const plansSection = document.getElementById("gws-pricing");
    if (!plansSection) return;

    const headerOffset = 80; // fixed/sticky header height
    const elementPosition = plansSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  const googleApps = [
    { name: "Gmail", icon: Mail, color: "from-red-500 to-red-600", bgColor: "bg-red-50" },
    { name: "Meet", icon: Video, color: "from-green-500 to-green-600", bgColor: "bg-green-50" },
    { name: "Drive", icon: HardDrive, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50" },
    { name: "Docs", icon: FileText, color: "from-blue-400 to-blue-500", bgColor: "bg-blue-50" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveApp((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-8 pb-20 md:pb-32 overflow-visible md:overflow-hidden">
      {/* Animated Google Colors Background */}
      <motion.div 
        className="absolute left-0 w-1/4 h-full bg-gradient-to-r from-blue-500/10 to-transparent pointer-events-none hidden md:block"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
        aria-hidden="true"
      />
      <motion.div 
        className="absolute left-1/4 w-1/4 h-full bg-gradient-to-r from-red-500/10 to-transparent pointer-events-none hidden md:block"
        animate={{ opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        aria-hidden="true"
      />
      <motion.div 
        className="absolute left-2/4 w-1/4 h-full bg-gradient-to-r from-yellow-500/10 to-transparent pointer-events-none hidden md:block"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        aria-hidden="true"
      />
      <motion.div 
        className="absolute right-0 w-1/4 h-full bg-gradient-to-l from-green-500/10 to-transparent pointer-events-none hidden md:block"
        animate={{ opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        aria-hidden="true"
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100 w-fit">
                    <Cloud className="w-4 h-4 mr-2" aria-hidden="true" />
                    Google Cloud
                  </Badge>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100 w-fit">
                    <Zap className="w-4 h-4 mr-2" aria-hidden="true" />
                    AI-Powered
                  </Badge>
                </motion.div>
              </div>
              
              <motion.h1 
                className="text-5xl md:text-6xl mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-[#4285F4]">
                  Google Workspace
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-3xl md:text-4xl mb-6 text-gray-800"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Collaborate smarter with Google's productivity suite
              </motion.p>
              
              <motion.p 
                className="text-xl text-gray-600 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Get Gmail, Drive, Docs, Sheets, Meet, and more — all integrated seamlessly. 
                Managed by NetGains with dedicated Indian support and data residency options.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-shadow"
                    aria-label="Get started with Google Workspace"
                    onClick={() => onNavigate && onNavigate('contact?service=googleworkspace')}
                  >
                    Get Google Workspace
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-600"
                    aria-label="Compare Google Workspace plans and pricing"
                    onClick={handleViewPlansClick}
                  >
                    Compare Plans
                  </Button>
                </motion.div>
              </motion.div>
              
              <motion.p 
                className="text-sm text-gray-500 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Free migration from any email platform • 24×7 support • India data center
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <motion.div 
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                >
                  <Shield className="w-5 h-5 text-blue-600" aria-hidden="true" />
                  <span className="text-sm">Google Cloud Partner</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm"
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden="true" />
                  <span className="text-sm">24×7 Support</span>
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Right Column - Interactive Card */}
            <motion.div 
              className="relative lg:block hidden"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              aria-label="Google Workspace features preview"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-gray-200">
                <div className="space-y-6">
                  {/* Animated Header */}
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 bg-[#4285F4] rounded-lg flex items-center justify-center text-white"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      aria-hidden="true"
                    >
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-label="Google Workspace icon">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </motion.div>
                    <div>
                      <h2 className="text-gray-900">Google Workspace</h2>
                      <p className="text-sm text-gray-500">Complete collaboration suite</p>
                    </div>
                  </div>
                  
                  {/* Features List with Animations */}
                  <div className="space-y-3">
                    {[
                      "Custom domain Gmail with AI features",
                      "Google Meet video conferencing",
                      "30GB to unlimited Drive storage",
                      "Docs, Sheets, Slides collaboration",
                      "Advanced admin controls"
                    ].map((feature, idx) => (
                      <motion.div 
                        key={idx}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" aria-hidden="true" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated App Icons */}
                  <div className="pt-6 border-t-2 border-gray-100">
                    <p className="text-xs text-gray-500 mb-3">Included Applications:</p>
                    <div className="grid grid-cols-4 gap-3">
                      {googleApps.map((app, index) => {
                        const Icon = app.icon;
                        const isActive = activeApp === index;
                        return (
                          <motion.div
                            key={app.name}
                            className={`${app.bgColor} rounded-lg p-3 text-center cursor-pointer transition-all border-2`}
                            whileHover={{ scale: 1.1, y: -5 }}
                            animate={{
                              borderColor: isActive ? "rgb(59, 130, 246)" : "rgb(229, 231, 235)",
                              boxShadow: isActive 
                                ? "0 10px 15px -3px rgba(59, 130, 246, 0.3)"
                                : "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
                            }}
                            onClick={() => setActiveApp(index)}
                            role="button"
                            aria-label={`${app.name} application icon`}
                            tabIndex={0}
                          >
                            <motion.div
                              animate={{ 
                                rotate: isActive ? 360 : 0,
                                scale: isActive ? 1.2 : 1
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <Icon className={`w-6 h-6 mx-auto mb-1 bg-gradient-to-br ${app.color} bg-clip-text`} 
                                style={{ color: isActive ? undefined : 'currentColor' }}
                                aria-hidden="true" />
                            </motion.div>
                            <p className="text-xs text-gray-700">{app.name}</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated Indicator */}
                  <motion.div 
                    className="flex items-center justify-center gap-2 text-xs text-gray-500"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      aria-hidden="true"
                    />
                    <span>All apps synced in real-time</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}