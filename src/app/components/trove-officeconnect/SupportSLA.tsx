import { motion } from "motion/react";
import { MessageCircle, Phone, Mail, Video, Book, Award } from "lucide-react";

export function SupportSLA() {
  const supportChannels = [
    {
      icon: Mail,
      channel: "Email Support",
      availability: "24/7",
      response: "< 4 hours",
      tiers: "All plans"
    },
    {
      icon: MessageCircle,
      channel: "Live Chat",
      availability: "Business hours (IST)",
      response: "< 15 minutes",
      tiers: "Professional+"
    },
    {
      icon: Phone,
      channel: "Phone Support",
      availability: "24/7",
      response: "Immediate",
      tiers: "Enterprise only"
    },
    {
      icon: Video,
      channel: "Video Conferencing",
      availability: "Scheduled",
      response: "Within 1 business day",
      tiers: "Enterprise only"
    }
  ];

  const slaTiers = [
    {
      tier: "Professional",
      uptime: "99.5%",
      response: {
        critical: "4 hours",
        high: "8 hours",
        medium: "24 hours",
        low: "48 hours"
      },
      features: [
        "Email & chat support",
        "Knowledge base access",
        "Community forum",
        "Monthly uptime reports"
      ]
    },
    {
      tier: "Enterprise",
      uptime: "99.9%",
      response: {
        critical: "1 hour",
        high: "2 hours",
        medium: "8 hours",
        low: "24 hours"
      },
      features: [
        "All Professional features",
        "24/7 phone support",
        "Dedicated Customer Success Manager",
        "Quarterly business reviews",
        "Priority bug fixes",
        "Architecture consultation"
      ]
    }
  ];

  return (
    <section className="section-spacing-lg bg-[#EAF4FB]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-gray-900">Support & SLA</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            World-class support that ensures your success
          </p>
        </motion.div>

        {/* Support Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl mb-8 text-gray-900 text-center">Support Channels</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportChannels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <channel.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg mb-3 text-center text-gray-900">{channel.channel}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Availability:</span>
                    <span className="text-gray-900">{channel.availability}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Response:</span>
                    <span className="text-gray-900">{channel.response}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-xs text-blue-600">{channel.tiers}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SLA Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl mb-8 text-gray-900 text-center">Service Level Agreements</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {slaTiers.map((sla, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`rounded-2xl overflow-hidden ${
                  sla.tier === "Enterprise"
                    ? "bg-[#0974B0] text-white border-4 border-[#0974B0]/40"
                    : "bg-white border-2 border-gray-200"
                }`}
              >
                <div className="p-6 border-b border-gray-200/20">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className={`text-2xl ${sla.tier === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                      {sla.tier}
                    </h4>
                    <div className={`px-4 py-1 rounded-full text-sm ${
                      sla.tier === "Enterprise"
                        ? "bg-white/20 text-white"
                        : "bg-[#EAF4FB] text-[#0974B0]"
                    }`}>
                      {sla.uptime} Uptime
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className={`text-sm mb-3 ${sla.tier === "Enterprise" ? "text-white/80" : "text-gray-600"}`}>
                      Response Time SLA:
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-3 rounded-lg ${
                        sla.tier === "Enterprise" ? "bg-white/10" : "bg-gray-50"
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">Critical</div>
                        <div className={`text-lg ${sla.tier === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                          {sla.response.critical}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${
                        sla.tier === "Enterprise" ? "bg-white/10" : "bg-gray-50"
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">High</div>
                        <div className={`text-lg ${sla.tier === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                          {sla.response.high}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${
                        sla.tier === "Enterprise" ? "bg-white/10" : "bg-gray-50"
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">Medium</div>
                        <div className={`text-lg ${sla.tier === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                          {sla.response.medium}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${
                        sla.tier === "Enterprise" ? "bg-white/10" : "bg-gray-50"
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">Low</div>
                        <div className={`text-lg ${sla.tier === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                          {sla.response.low}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`text-sm mb-3 ${sla.tier === "Enterprise" ? "text-white/80" : "text-gray-600"}`}>
                      Included Features:
                    </div>
                    <ul className="space-y-2">
                      {sla.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                            sla.tier === "Enterprise" ? "bg-white/60" : "bg-[#0974B0]"
                          }`}></div>
                          <span className={sla.tier === "Enterprise" ? "text-white" : "text-gray-700"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Training & Onboarding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border-2 border-gray-200 rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-6 text-gray-900 text-center">Training & Onboarding</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Book className="w-7 h-7 text-blue-600" />
              </div>
              <h4 className="text-lg mb-2 text-gray-900">Administrator Training</h4>
              <p className="text-sm text-gray-600">2-hour live session covering policy setup, user management, and troubleshooting</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Video className="w-7 h-7 text-indigo-600" />
              </div>
              <h4 className="text-lg mb-2 text-gray-900">End-User Webinars</h4>
              <p className="text-sm text-gray-600">Monthly public webinars on accessing archived emails and best practices</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7 text-purple-600" />
              </div>
              <h4 className="text-lg mb-2 text-gray-900">Certification Program</h4>
              <p className="text-sm text-gray-600">Enterprise tier includes admin certification with NetGains Academy</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}