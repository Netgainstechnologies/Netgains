import conversationalSearchImage from "@/assets/conversational_search_1.png";
import teamsAIInsightsImage from "@/assets/teams_AI_insights_1.png";
import { motion } from "motion/react";
import {
  Sparkles,
  MessageCircle,
  Brain,
  Search,
  ShieldCheck,
  FileSearch,
  Scale,
  BarChart3,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";
import { useState } from "react";

export function AIIntelligenceSection() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  const openLightbox = (image: string, alt: string) => {
    setLightboxImage(image);
    setLightboxAlt(alt);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setLightboxAlt("");
  };

  const aiCapabilities = [
    {
      icon: Search,
      title: "Semantic Search",
      description:
        "Search archived communications by meaning and context, rather than relying only on exact keywords.",
    },
    {
      icon: MessageCircle,
      title: "Conversational Search",
      description:
        "Ask natural-language questions across archived Email, Teams Chat and OneDrive content.",
    },
    {
      icon: Brain,
      title: "AI-Powered Summarization",
      description:
        "Turn lengthy conversations and historical communication into concise, useful summaries.",
    },
    {
      icon: BarChart3,
      title: "Sentiment Analysis",
      description:
        "Analyze emotional tone across conversations to identify patterns such as urgency, satisfaction and escalation.",
    },
    {
      icon: ShieldCheck,
      title: "PII & PHI Detection",
      description:
        "Identify sensitive personal and health-related information within archived content for governance and compliance.",
    },
    {
      icon: FileSearch,
      title: "AI-Powered eDiscovery",
      description:
        "Use contextual intelligence to discover relevant historical communications during investigations and compliance workflows.",
    },
    {
      icon: Scale,
      title: "AI-Driven Legal Hold",
      description:
        "Use natural-language and context-aware discovery to identify communications relevant to legal hold requirements.",
    },
  ];

  return (
    <>
      <section className="section-spacing-lg bg-[#F5F5F5]">
        <div className="container-standard">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-4 py-2 rounded-full text-sm mb-6 border-2 border-[#0061bb] shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold">
                AI-Native Intelligence
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl mb-4 text-[#000000]">
              AI Intelligence Deep-Dive
            </h2>

            <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              Go beyond storing historical communication. Trove.M365 uses AI
              to make archived Email, Teams and OneDrive data searchable,
              understandable and actionable.
            </p>
          </motion.div>

          {/* Conversational Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border-2 border-[#0061bb]/20 shadow-xl overflow-hidden mb-10"
          >
            {/* Feature Header */}
            <div className="p-6 sm:p-8 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-14 h-14 bg-[#0061bb] rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#000000] mb-1">
                  Conversational Search
                </h3>

                <p className="text-base sm:text-lg text-gray-600">
                  Ask questions across your archived Email, Teams Chat and
                  OneDrive data using natural language.
                </p>
              </div>
            </div>

            {/* Screenshot */}
            <div className="p-4 sm:p-6 lg:p-8 bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() =>
                  openLightbox(
                    conversationalSearchImage,
                    "Trove.M365 Conversational Search interface showing AI-powered natural-language search across Email, Teams Chat and OneDrive archives."
                  )
                }
                className="group block w-full cursor-zoom-in"
                aria-label="Enlarge Conversational Search screenshot"
              >
                <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-md">
                  <img
                    src={conversationalSearchImage}
                    alt="Trove.M365 Conversational Search interface showing AI-powered natural-language search across Email, Teams Chat and OneDrive archives"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                  />

                  <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs sm:text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to enlarge
                  </div>
                </div>
              </button>
            </div>

            {/* Explanation */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#0061bb]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    Natural Language
                  </div>
                  <p className="text-sm text-gray-600">
                    Ask questions in the way you naturally communicate instead
                    of constructing complex search queries.
                  </p>
                </div>

                <div className="p-4 bg-[#F5F9FF] rounded-xl border border-[#0061bb]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    Cross-Source Search
                  </div>
                  <p className="text-sm text-gray-600">
                    Search across archived Email, Teams Chat and OneDrive
                    content from a unified intelligence layer.
                  </p>
                </div>

                <div className="p-4 bg-[#F8FBFF] rounded-xl border border-[#0061bb]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    Context-Aware Results
                  </div>
                  <p className="text-sm text-gray-600">
                    AI helps understand the meaning and context behind
                    historical communication.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sentiment / Teams AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border-2 border-[#4d90cf]/20 shadow-xl overflow-hidden mb-12"
          >
            {/* Feature Header */}
            <div className="p-6 sm:p-8 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-14 h-14 bg-[#4d90cf] rounded-xl flex items-center justify-center flex-shrink-0">
                <Brain className="w-7 h-7 text-white" />
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#000000] mb-1">
                  Sentiment Analysis & AI Insights
                </h3>

                <p className="text-base sm:text-lg text-gray-600">
                  Understand communication patterns and emotional signals
                  across archived conversations.
                </p>
              </div>
            </div>

            {/* Screenshot */}
            <div className="p-4 sm:p-6 lg:p-8 bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() =>
                  openLightbox(
                    teamsAIInsightsImage,
                    "Trove.M365 AI Insights interface showing communication volume by module and emotion breakdown across archived content."
                  )
                }
                className="group block w-full cursor-zoom-in"
                aria-label="Enlarge Sentiment Analysis and AI Insights screenshot"
              >
                <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-md">
                  <img
                    src={teamsAIInsightsImage}
                    alt="Trove.M365 AI Insights interface showing communication volume by module and emotion breakdown across archived content"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                  />

                  <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs sm:text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to enlarge
                  </div>
                </div>
              </button>
            </div>

            {/* Explanation */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#4d90cf]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    Communication Intelligence
                  </div>
                  <p className="text-sm text-gray-600">
                    Analyze historical communication to uncover meaningful
                    patterns across your archived data.
                  </p>
                </div>

                <div className="p-4 bg-[#F5F9FF] rounded-xl border border-[#4d90cf]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    Emotion & Sentiment
                  </div>
                  <p className="text-sm text-gray-600">
                    Identify emotional signals such as urgency, satisfaction
                    and negative or positive communication patterns.
                  </p>
                </div>

                <div className="p-4 bg-[#F8FBFF] rounded-xl border border-[#4d90cf]/10">
                  <div className="text-sm font-semibold text-[#0061bb] mb-1">
                    AI-Enriched Archives
                  </div>
                  <p className="text-sm text-gray-600">
                    Turn historical communication into a richer source of
                    organizational insight.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#000000] mb-3">
                More Than Search
              </h3>

              <p className="text-gray-600 max-w-2xl mx-auto">
                Trove.M365 combines AI-powered discovery, analysis, security
                and governance capabilities across your archived data.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {aiCapabilities.map((capability, index) => {
                const Icon = capability.icon;

                return (
                  <motion.div
                    key={capability.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#0061bb]/30 hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-[#EAF4FB] rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#0061bb]" />
                    </div>

                    <h4 className="text-lg font-semibold text-[#000000] mb-2">
                      {capability.title}
                    </h4>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {capability.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-[#0061bb] rounded-2xl p-8 sm:p-10 text-center text-white"
          >
            <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-90" />

            <h3 className="text-2xl sm:text-3xl font-semibold mb-3">
              From Archived Data to Communication Intelligence
            </h3>

            <p className="text-white/85 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
              Trove.M365 combines live secondary archiving with AI-powered
              search, summarization, sentiment analysis, security detection
              and compliance intelligence — helping organizations understand
              the communication they have already accumulated.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Lightbox */}
      {lightboxImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="image-lightbox fixed inset-0 flex items-center justify-center bg-black/90 p-4 sm:p-6"
            style={{ zIndex: 2147483647 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product screenshot"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close enlarged image"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={lightboxImage}
              alt={lightboxAlt}
              className="max-w-full max-h-[92vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </>
  );
}
// import { motion } from "motion/react";
// import { Sparkles, MessageCircle, Brain, Zap, Search, BarChart3 } from "lucide-react";

// export function AIIntelligenceSection() {
//   return (
//     <section className="section-spacing-lg bg-[#F5F5F5]">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-4 py-2 rounded-full text-sm mb-6 border-2 border-[#0061bb] shadow-lg">
//             <Sparkles className="w-4 h-4" />
//             <span className="font-semibold">FlexCloud.AI Engine</span>
//           </div>
//           <h2 className="text-4xl mb-4 text-[#000000]">AI Intelligence Deep-Dive</h2>
//           <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
//             Transform email archives from passive storage into intelligent, searchable knowledge bases
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-8 mb-12">
//           {/* Conversational Search UI */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="bg-white rounded-2xl border-2 border-[#0061bb] shadow-2xl overflow-hidden"
//           >
//             <div className="bg-[#0061bb] text-white p-4 flex items-center gap-3">
//               <MessageCircle className="w-5 h-5" />
//               <div className="font-semibold">Conversational Search</div>
//             </div>

//             <div className="p-6 space-y-4">
//               {/* User Query */}
//               <div className="flex items-start gap-3">
//                 <div className="w-8 h-8 bg-[#4d90cf] rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-white text-xs font-bold">You</span>
//                 </div>
//                 <div className="bg-[#f0f7ff] border border-[#4d90cf] rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%]">
//                   <p className="text-sm text-[#000000]">
//                     "Show me all emails from Q4 2024 where we discussed pricing negotiations with Enterprise clients above $100K"
//                   </p>
//                 </div>
//               </div>

//               {/* AI Response */}
//               <div className="flex items-start gap-3 flex-row-reverse">
//                 <div className="w-8 h-8 bg-[#0061bb] rounded-full flex items-center justify-center flex-shrink-0">
//                   <Sparkles className="w-4 h-4 text-white" />
//                 </div>
//                 <div className="bg-[#e6f2ff] border-2 border-[#0061bb] rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%]">
//                   <p className="text-sm text-[#000000] mb-3">
//                     Found <span className="font-bold text-[#0061bb]">47 relevant email threads</span>. Here's what I discovered:
//                   </p>
//                   <div className="space-y-2 text-xs">
//                     <div className="flex items-center gap-2 bg-white rounded-lg p-2">
//                       <div className="w-1.5 h-1.5 bg-[#0061bb] rounded-full"></div>
//                       <span className="text-[#000000] opacity-80">12 emails mention "pricing flexibility" for TechCorp (Deal: $240K)</span>
//                     </div>
//                     <div className="flex items-center gap-2 bg-white rounded-lg p-2">
//                       <div className="w-1.5 h-1.5 bg-[#66a0d6] rounded-full"></div>
//                       <span className="text-[#000000] opacity-80">8 threads discuss discount structures with FinanceHub ($180K)</span>
//                     </div>
//                     <div className="flex items-center gap-2 bg-white rounded-lg p-2">
//                       <div className="w-1.5 h-1.5 bg-[#80b0dd] rounded-full"></div>
//                       <span className="text-[#000000] opacity-80">5 negotiations involving multi-year contracts (avg. $150K/year)</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Follow-up */}
//               <div className="flex items-start gap-3">
//                 <div className="w-8 h-8 bg-[#4d90cf] rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-white text-xs font-bold">You</span>
//                 </div>
//                 <div className="bg-[#f0f7ff] border border-[#4d90cf] rounded-2xl rounded-tl-none px-4 py-3 max-w-[70%]">
//                   <p className="text-sm text-[#000000]">
//                     "Summarize the TechCorp negotiation"
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3 flex-row-reverse">
//                 <div className="w-8 h-8 bg-[#0061bb] rounded-full flex items-center justify-center flex-shrink-0">
//                   <Sparkles className="w-4 h-4 text-white" />
//                 </div>
//                 <div className="bg-[#e6f2ff] border-2 border-[#0061bb] rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%]">
//                   <p className="text-xs text-[#000000] leading-relaxed">
//                     <span className="font-semibold text-[#0061bb]">Executive Summary:</span> TechCorp initially requested 25% discount. After 6-week negotiation (Oct-Nov 2024), settled at 18% for 3-year commitment. Key decision-maker: Sarah Chen (CTO). Main concern: integration complexity. Deal closed Nov 28, 2024.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Sentiment Analysis Panel */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="bg-white rounded-2xl border-2 border-[#4d90cf] shadow-2xl overflow-hidden"
//           >
//             <div className="bg-[#4d90cf] text-white p-4 flex items-center gap-3">
//               <Brain className="w-5 h-5" />
//               <div className="font-semibold">Sentiment Analysis & Insights</div>
//             </div>

//             <div className="p-6">
//               {/* Code-style interface */}
//               <div className="bg-[#1E1E1E] rounded-xl p-4 text-xs font-mono mb-6">
//                 <div className="text-[#4EC9B0] mb-2">{'{'}</div>
//                 <div className="pl-4 space-y-1">
//                   <div>
//                     <span className="text-[#9CDCFE]">"conversation_id"</span>
//                     <span className="text-gray-400">: </span>
//                     <span className="text-[#CE9178]">"RE: Q4 Budget Review"</span>
//                     <span className="text-gray-400">,</span>
//                   </div>
//                   <div>
//                     <span className="text-[#9CDCFE]">"participants"</span>
//                     <span className="text-gray-400">: [</span>
//                     <span className="text-[#CE9178]">"CFO", "VP Sales", "Finance Team"</span>
//                     <span className="text-gray-400">],</span>
//                   </div>
//                   <div>
//                     <span className="text-[#9CDCFE]">"overall_sentiment"</span>
//                     <span className="text-gray-400">: </span>
//                     <span className="text-[#CE9178]">"positive"</span>
//                     <span className="text-gray-400">,</span>
//                   </div>
//                   <div>
//                     <span className="text-[#9CDCFE]">"confidence_score"</span>
//                     <span className="text-gray-400">: </span>
//                     <span className="text-[#B5CEA8]">0.87</span>
//                     <span className="text-gray-400">,</span>
//                   </div>
//                   <div>
//                     <span className="text-[#9CDCFE]">"detected_entities"</span>
//                     <span className="text-gray-400">: {'{'}</span>
//                   </div>
//                   <div className="pl-4">
//                     <span className="text-[#9CDCFE]">"financial_terms"</span>
//                     <span className="text-gray-400">: [</span>
//                     <span className="text-[#CE9178]">"$2.4M", "ROI", "budget"</span>
//                     <span className="text-gray-400">],</span>
//                   </div>
//                   <div className="pl-4">
//                     <span className="text-[#9CDCFE]">"action_items"</span>
//                     <span className="text-gray-400">: [</span>
//                     <span className="text-[#CE9178]">"Approve", "Review"</span>
//                     <span className="text-gray-400">],</span>
//                   </div>
//                   <div className="pl-4">
//                     <span className="text-[#9CDCFE]">"pii_detected"</span>
//                     <span className="text-gray-400">: </span>
//                     <span className="text-[#B5CEA8]">true</span>
//                   </div>
//                   <div>
//                     <span className="text-gray-400">{'}'}</span>
//                   </div>
//                 </div>
//                 <div className="text-[#4EC9B0]">{'}'}</div>
//               </div>

//               {/* AI Capabilities */}
//               <div className="space-y-4">
//                 <div className="flex items-start gap-3 p-3 bg-[#e6f2ff] border border-[#0061bb]/30 rounded-lg">
//                   <Sparkles className="w-5 h-5 text-[#0061bb] flex-shrink-0 mt-0.5" />
//                   <div>
//                     <div className="text-sm font-semibold text-[#000000] mb-1">PII Detection</div>
//                     <p className="text-xs text-[#000000] opacity-70">Automatically identifies SSNs, credit cards, medical records, and 40+ PII types across all archived content</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3 p-3 bg-[#f0f7ff] border border-[#66a0d6]/30 rounded-lg">
//                   <Search className="w-5 h-5 text-[#66a0d6] flex-shrink-0 mt-0.5" />
//                   <div>
//                     <div className="text-sm font-semibold text-[#000000] mb-1">Semantic Search</div>
//                     <p className="text-xs text-[#000000] opacity-70">Understands context and intent, not just keywords. Finds "pricing discussions" even without the word "price"</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3 p-3 bg-[#f5fbff] border border-[#80b0dd]/30 rounded-lg">
//                   <BarChart3 className="w-5 h-5 text-[#80b0dd] flex-shrink-0 mt-0.5" />
//                   <div>
//                     <div className="text-sm font-semibold text-[#000000] mb-1">Sentiment Tracking</div>
//                     <p className="text-xs text-[#000000] opacity-70">Analyzes emotional tone across email threads to identify escalations, satisfaction, or urgency patterns</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom Tech Stack */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="bg-white border-2 border-[#CCCCCC] rounded-2xl p-8 text-center"
//         >
//           <div className="flex items-center justify-center gap-2 mb-4">
//             <Zap className="w-5 h-5 text-[#0061bb]" />
//             <h3 className="text-xl font-semibold text-[#000000]">Powered by Modern AI Stack</h3>
//           </div>
//           <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#000000] opacity-70">
//             <div className="px-4 py-2 bg-[#e6f2ff] rounded-lg border border-[#0061bb]/20">
//               <span className="font-semibold text-[#0061bb]">Vercel AI SDK 6.0</span>
//             </div>
//             <div className="px-4 py-2 bg-[#f0f7ff] rounded-lg border border-[#0061bb]/20">
//               <span className="font-semibold text-[#0061bb]">Vector Embeddings</span>
//             </div>
//             <div className="px-4 py-2 bg-[#f5fbff] rounded-lg border border-[#0061bb]/20">
//               <span className="font-semibold text-[#0061bb]">GPT-4 Integration</span>
//             </div>
//             <div className="px-4 py-2 bg-[#fef8f3] rounded-lg border border-[#0061bb]/20">
//               <span className="font-semibold text-[#0061bb]">Real-Time Processing</span>
//             </div>
//           </div>
//           <p className="text-xs text-[#000000] opacity-60 mt-4">
//             All AI processing happens securely within your tenant • Zero external data sharing • Full GDPR/HIPAA compliance
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }