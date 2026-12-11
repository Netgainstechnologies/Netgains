import { MessageSquare } from "lucide-react";

export function EmailArchitectureExplanation() {
  return (
    <section className="py-20 bg-[#E6F2FF]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <MessageSquare className="w-5 h-5" />
              <span>The Simple Explanation</span>
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-12 shadow-lg border border-[#0060b4]/10">
              <div className="bg-white rounded-2xl p-10 text-center">
                <p className="text-2xl md:text-3xl leading-relaxed mb-6 text-gray-800">
                  "We isolate Business, Promotional, and Transactional email on <strong className="text-[#0060b4]">completely different servers, IPs, and sending queues</strong> because each traffic type behaves differently."
                </p>
                <div className="border-t border-gray-200 pt-6 mt-6">
                  <p className="text-xl text-gray-600">
                    Separating them ensures <strong className="text-[#0060b4]">fast delivery</strong>, <strong className="text-[#0060b4]">high inboxing</strong>, <strong className="text-[#0060b4]">stable performance</strong>, 
                    and <strong className="text-[#0060b4]">strong reputation protection</strong> for ALL customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}