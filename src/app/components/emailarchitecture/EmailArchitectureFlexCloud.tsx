import { Server, Database, Activity, Zap, Shield, Globe } from "lucide-react";

export function EmailArchitectureFlexCloud() {
  return (
    <section className="py-20 bg-[#E6F2FF] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <Zap className="w-5 h-5" />
              <span>FlexCloud Architecture</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Multi-Datacenter Infrastructure
              <span className="block text-[#0060b4]">Built for 99.99% Uptime</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our FlexCloud architecture delivers enterprise-grade redundancy with intelligent load balancing 
              across geographically distributed datacenters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Primary Load Balancer Cluster */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Server className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Primary Load Balancer Cluster</h3>
              <p className="text-gray-600 mb-6">
                Mumbai DC (Primary) provides both traffic distribution and database capabilities 
                with full redundancy and instant failover support.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Real-time traffic distribution</span>
                </li>
                <li className="flex items-start gap-3">
                  <Activity className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Database redundancy & sync</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Automatic failover to DR site</span>
                </li>
              </ul>
            </div>

            {/* DB Load Balancer Cluster */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">DB Load Balancer Cluster</h3>
              <p className="text-gray-600 mb-6">
                Chennai DC (DR) provides both traffic distribution and database capabilities 
                ensuring zero downtime during primary site failures.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Real-time traffic distribution</span>
                </li>
                <li className="flex items-start gap-3">
                  <Activity className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Database redundancy & sync</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Instant takeover capability</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sync Mechanisms */}
          <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl mb-6 text-center text-gray-900">Real-Time Synchronization Layer</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E6F2FF] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Database className="w-6 h-6 text-[#0060b4]" />
                </div>
                <h4 className="text-lg mb-2 text-gray-900">DB Sync</h4>
                <p className="text-sm text-gray-600">User accounts, configurations, and metadata replicated in real-time</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E6F2FF] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-6 h-6 text-[#0060b4]" />
                </div>
                <h4 className="text-lg mb-2 text-gray-900">Campaign Sync</h4>
                <p className="text-sm text-gray-600">Marketing campaigns and schedules synchronized across DCs</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E6F2FF] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-[#0060b4]" />
                </div>
                <h4 className="text-lg mb-2 text-gray-900">Queue Sync</h4>
                <p className="text-sm text-gray-600">Email queues balanced dynamically for optimal throughput</p>
              </div>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="mt-12 grid md:grid-cols-4 gap-4 text-center">
            <div className="bg-white border border-[#0060b4]/20 rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-2 text-[#0060b4]">99.99%</div>
              <div className="text-sm text-gray-600">Uptime SLA</div>
            </div>
            <div className="bg-white border border-[#0060b4]/20 rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-2 text-[#0060b4]">&lt;2min</div>
              <div className="text-sm text-gray-600">RTO (Recovery Time)</div>
            </div>
            <div className="bg-white border border-[#0060b4]/20 rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-2 text-[#0060b4]">&lt;1min</div>
              <div className="text-sm text-gray-600">RPO (Data Loss)</div>
            </div>
            <div className="bg-white border border-[#0060b4]/20 rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-2 text-[#0060b4]">Multi-DC</div>
              <div className="text-sm text-gray-600">Geographic Redundancy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}