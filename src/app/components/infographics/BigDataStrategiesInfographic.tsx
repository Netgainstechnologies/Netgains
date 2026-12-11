import { ArrowDown, BarChart3, Search, Users, Mail, TestTube, ArrowUpRight } from 'lucide-react';

export function BigDataStrategiesInfographic() {
  return (
    <div className="w-full p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-slate-50 to-slate-100 overflow-x-auto">
      <div className="min-w-[320px] max-w-[800px] mx-auto">
        {/* Section 1: Data-Driven Marketing */}
        <div className="relative">
          <div className="border-2 border-emerald-500 rounded-lg bg-white shadow-md transition-shadow relative overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            <div className="bg-emerald-500 px-4 py-2 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded w-8 h-8 flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-emerald-600">1</span>
                </div>
                <h2 className="text-lg font-bold text-white">Data-Driven Marketing</h2>
              </div>
              <div className="text-xs text-emerald-100 font-mono hidden sm:block">INPUT LAYER</div>
            </div>
            <div className="p-5 flex flex-col sm:flex-row items-start gap-4 relative z-10">
              <div className="flex items-center gap-2 text-emerald-600 shrink-0">
                <div className="relative">
                  <BarChart3 className="w-10 h-10" strokeWidth={2} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="relative">
                  <Search className="w-8 h-8" strokeWidth={2} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-600 text-sm leading-relaxed">
                  Leverage data, not intuition, to make informed decisions and drive relevant offers.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded font-mono">Analytics</span>
                  <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded font-mono">Data Mining</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Arrow Connector with Label */}
          <div className="flex justify-center py-4 relative isolate">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-8 bg-slate-400"></div>
              <ArrowDown className="w-6 h-6 text-slate-400" strokeWidth={3} />
              <div className="absolute left-1/2 top-1/2 -translate-y-1/2 translate-x-10 text-xs text-slate-500 font-mono bg-slate-50 px-2 py-1 rounded border border-slate-200 whitespace-nowrap">
                Data Flow
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Move Beyond Batch and Blast */}
        <div className="relative">
          <div className="border-2 border-blue-500 rounded-lg bg-white shadow-md transition-shadow relative overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            <div className="bg-blue-500 px-4 py-2 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded w-8 h-8 flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-blue-600">2</span>
                </div>
                <h2 className="text-lg font-bold text-white">Move Beyond Batch and Blast</h2>
              </div>
              <div className="text-xs text-blue-100 font-mono hidden sm:block">SEGMENTATION</div>
            </div>
            <div className="p-5 flex flex-col sm:flex-row items-start gap-4 relative z-10">
              <div className="flex items-center text-blue-600 shrink-0">
                <div className="relative">
                  <Users className="w-12 h-12" strokeWidth={1.5} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-600 text-sm leading-relaxed">
                  Create unique and optimal engagements with customers to drive desirable behaviors.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-mono">Personalization</span>
                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-mono">Targeting</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Arrow Connector with Label */}
          <div className="flex justify-center py-4 relative isolate">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-8 bg-slate-400"></div>
              <ArrowDown className="w-6 h-6 text-slate-400" strokeWidth={3} />
              <div className="absolute left-1/2 top-1/2 -translate-y-1/2 translate-x-10 text-xs text-slate-500 font-mono bg-slate-50 px-2 py-1 rounded border border-slate-200 whitespace-nowrap">
                Process
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Test and Optimize */}
        <div className="relative">
          <div className="border-2 border-purple-500 rounded-lg bg-white shadow-md transition-shadow relative overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            <div className="bg-purple-500 px-4 py-2 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded w-8 h-8 flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-purple-600">3</span>
                </div>
                <h2 className="text-lg font-bold text-white">Test and Optimize</h2>
              </div>
              <div className="text-xs text-purple-100 font-mono hidden sm:block">EXECUTION</div>
            </div>
            <div className="p-5 flex flex-col sm:flex-row items-start gap-4 relative z-10">
              <div className="flex items-center gap-3 text-purple-500 shrink-0">
                <div className="relative">
                  <Mail className="w-12 h-12" strokeWidth={1.5} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="relative">
                  <TestTube className="w-12 h-12" strokeWidth={1.5} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-600 text-sm leading-relaxed">
                  Email's flexibility makes testing easier and more effective than traditional direct mail.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-mono">A/B Testing</span>
                  <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-mono">Iteration</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Arrow Connector with Label */}
          <div className="flex justify-center py-4 relative isolate">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-8 bg-slate-400"></div>
              <ArrowDown className="w-6 h-6 text-slate-400" strokeWidth={3} />
              <div className="absolute left-1/2 top-1/2 -translate-y-1/2 translate-x-10 text-xs text-slate-500 font-mono bg-slate-50 px-2 py-1 rounded border border-slate-200 whitespace-nowrap">
                Feedback
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Comprehensive Reporting */}
        <div className="relative">
          <div className="border-2 border-pink-500 rounded-lg bg-white shadow-md transition-shadow relative overflow-hidden">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            <div className="bg-pink-500 px-4 py-2 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded w-8 h-8 flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold text-pink-600">4</span>
                </div>
                <h2 className="text-lg font-bold text-white">Comprehensive Reporting</h2>
              </div>
              <div className="text-xs text-pink-100 font-mono hidden sm:block">OUTPUT LAYER</div>
            </div>
            <div className="p-5 flex flex-col sm:flex-row items-start gap-4 relative z-10">
              <div className="flex items-center text-pink-500 shrink-0">
                <div className="relative">
                  <div className="relative">
                    <BarChart3 className="w-12 h-12" strokeWidth={1.5} />
                    <ArrowUpRight className="w-7 h-7 absolute -top-1 -right-1" strokeWidth={2.5} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-pink-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-600 text-sm leading-relaxed">
                  Big data enables detailed analysis across all timescales, overcoming previous storage limitations.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs px-2 py-0.5 bg-pink-100 text-pink-700 rounded font-mono">Metrics</span>
                  <span className="text-xs px-2 py-0.5 bg-pink-100 text-pink-700 rounded font-mono">Insights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}