import { motion } from "motion/react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQFlexCloudProps {
  onNavigate?: (page: string) => void;
}

export const flexCloudFaqs = [
  {
    question: "What's included in FlexCloud's fully managed service?",
    answer: "FlexCloud includes complete infrastructure management: provisioning, monitoring, patching, security updates, optimization, backup management, and 24/7 support. You get load balancing, HA/DR, WAF, network firewalls, and automated backups—all managed by our expert team. You focus on your applications while we ensure your infrastructure performs flawlessly."
  },
  {
    question: "How does the 99.99% uptime SLA work?",
    answer: "Our 99.99% uptime SLA means your infrastructure will be available 99.99% of the time annually (about 52 minutes of downtime per year). We achieve this through multi-zone deployment, automatic failover, redundant network paths, and proactive monitoring. If we miss our SLA, you receive service credits automatically—no need to request them."
  },
  {
    question: "Can I migrate my existing infrastructure to FlexCloud?",
    answer: "Yes! We provide white-glove migration assistance at no additional cost. Our team will assess your current infrastructure, create a migration plan, and handle the entire process. We've successfully migrated everything from simple web apps to complex multi-tier applications with zero downtime. Most migrations complete within 2-4 weeks."
  },
  {
    question: "What's the difference between FlexCloud and public cloud (AWS/Azure)?",
    answer: "FlexCloud provides a fully managed experience—we handle all infrastructure operations. Public clouds require you to manage, monitor, patch, and optimize everything yourself. FlexCloud includes enterprise features (load balancing, WAF, HA/DR) as standard, while public clouds charge separately. You get predictable pricing, guaranteed performance, and a dedicated support team."
  },
  {
    question: "Is FlexCloud suitable for startups or only enterprises?",
    answer: "FlexCloud works for both! Our Starter plan is perfect for growing startups that want enterprise-grade infrastructure without DevOps overhead. As you scale, you can seamlessly upgrade to Professional or Enterprise plans. Many of our fastest-growing customers started on the Starter plan and scaled with us as their business grew."
  },
  {
    question: "How do backups and disaster recovery work?",
    answer: "All plans include automated backups powered by Veeam. Starter plans get daily backups, Professional gets hourly, and Enterprise gets continuous replication. Backups are stored in multiple geographic regions. Our DR service includes tested failover procedures and documented recovery processes. We can restore a full VM in minutes, not hours."
  },
  {
    question: "What compliance certifications does FlexCloud have?",
    answer: "FlexCloud holds SOC 2 Type II certification with annual audits. Our infrastructure supports HIPAA compliance (BAA available), PCI-DSS Level 1, and GDPR. We provide automated compliance reporting, audit trails, and documentation to support your own compliance requirements. All security controls are continuously monitored."
  },
  {
    question: "Can I scale resources up or down as needed?",
    answer: "Absolutely! You can scale vertically (add CPU/RAM to existing instances) or horizontally (add more instances). Professional and Enterprise plans include auto-scaling based on load. Scaling happens with zero downtime—we can even add resources while your applications are running. Scaling down is just as easy for cost optimization."
  },
  {
    question: "What kind of support is included?",
    answer: "All plans include 24/7 support access. Starter plans get standard support (12x5 phone, 24/7 email). Professional and Enterprise plans get priority support with guaranteed <5 minute response time for critical issues. Enterprise customers get a dedicated account manager and regular strategic planning sessions. All support is provided by our expert infrastructure team, not outsourced."
  },
  {
    question: "How does pricing work? Are there hidden fees?",
    answer: "Our pricing is transparent and predictable. Monthly plans include infrastructure, managed services, monitoring, backups, security, and support. No surprise charges for bandwidth, API calls, or support tickets. You only pay for what you provision. Additional services (extra storage, additional IPs) are clearly priced. We'll never hit you with unexpected bills."
  }
];

export function FAQFlexCloud({ onNavigate }: FAQFlexCloudProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about FlexCloud Platform. Can't find your answer? 
            Contact our team—we're here to help.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {flexCloudFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-4"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full bg-white border-2 border-gray-200 rounded-lg p-6 text-left hover:border-indigo-300 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <motion.div
                  initial={false}
                  animate={openIndex === index
                    ? { opacity: 1, height: 'auto', marginTop: 16 }
                    : { opacity: 0, height: 0, marginTop: 0 }}
                  aria-hidden={openIndex !== index}
                  className="overflow-hidden text-gray-600 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Contact Support CTA */}
        <div className="mt-10 sm:mt-12 bg-white border-2 border-indigo-100 rounded-2xl p-6 sm:p-8 text-center shadow-sm max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">
            Still have questions?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 max-w-xl mx-auto">
            Our team is here to help. Get in touch with our experts for personalized assistance.
          </p>
          <button
            onClick={() => onNavigate?.("contact?service=flexcloud")}
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors duration-150 text-sm sm:text-base min-h-[48px]"
          >
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
