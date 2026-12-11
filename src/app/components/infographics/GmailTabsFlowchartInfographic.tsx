import { Mail, Calendar, Megaphone, BarChart, Target, HelpCircle, Lightbulb } from 'lucide-react';

export function GmailTabsFlowchartInfographic() {
  return (
    <div className="w-full flex justify-center my-8 bg-[#F9FAFB] py-12">
      <div className="w-[720px] bg-white border-2 border-black rounded-xl p-4 shadow-[0_10px_25px_rgba(0,0,0,0.1)]">
        
        {/* SECTION 1: TOP HEADER */}
        <div className="flex flex-col items-center mb-6">
          {/* Icon Container */}
          <div className="w-16 h-16 bg-[#FECDD3] border-2 border-black rounded-2xl flex items-center justify-center mb-3">
            <Mail className="w-8 h-8 text-black" strokeWidth={2} />
          </div>
          
          {/* Title Box */}
          <div className="bg-[#FEE2E2] border-2 border-black rounded-xl px-6 py-4 text-center">
            <h3 className="font-semibold text-lg text-[#111827] leading-[27px]">
              Gmail Tabs <span className="text-[#DB2777]">Introduced</span>
            </h3>
            <p className="text-sm text-[#374151] leading-[21px] mt-1">
              (Primary, Social, Promotions, Updates, Forums)
            </p>
          </div>
        </div>

        {/* CONNECTOR LINE 1 */}
        <div className="flex justify-center mb-4">
          <div className="w-0.5 h-8 bg-black"></div>
        </div>

        {/* SECTION 2: FOUR HORIZONTAL BLOCKS */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          
          {/* BLOCK 1: USER PERSPECTIVE */}
          <div className="bg-[#FEE2E2] border-2 border-black rounded-xl p-4 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#FECDD3] border-2 border-black rounded-full flex items-center justify-center mb-3">
              <Calendar className="w-6 h-6 text-black" strokeWidth={2} />
            </div>
            <h4 className="font-semibold text-sm text-[#111827] text-center mb-3 leading-[21px]">
              User Perspective
            </h4>
            <ul className="text-xs text-[#1F2937] space-y-2 leading-[18px] w-full">
              <li>• Better inbox organization</li>
              <li>• Segregates promotional mails</li>
              <li>• Reduces clutter</li>
            </ul>
          </div>

          {/* BLOCK 2: MARKETER PERSPECTIVE */}
          <div className="bg-[#F3E8FF] border-2 border-black rounded-xl p-4 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#E9D5FF] border-2 border-black rounded-full flex items-center justify-center mb-3">
              <Megaphone className="w-6 h-6 text-black" strokeWidth={2} />
            </div>
            <h4 className="font-semibold text-sm text-[#111827] text-center mb-3 leading-[21px]">
              Marketer Perspective
            </h4>
            <ul className="text-xs text-[#1F2937] space-y-2 leading-[18px] w-full">
              <li>• Concern over open rates drop</li>
              <li>• Fear of reduced visibility</li>
            </ul>
          </div>

          {/* BLOCK 3: RESEARCH & FINDINGS */}
          <div className="bg-[#CFFAFE] border-2 border-black rounded-xl p-4 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#A5F3FC] border-2 border-black rounded-full flex items-center justify-center mb-3">
              <BarChart className="w-6 h-6 text-black" strokeWidth={2} />
            </div>
            <h4 className="font-semibold text-sm text-[#111827] text-center mb-2 leading-[21px]">
              Research & Findings
            </h4>
            <div className="bg-[#A5F3FC] border border-black rounded-lg px-2 py-1 mb-2 w-full">
              <p className="text-xs font-semibold text-[#111827] text-center">
                NetGains Research Data
              </p>
            </div>
            <ul className="text-xs text-[#1F2937] space-y-1.5 leading-[18px] w-full">
              <li>• <span className="font-bold">2.9M</span> Emails analyzed</li>
              <li>• <span className="font-bold">0.49M</span> Opens</li>
              <li>• <span className="font-bold">0.42K</span> Clicks</li>
              <li>• <span className="font-bold">43.5K</span> Unsubscribes</li>
              <li>• Open Rate: <span className="font-bold">13% → 12%</span></li>
            </ul>
          </div>

          {/* BLOCK 4: LONG-TERM IMPACT */}
          <div className="bg-[#D1FAE5] border-2 border-black rounded-xl p-4 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#A7F3D0] border-2 border-black rounded-full flex items-center justify-center mb-3">
              <Target className="w-6 h-6 text-black" strokeWidth={2} />
            </div>
            <h4 className="font-semibold text-sm text-[#111827] text-center mb-3 leading-[21px]">
              Long-Term Impact
            </h4>
            <ul className="text-xs text-[#1F2937] space-y-2 leading-[18px] w-full">
              <li>• Gmail users less overwhelmed</li>
              <li>• Unsubscribes drop during holidays</li>
              <li>• Promotional mails still consumed</li>
              <li>• Win-win for users & marketers</li>
            </ul>
          </div>
        </div>

        {/* CONNECTOR LINES 2 (Four to Two Convergence) */}
        <div className="flex justify-center mb-4">
          <svg width="688" height="48" viewBox="0 0 688 48" className="w-full">
            {/* Left convergence - Blocks 1 & 2 to Block 5 */}
            <path d="M 98 0 L 98 24 L 183 48" stroke="#000000" strokeWidth="2" fill="none" />
            <path d="M 274 0 L 274 24 L 183 48" stroke="#000000" strokeWidth="2" fill="none" />
            <polygon points="183,48 180,43 186,43" fill="#000000" />
            
            {/* Right convergence - Blocks 3 & 4 to Block 6 */}
            <path d="M 450 0 L 450 24 L 535 48" stroke="#000000" strokeWidth="2" fill="none" />
            <path d="M 626 0 L 626 24 L 535 48" stroke="#000000" strokeWidth="2" fill="none" />
            <polygon points="535,48 532,43 538,43" fill="#000000" />
          </svg>
        </div>

        {/* SECTION 3: SECONDARY ROW (Two Blocks) */}
        <div className="grid grid-cols-2 gap-6 mb-4">
          
          {/* BLOCK 5: OPEN QUESTIONS */}
          <div className="bg-[#FEF9C3] border-2 border-black rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#FEF08A] border-2 border-black rounded-2xl flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-5 h-5 text-black" strokeWidth={2} />
              </div>
              <h4 className="font-semibold text-sm text-[#111827] leading-[21px]">
                Open Questions
              </h4>
            </div>
            <ul className="text-xs text-[#1F2937] space-y-2 leading-[18px]">
              <li>• How many users have Gmail Tabs enabled?</li>
              <li>• How many have disabled Tabs?</li>
            </ul>
          </div>

          {/* BLOCK 6: INSIGHTS BEYOND OPENS */}
          <div className="bg-[#DBEAFE] border-2 border-black rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#BFDBFE] border-2 border-black rounded-2xl flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-black" strokeWidth={2} />
              </div>
              <h4 className="font-semibold text-sm text-[#111827] leading-[21px]">
                Insights Beyond Opens
              </h4>
            </div>
            <ul className="text-xs text-[#1F2937] space-y-2 leading-[18px]">
              <li>• Opens ≠ Conversions</li>
              <li>• Clicks & revenue matter more</li>
              <li>• Impact depends on subscriber relationship</li>
            </ul>
          </div>
        </div>

        {/* CONNECTOR LINES 3 (Two to One Convergence) */}
        <div className="flex justify-center mb-4">
          <svg width="688" height="48" viewBox="0 0 688 48" className="w-full">
            <path d="M 183 0 L 183 24 L 344 48" stroke="#000000" strokeWidth="2" fill="none" />
            <path d="M 535 0 L 535 24 L 344 48" stroke="#000000" strokeWidth="2" fill="none" />
            <polygon points="344,48 341,43 347,43" fill="#000000" />
          </svg>
        </div>

        {/* SECTION 4: CONCLUSION BLOCK */}
        <div className="bg-[#F3F4F6] border-2 border-black rounded-xl p-5">
          <h4 className="font-semibold text-base text-[#111827] mb-2 leading-6">
            Conclusion:
          </h4>
          <p className="text-sm text-[#1F2937] leading-[22.4px]">
            Gmail Tabs changed behavior but did not kill promotional email — instead driving healthier user engagement and stable marketing performance over time.
          </p>
        </div>
      </div>
    </div>
  );
}
