import { motion } from "motion/react";
import { Building2, Shield, TrendingDown, Zap, Users, Globe, Lock, BarChart3 } from "lucide-react";

export function ExecutiveSummary() {
  const perfectFor = [
    {
      icon: Building2,
      title: "Enterprise Organizations",
      description: "Managing 500+ Microsoft 365 mailboxes with growing storage costs"
    },
    {
      icon: Shield,
      title: "Regulated Industries",
      description: "Healthcare, finance, legal, and government sectors requiring compliance"
    },
    {
      icon: Users,
      title: "IT Departments",
      description: "Looking to reduce overhead and automate email lifecycle management"
    },
    {
      icon: TrendingDown,
      title: "Cost-Conscious Teams",
      description: "Seeking to optimize Microsoft 365 licensing and storage expenses"
    }
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        {/* Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 sm:mb-8 text-gray-900">Executive Summary</h2>
          
          <div className="bg-[#EAF4FB] border border-blue-200 rounded-2xl p-6 sm:p-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong className="text-gray-900">Trove.OfficeConnect</strong> is an enterprise-grade email archiving solution specifically designed for Microsoft 365 environments. It automatically identifies, archives, and manages aging emails, dramatically reducing your Microsoft 365 storage costs while maintaining instant searchability and compliance readiness.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                Unlike native Microsoft 365 archiving or traditional third-party solutions, Trove.OfficeConnect uses intelligent policy-based automation to move emails older than a defined threshold (typically 12-24 months) from expensive Microsoft 365 mailboxes to cost-effective, secure IMAP-compatible storage. Users experience zero disruption—archived emails remain accessible through Outlook, mobile devices, and web interfaces as if nothing changed.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                The solution delivers immediate financial impact: organizations typically achieve <strong className="text-blue-600">50-70% reduction</strong> in Microsoft 365 storage costs within the first quarter of deployment. Beyond cost savings, Trove.OfficeConnect ensures regulatory compliance, accelerates eDiscovery, and eliminates the technical burden of manual email management.
              </p>

              <p className="text-gray-700 leading-relaxed">
                With flexible deployment options (SaaS or self-hosted), enterprise-grade security, and seamless integration with existing Microsoft 365 workflows, Trove.OfficeConnect represents the modern approach to email lifecycle management—transforming email from a growing liability into a well-managed, compliant asset.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Perfect For Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl mb-8 text-gray-900 text-center">Perfect For</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perfectFor.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg mb-2 text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          <div className="bg-[#3B8AC4] text-white rounded-xl p-6 text-center">
            <Zap className="w-8 h-8 mx-auto mb-3" />
            <div className="text-3xl mb-1">2 Hours</div>
            <div className="text-sm text-white/80">Average Setup Time</div>
          </div>
          
          <div className="bg-[#3B8AC4] text-white rounded-xl p-6 text-center">
            <TrendingDown className="w-8 h-8 mx-auto mb-3" />
            <div className="text-3xl mb-1">60%</div>
            <div className="text-sm text-white/80">Average Cost Reduction</div>
          </div>
          
          <div className="bg-[#3B8AC4] text-white rounded-xl p-6 text-center">
            <Lock className="w-8 h-8 mx-auto mb-3" />
            <div className="text-3xl mb-1">100%</div>
            <div className="text-sm text-white/80">Compliance Coverage</div>
          </div>
          
          <div className="bg-[#3B8AC4] text-white rounded-xl p-6 text-center">
            <BarChart3 className="w-8 h-8 mx-auto mb-3" />
            <div className="text-3xl mb-1">10x</div>
            <div className="text-sm text-white/80">Faster Search vs Manual</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}