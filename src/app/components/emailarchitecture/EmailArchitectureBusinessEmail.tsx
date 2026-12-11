import { Server, Mail, Smartphone, Globe, CheckCircle2 } from "lucide-react";

export function EmailArchitectureBusinessEmail() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
                <Server className="w-5 h-5" />
                <span>Category A: Business Email</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Business Email
                <span className="block text-[#0060b4]">(OfficeConnect)</span>
              </h2>
              
              <div className="flex gap-3 mb-8">
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">Protocol-heavy</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">Real-time</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">Inbox-sensitive</span>
              </div>

              <p className="text-lg text-gray-600 mb-8">
                Business Email is fundamentally different from promotional or transactional sending. 
                It uses multiple interaction protocols that create continuous session-based loads.
              </p>

              <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20 mb-8">
                <h3 className="text-xl mb-6">Multiple Interaction Protocols:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "WebMail UI", icon: Globe },
                    { name: "IMAP", icon: Mail },
                    { name: "POP3", icon: Mail },
                    { name: "SMTP", icon: Server },
                    { name: "MAPI", icon: Mail },
                    { name: "EWS", icon: Server },
                    { name: "ActiveSync", icon: Smartphone }
                  ].map((protocol, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white rounded-lg p-3">
                      <protocol.icon className="w-5 h-5 text-[#0060b4]" />
                      <span>{protocol.name}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  These create continuous session-based loads (folder sync, message polling, device sync).
                </p>
              </div>
            </div>

            <div className="lg:sticky lg:top-8">
              <div className="bg-[#E6F2FF] rounded-3xl p-8 shadow-lg border border-[#0060b4]/20">
                <h3 className="text-2xl mb-6 text-[#0060b4]">Infrastructure Requirements</h3>
                <div className="space-y-4">
                  {[
                    "High IOPS mailbox storage",
                    "Low latency for folder/message access",
                    "Optimized MAPI/EWS/IMAP performance",
                    "High concurrency handling",
                    "Fast WebMail UI response",
                    "Clean IP reputation for inbox delivery"
                  ].map((req, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-[#0060b4]" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#0060b4]/20">
                <h3 className="text-xl mb-4 text-[#0060b4]">Why Business Email Must Be Isolated</h3>
                <p className="text-gray-700 mb-4">
                  If business email shares infrastructure with promotional or bulk traffic:
                </p>
                <div className="space-y-3">
                  {[
                    "Protocol latency increases",
                    "WebMail becomes slow",
                    "IMAP/MAPI syncing breaks",
                    "Business mails get pushed to Spam due to bad promotional IP reputation"
                  ].map((problem, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{problem}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[#0060b4]">
                  <strong>Business email must ALWAYS stay clean, fast, and stable.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}