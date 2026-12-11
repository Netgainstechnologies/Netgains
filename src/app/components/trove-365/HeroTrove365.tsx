import { motion } from "motion/react";
import { ArrowRight, Play, CheckCircle, Rocket, Sparkles } from "lucide-react";
import { useState } from "react";
import { ServiceSelectorPopup, Service } from "../landing/ServiceSelectorPopup";

interface HeroTrove365Props {
  onNavigate?: (page: string) => void;
  showServiceSelector?: boolean; // For multi-service contexts like homepage
}

export function HeroTrove365({
  onNavigate,
  showServiceSelector = false,
}: HeroTrove365Props) {
  const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);

  // Services to show in popup (Data Management services)
  const dataManagementServices: Service[] = [
    {
      id: 1,
      name: "Trove",
      description: "Email archiving and eDiscovery platform for compliance",
      icon: "Database",
      accentColor: "#226DB4",
      route: "trove",
    },
    {
      id: 2,
      name: "Trove.M365",
      description:
        "AI-powered secondary archive for Microsoft 365 with live access and intelligent governance",
      icon: "Database",
      accentColor: "#8B5CF6",
      route: "trovem365",
    },
  ];

  const handleGetStarted = () => {
    if (showServiceSelector) {
      // Show service selector popup for multi-service contexts
      setIsServicePopupOpen(true);
    } else {
      // Navigate directly to contact for dedicated service page
      onNavigate?.("contact?service=trovem365");
    }
  };

  return (
    <section className="relative bg-white section-spacing-lg pt-24 md:pt-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0"></div>
      </div>

      <div className="container-standard relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#e6f2ff] text-[#0061bb] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 sm:mb-6 border border-[#66a0d6]">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>AI-Powered Secondary Archive for Microsoft 365</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6 text-[#000000]">
              Trove.M<span className="text-[#0061bb]">365</span>
            </h1>

            <p className="text-xl sm:text-2xl text-[#000000] opacity-90 mb-3 sm:mb-4">
              Live. Intelligent. Cost-Controlled.
            </p>

            <p className="text-lg sm:text-xl text-[#000000] opacity-70 mb-6 sm:mb-8">
              Intelligent secondary archiving for Microsoft 365 that keeps
              historical data accessible while helping control storage growth
              and strengthen governance.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <motion.button
                onClick={handleGetStarted}
                className="bg-[#0061bb] hover:bg-[#004d99] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Rocket className="w-5 h-5" />
                Get Started
              </motion.button>

              <motion.button
                onClick={() => onNavigate?.("contact?service=trovem365")}
                className="bg-white hover:bg-[#e6f2ff] text-[#0061bb] border-2 border-[#4d90cf] px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all hover:shadow-md"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                Schedule a Demo
              </motion.button>
            </div>

            {/* Product Highlights */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div>
                <div className="text-2xl sm:text-3xl text-[#0061bb] mb-1 font-bold">
                  Live
                </div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">
                  Secondary Archive
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl text-[#0061bb] mb-1 font-bold flex items-center gap-1">
                  <Sparkles className="w-5 h-5" />
                  AI
                </div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">
                  Native Intelligence
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl text-[#0061bb] mb-1 font-bold">
                  M365
                </div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">
                  Email, Teams & OneDrive
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual - Trove.M365 Intelligent Archive */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-[#80b0dd]">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#0061bb] rounded-lg flex items-center justify-center shadow-md">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>

                  <div>
                    <div className="text-sm text-[#4d90cf] font-medium">
                      Trove.M365
                    </div>
                    <div className="text-lg text-[#000000] font-semibold">
                      Intelligent Archive
                    </div>
                  </div>
                </div>

                <div className="px-3 py-1 bg-[#EAF7F0] text-[#219E4A] rounded-full text-xs font-semibold">
                  Live Access
                </div>
              </div>

              {/* Core Architecture */}
              <div className="bg-[#e6f2ff] border border-[#80b0dd] rounded-lg p-4 mb-5">
                <div className="text-sm text-[#0061bb] font-semibold mb-3">
                  Secondary Archive for Microsoft 365
                </div>

                <div className="flex items-center gap-2 text-sm text-[#000000]">
                  <div className="flex-1 bg-white border border-[#99c0e4] rounded-lg px-3 py-3 text-center">
                    <div className="font-semibold">Microsoft 365</div>
                    <div className="text-xs opacity-60 mt-1">
                      In-Place Archive
                    </div>
                  </div>

                  <ArrowRight className="w-5 h-5 text-[#0061bb] flex-shrink-0" />

                  <div className="flex-1 bg-white border border-[#99c0e4] rounded-lg px-3 py-3 text-center">
                    <div className="font-semibold text-[#0061bb]">
                      Trove.M365
                    </div>
                    <div className="text-xs opacity-60 mt-1">
                      Trove Archive
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Capabilities */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-[#f0f7ff] border border-[#99c0e4] rounded-lg">
                  <div className="w-8 h-8 rounded-md bg-[#e6f2ff] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-[#0061bb]" />
                  </div>

                  <div>
                    <div className="text-sm text-[#000000] font-semibold">
                      Automated Storage Release
                    </div>
                    <div className="text-xs text-[#000000] opacity-60">
                      Offload aged data without manual intervention
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#f8f5ff] border border-[#c8b8f0] rounded-lg">
                  <div className="w-8 h-8 rounded-md bg-[#eee9ff] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-[#7c3aed]" />
                  </div>

                  <div>
                    <div className="text-sm text-[#000000] font-semibold">
                      AI-Native Intelligence
                    </div>
                    <div className="text-xs text-[#000000] opacity-60">
                      Semantic and conversational search
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#fef8f3] border border-[#cf8c4d] rounded-lg">
                  <div className="w-8 h-8 rounded-md bg-[#fff0e3] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-[#cf8c4d]" />
                  </div>

                  <div>
                    <div className="text-sm text-[#000000] font-semibold">
                      Folder Structure Retained
                    </div>
                    <div className="text-xs text-[#000000] opacity-60">
                      Familiar navigation with live historical access
                    </div>
                  </div>
                </div>
              </div>

              {/* Microsoft 365 Coverage */}
              <div className="bg-[#0061bb] text-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4" />
                  <div className="text-sm opacity-90">
                    Complete M365 Coverage
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white/10 rounded-md px-2 py-2 text-center">
                    <div className="text-sm font-semibold">Exchange</div>
                    <div className="text-[10px] opacity-75">
                      Online
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-md px-2 py-2 text-center">
                    <div className="text-sm font-semibold">Teams</div>
                    <div className="text-[10px] opacity-75">
                      Chats & Channels
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-md px-2 py-2 text-center">
                    <div className="text-sm font-semibold">OneDrive</div>
                    <div className="text-[10px] opacity-75">
                      File Sync
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Service Selector Popup */}
      <ServiceSelectorPopup
        isOpen={isServicePopupOpen}
        onClose={() => setIsServicePopupOpen(false)}
        onNavigate={onNavigate}
        services={dataManagementServices}
        title="Choose Your Data Management Solution"
        subtitle="Select the archiving solution that best fits your needs"
      />
    </section>
  );
}
// import { motion } from "motion/react";
// import { ArrowRight, Play, CheckCircle, Rocket, Sparkles } from "lucide-react";
// import { useState } from "react";
// import { ServiceSelectorPopup, Service } from "../landing/ServiceSelectorPopup";

// interface HeroTrove365Props {
//   onNavigate?: (page: string) => void;
//   showServiceSelector?: boolean; // For multi-service contexts like homepage
// }

// export function HeroTrove365({ onNavigate, showServiceSelector = false }: HeroTrove365Props) {
//   const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);

//   // Services to show in popup (Data Management services)
//   const dataManagementServices: Service[] = [
//     {
//       id: 1,
//       name: "Trove",
//       description: "Email archiving and eDiscovery platform for compliance",
//       icon: "Database",
//       accentColor: "#226DB4",
//       route: "trove"
//     },
//     {
//       id: 2,
//       name: "Trove.M365",
//       description: "Microsoft 365 email archiving solution with AI intelligence",
//       icon: "Database",
//       accentColor: "#8B5CF6",
//       route: "trovem365"
//     }
//   ];

//   const handleGetStarted = () => {
//     if (showServiceSelector) {
//       // Show service selector popup for multi-service contexts
//       setIsServicePopupOpen(true);
//     } else {
//       // Navigate directly to contact for dedicated service page
//       onNavigate?.('contact?service=trovem365');
//     }
//   };

//   return (
//     <section className="relative bg-white section-spacing-lg pt-24 md:pt-32 overflow-hidden">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute inset-0"></div>
//       </div>

//       <div className="container-standard relative z-10">
//         <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <div className="inline-flex items-center gap-2 bg-[#e6f2ff] text-[#0061bb] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 sm:mb-6 border border-[#66a0d6]">
//               <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
//               <span>AI-Powered Enterprise Archiving Platform</span>
//             </div>

//             <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6 text-[#000000]">
//               Trove.M<span className="text-[#0061bb]">365</span>
//             </h1>

//             <p className="text-xl sm:text-2xl text-[#000000] opacity-90 mb-3 sm:mb-4">
//               Enterprise-grade Microsoft 365 archiving platform with AI intelligence and compliance automation
//             </p>

//             <p className="text-lg sm:text-xl text-[#000000] opacity-70 mb-6 sm:mb-8">
//               Intelligent archiving meets AI-powered search, compliance automation, and Teams collaboration insights
//             </p>

//             <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
//               <motion.button
//                 onClick={handleGetStarted}
//                 className="bg-[#0061bb] hover:bg-[#004d99] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all shadow-lg hover:shadow-xl"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <Rocket className="w-5 h-5" />
//                 Get Started
//               </motion.button>

//               <motion.button
//                 onClick={() => onNavigate?.('contact?service=trovem365')}
//                 className="bg-white hover:bg-[#e6f2ff] text-[#0061bb] border-2 border-[#4d90cf] px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all hover:shadow-md"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <Play className="w-4 h-4 sm:w-5 sm:h-5" />
//                 Schedule a Demo
//               </motion.button>
//             </div>

//             {/* Quick Stats */}
//             <div className="grid grid-cols-3 gap-3 sm:gap-6">
//               <div>
//                 <div className="text-2xl sm:text-3xl text-[#0061bb] mb-1 font-bold">93+</div>
//                 <div className="text-xs sm:text-sm text-[#000000] opacity-70">Enterprise Features</div>
//               </div>
//               <div>
//                 <div className="text-2xl sm:text-3xl text-[#4d90cf] mb-1 font-bold flex items-center gap-1">
//                   <Sparkles className="w-5 h-5" />
//                   AI
//                 </div>
//                 <div className="text-xs sm:text-sm text-[#000000] opacity-70">Semantic Search</div>
//               </div>
//               <div>
//                 <div className="text-2xl sm:text-3xl text-[#66a0d6] mb-1 font-bold">Auto</div>
//                 <div className="text-xs sm:text-sm text-[#000000] opacity-70">Compliance Health</div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Visual - AI Compliance Score Dashboard */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="relative mt-8 lg:mt-0"
//           >
//             <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-[#80b0dd]">
//               <div className="flex items-center justify-between mb-6">
//                 <div className="flex items-center gap-3">
//                   <div className="w-12 h-12 bg-[#0061bb] rounded-lg flex items-center justify-center shadow-md">
//                     <Sparkles className="w-7 h-7 text-white" />
//                   </div>
//                   <div>
//                     <div className="text-sm text-[#4d90cf] font-medium">AI Compliance Dashboard</div>
//                     <div className="text-lg text-[#000000] font-semibold">Organization Health</div>
//                   </div>
//                 </div>
//                 <div className="px-3 py-1 bg-[#EAF7F0] text-[#219E4A] rounded-full text-xs font-semibold">
//                   ✓ Healthy
//                 </div>
//               </div>

//               {/* Compliance Score Circle */}
//               <div className="flex items-center justify-center mb-6">
//                 <div className="relative w-36 h-36">
//                   <svg className="w-36 h-36 transform -rotate-90">
//                     <circle
//                       cx="72"
//                       cy="72"
//                       r="60"
//                       stroke="#e6f2ff"
//                       strokeWidth="12"
//                       fill="none"
//                     />
//                     <motion.circle
//                       cx="72"
//                       cy="72"
//                       r="60"
//                       stroke="#0061bb"
//                       strokeWidth="12"
//                       fill="none"
//                       strokeDasharray={377}
//                       strokeDashoffset={377 * (1 - 0.94)}
//                       strokeLinecap="round"
//                       initial={{ strokeDashoffset: 377 }}
//                       animate={{ strokeDashoffset: 377 * (1 - 0.94) }}
//                       transition={{ duration: 2, ease: "easeOut" }}
//                     />
//                   </svg>
//                   <div className="absolute inset-0 flex flex-col items-center justify-center">
//                     <div className="text-3xl font-bold text-[#0061bb]">94%</div>
//                     <div className="text-xs text-[#4d90cf] font-medium">Compliance</div>
//                   </div>
//                 </div>
//               </div>

//               {/* AI-Powered Insights */}
//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center justify-between p-3 bg-[#e6f2ff] border border-[#80b0dd] rounded-lg">
//                   <div className="flex items-center gap-2">
//                     <Sparkles className="w-4 h-4 text-[#0061bb]" />
//                     <span className="text-sm text-[#000000] opacity-80">AI PII Detection</span>
//                   </div>
//                   <span className="text-sm text-[#0061bb] font-semibold">2,847 flagged</span>
//                 </div>
//                 <div className="flex items-center justify-between p-3 bg-[#f0f7ff] border border-[#99c0e4] rounded-lg">
//                   <span className="text-sm text-[#000000] opacity-80">GDPR Compliance</span>
//                   <span className="text-sm text-[#4d90cf] font-semibold">98% Ready</span>
//                 </div>
//                 <div className="flex items-center justify-between p-3 bg-[#fef8f3] border border-[#cf8c4d] rounded-lg">
//                   <span className="text-sm text-[#000000] opacity-80">Legal Hold Active</span>
//                   <span className="text-sm text-[#cf8c4d] font-semibold">12 Cases</span>
//                 </div>
//               </div>

//               <div className="bg-[#0061bb] text-white p-4 rounded-lg shadow-lg">
//                 <div className="flex items-center gap-2 mb-1">
//                   <Sparkles className="w-4 h-4" />
//                   <div className="text-sm opacity-90">AI-Powered Insights</div>
//                 </div>
//                 <div className="text-lg font-bold">47.2M Emails Analyzed</div>
//                 <div className="text-xs opacity-80">Semantic search ready · Teams threads indexed</div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Service Selector Popup */}
//       <ServiceSelectorPopup
//         isOpen={isServicePopupOpen}
//         onClose={() => setIsServicePopupOpen(false)}
//         onNavigate={onNavigate}
//         services={dataManagementServices}
//         title="Choose Your Data Management Solution"
//         subtitle="Select the archiving solution that best fits your needs"
//       />
//     </section>
//   );
// }