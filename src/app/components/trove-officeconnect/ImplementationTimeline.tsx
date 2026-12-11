import { motion } from "motion/react";
import { CheckCircle, Clock } from "lucide-react";

export function ImplementationTimeline() {
  const weeks = [
    {
      week: "Week 1",
      title: "Account Setup & Integration",
      tasks: [
        "Provision Trove.OfficeConnect tenant",
        "Configure Azure AD / SSO integration",
        "Grant Microsoft 365 API permissions",
        "Initial policy configuration workshop"
      ],
      deliverable: "Test archiving on 10 pilot mailboxes"
    },
    {
      week: "Week 2",
      title: "Policy Refinement & Testing",
      tasks: [
        "Review pilot results with stakeholders",
        "Adjust archiving policies based on feedback",
        "Configure department-specific rules",
        "Train IT team on admin console"
      ],
      deliverable: "Finalized archiving policies approved"
    },
    {
      week: "Week 3",
      title: "Phased Rollout",
      tasks: [
        "Archive Phase 1: Executive & Legal (high priority)",
        "Monitor archiving jobs and performance",
        "User communication & FAQ distribution",
        "Enable self-service portal for early users"
      ],
      deliverable: "25% of organization live"
    },
    {
      week: "Week 4",
      title: "Full Production Deployment",
      tasks: [
        "Archive remaining mailboxes in batches",
        "Complete initial archiving backlog",
        "Verify IMAP access across all users",
        "Handoff to support team"
      ],
      deliverable: "100% deployment complete"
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
          <h2 className="text-4xl mb-4 text-[#0060b4]">Implementation Timeline</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From kickoff to full production in just 4 weeks—faster than any competitor
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-[#0060b4] hidden md:block"></div>

          <div className="space-y-8">
            {weeks.map((week, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-6 w-5 h-5 bg-[#0060b4] rounded-full border-4 border-white shadow-lg z-10 hidden md:block"></div>

                {/* Content Card */}
                <div className="ml-0 md:ml-20 bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#0060b4] hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-[#EAF4FB] text-[#0060b4] px-3 py-1 rounded-full text-sm mb-2">
                        <Clock className="w-4 h-4" />
                        <span>{week.week}</span>
                      </div>
                      <h3 className="text-2xl text-gray-900">{week.title}</h3>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-900 mb-2">Key Activities:</div>
                    <ul className="space-y-2">
                      {week.tasks.map((task, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0060b4] mt-2 flex-shrink-0"></div>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#EAF7F0] border-l-4 border-[#219E4A] p-3 rounded-r-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#219E4A] flex-shrink-0" />
                      <div className="text-sm text-gray-900">
                        <strong>Deliverable:</strong> {week.deliverable}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ongoing Optimization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#0060b4] text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-4">Ongoing Optimization & Support</h3>
          <p className="text-white/80 mb-6">
            After deployment, we don't disappear. Your dedicated Customer Success Manager provides:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-lg mb-2">Monthly Check-ins</div>
              <div className="text-sm text-white/80">Review archiving performance, storage savings, and user feedback</div>
            </div>
            <div>
              <div className="text-lg mb-2">Quarterly Business Reviews</div>
              <div className="text-sm text-white/80">Present ROI metrics to executive stakeholders and CFO</div>
            </div>
            <div>
              <div className="text-lg mb-2">Continuous Optimization</div>
              <div className="text-sm text-white/80">Refine policies as organization grows and email patterns evolve</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}