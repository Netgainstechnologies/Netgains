import { Activity, BarChart3, Bell, Shield, TrendingUp, Eye, AlertTriangle, CheckCircle2 } from "lucide-react";

export function EmailArchitectureMonitoring() {
  return (
    <section className="py-20 bg-[#E6F2FF] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <Activity className="w-5 h-5" />
              <span>Monitoring & Analytics</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Real-Time Intelligence
              <span className="block text-[#0060b4]">Across Every Email</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive monitoring, analytics, and reputation protection working 24/7 to ensure 
              optimal delivery performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Real-Time Monitoring */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Real-Time Monitoring</h3>
              <p className="text-gray-600 mb-6">
                Live tracking of email delivery, bounce rates, and server health across all infrastructure.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Per-second delivery metrics</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Queue depth monitoring</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Server performance tracking</span>
                </li>
              </ul>
            </div>

            {/* Reputation System */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Reputation System</h3>
              <p className="text-gray-600 mb-6">
                Continuous monitoring of sender reputation scores, blacklists, and ISP feedback.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Multi-blacklist checking</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Sender score tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">ISP feedback loop integration</span>
                </li>
              </ul>
            </div>

            {/* Analytics & Reporting */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Analytics & Reporting</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive analytics with customizable dashboards and automated reporting.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Delivery rate analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Engagement tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Custom report generation</span>
                </li>
              </ul>
            </div>

            {/* Intelligent Alerts */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Intelligent Alerts</h3>
              <p className="text-gray-600 mb-6">
                Proactive alerting system notifies teams before issues impact delivery.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Threshold-based alerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Multi-channel notifications</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Anomaly detection</span>
                </li>
              </ul>
            </div>

            {/* Performance Optimization */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Performance Optimization</h3>
              <p className="text-gray-600 mb-6">
                AI-driven optimization recommendations based on delivery patterns and metrics.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Send-time optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Throttling recommendations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Content analysis</span>
                </li>
              </ul>
            </div>

            {/* Issue Detection */}
            <div className="bg-white border border-[#0060b4]/20 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-gray-900">Proactive Issue Detection</h3>
              <p className="text-gray-600 mb-6">
                Automatic detection and resolution of delivery issues before they escalate.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Bounce pattern analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Spam trap detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Automatic remediation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Key Metrics Dashboard */}
          <div className="bg-white border border-[#0060b4]/20 rounded-3xl p-12 shadow-lg">
            <h3 className="text-3xl text-center mb-12 text-gray-900">Key Metrics Tracked 24/7</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Delivery</div>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Bounces</div>
                <p className="text-sm text-gray-600">Hard & Soft</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Opens</div>
                <p className="text-sm text-gray-600">Engagement</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Clicks</div>
                <p className="text-sm text-gray-600">Link Tracking</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Complaints</div>
                <p className="text-sm text-gray-600">Spam Reports</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-[#0060b4] mb-2">Reputation</div>
                <p className="text-sm text-gray-600">Sender Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}