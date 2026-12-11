import { motion } from "motion/react";
import { Sparkles, MessageCircle, Brain, Zap, Search, BarChart3 } from "lucide-react";

export function AIIntelligenceSection() {
  return (
    <section className="section-spacing-lg bg-[#F5F5F5]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white text-[#8B5CF6] px-4 py-2 rounded-full text-sm mb-6 border-2 border-[#8B5CF6] shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold">FlexCloud.AI Engine</span>
          </div>
          <h2 className="text-4xl mb-4 text-[#000000]">AI Intelligence Deep-Dive</h2>
          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Transform email archives from passive storage into intelligent, searchable knowledge bases
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Conversational Search UI */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border-2 border-[#8B5CF6] shadow-2xl overflow-hidden"
          >
            <div className="bg-[#8B5CF6] text-white p-4 flex items-center gap-3">
              <MessageCircle className="w-5 h-5" />
              <div className="font-semibold">Conversational Search</div>
            </div>

            <div className="p-6 space-y-4">
              {/* User Query */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#0060b4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">You</span>
                </div>
                <div className="bg-[#F0F7FB] border border-[#0060b4] rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%]">
                  <p className="text-sm text-[#000000]">
                    "Show me all emails from Q4 2024 where we discussed pricing negotiations with Enterprise clients above $100K"
                  </p>
                </div>
              </div>

              {/* AI Response */}
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-8 h-8 bg-[#8B5CF6] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-[#F5F0FF] border-2 border-[#8B5CF6] rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%]">
                  <p className="text-sm text-[#000000] mb-3">
                    Found <span className="font-bold text-[#8B5CF6]">47 relevant email threads</span>. Here's what I discovered:
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 bg-white rounded-lg p-2">
                      <div className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full"></div>
                      <span className="text-[#000000] opacity-80">12 emails mention "pricing flexibility" for TechCorp (Deal: $240K)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white rounded-lg p-2">
                      <div className="w-1.5 h-1.5 bg-[#0060b4] rounded-full"></div>
                      <span className="text-[#000000] opacity-80">8 threads discuss discount structures with FinanceHub ($180K)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white rounded-lg p-2">
                      <div className="w-1.5 h-1.5 bg-[#059669] rounded-full"></div>
                      <span className="text-[#000000] opacity-80">5 negotiations involving multi-year contracts (avg. $150K/year)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Follow-up */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#0060b4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">You</span>
                </div>
                <div className="bg-[#F0F7FB] border border-[#0060b4] rounded-2xl rounded-tl-none px-4 py-3 max-w-[70%]">
                  <p className="text-sm text-[#000000]">
                    "Summarize the TechCorp negotiation"
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-8 h-8 bg-[#8B5CF6] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-[#F5F0FF] border-2 border-[#8B5CF6] rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%]">
                  <p className="text-xs text-[#000000] leading-relaxed">
                    <span className="font-semibold text-[#8B5CF6]">Executive Summary:</span> TechCorp initially requested 25% discount. After 6-week negotiation (Oct-Nov 2024), settled at 18% for 3-year commitment. Key decision-maker: Sarah Chen (CTO). Main concern: integration complexity. Deal closed Nov 28, 2024.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sentiment Analysis Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border-2 border-[#0060b4] shadow-2xl overflow-hidden"
          >
            <div className="bg-[#0060b4] text-white p-4 flex items-center gap-3">
              <Brain className="w-5 h-5" />
              <div className="font-semibold">Sentiment Analysis & Insights</div>
            </div>

            <div className="p-6">
              {/* Code-style interface */}
              <div className="bg-[#1E1E1E] rounded-xl p-4 text-xs font-mono mb-6">
                <div className="text-[#4EC9B0] mb-2">{'{'}</div>
                <div className="pl-4 space-y-1">
                  <div>
                    <span className="text-[#9CDCFE]">"conversation_id"</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#CE9178]">"RE: Q4 Budget Review"</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div>
                    <span className="text-[#9CDCFE]">"participants"</span>
                    <span className="text-gray-400">: [</span>
                    <span className="text-[#CE9178]">"CFO", "VP Sales", "Finance Team"</span>
                    <span className="text-gray-400">],</span>
                  </div>
                  <div>
                    <span className="text-[#9CDCFE]">"overall_sentiment"</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#CE9178]">"positive"</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div>
                    <span className="text-[#9CDCFE]">"confidence_score"</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#B5CEA8]">0.87</span>
                    <span className="text-gray-400">,</span>
                  </div>
                  <div>
                    <span className="text-[#9CDCFE]">"detected_entities"</span>
                    <span className="text-gray-400">: {'{'}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-[#9CDCFE]">"financial_terms"</span>
                    <span className="text-gray-400">: [</span>
                    <span className="text-[#CE9178]">"$2.4M", "ROI", "budget"</span>
                    <span className="text-gray-400">],</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-[#9CDCFE]">"action_items"</span>
                    <span className="text-gray-400">: [</span>
                    <span className="text-[#CE9178]">"Approve", "Review"</span>
                    <span className="text-gray-400">],</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-[#9CDCFE]">"pii_detected"</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#B5CEA8]">true</span>
                  </div>
                  <div>
                    <span className="text-gray-400">{'}'}</span>
                  </div>
                </div>
                <div className="text-[#4EC9B0]">{'}'}</div>
              </div>

              {/* AI Capabilities */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-[#F5F0FF] border border-[#8B5CF6]/30 rounded-lg">
                  <Sparkles className="w-5 h-5 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#000000] mb-1">PII Detection</div>
                    <p className="text-xs text-[#000000] opacity-70">Automatically identifies SSNs, credit cards, medical records, and 40+ PII types across all archived content</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#F0F7FB] border border-[#0060b4]/30 rounded-lg">
                  <Search className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#000000] mb-1">Semantic Search</div>
                    <p className="text-xs text-[#000000] opacity-70">Understands context and intent, not just keywords. Finds "pricing discussions" even without the word "price"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#ECFDF5] border border-[#059669]/30 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#000000] mb-1">Sentiment Tracking</div>
                    <p className="text-xs text-[#000000] opacity-70">Analyzes emotional tone across email threads to identify escalations, satisfaction, or urgency patterns</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border-2 border-[#CCCCCC] rounded-2xl p-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-[#8B5CF6]" />
            <h3 className="text-xl font-semibold text-[#000000]">Powered by Modern AI Stack</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#000000] opacity-70">
            <div className="px-4 py-2 bg-[#F5F0FF] rounded-lg border border-[#8B5CF6]/20">
              <span className="font-semibold text-[#8B5CF6]">Vercel AI SDK 6.0</span>
            </div>
            <div className="px-4 py-2 bg-[#F0F7FB] rounded-lg border border-[#0060b4]/20">
              <span className="font-semibold text-[#0060b4]">Vector Embeddings</span>
            </div>
            <div className="px-4 py-2 bg-[#ECFDF5] rounded-lg border border-[#059669]/20">
              <span className="font-semibold text-[#059669]">GPT-4 Integration</span>
            </div>
            <div className="px-4 py-2 bg-[#FEF2F2] rounded-lg border border-[#DC2626]/20">
              <span className="font-semibold text-[#DC2626]">Real-Time Processing</span>
            </div>
          </div>
          <p className="text-xs text-[#000000] opacity-60 mt-4">
            All AI processing happens securely within your tenant • Zero external data sharing • Full GDPR/HIPAA compliance
          </p>
        </motion.div>
      </div>
    </section>
  );
}