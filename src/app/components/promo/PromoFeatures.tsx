import { 
  Sparkles, 
  Workflow, 
  BarChart3, 
  Shield, 
  Mail, 
  Boxes,
  CheckCircle2,
  Brain
} from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function PromoFeatures() {
  const features = [
    {
      icon: Mail,
      title: "Built on MailWizz Platform",
      description: "Industry-leading promotional email platform trusted by marketers worldwide for bulk email campaigns, list management, and advanced segmentation.",
      benefits: [
        "Unlimited email lists & subscribers",
        "Advanced segmentation & targeting",
        "Template library & drag-drop builder"
      ]
    },
    {
      icon: Workflow,
      title: "Visual Automation Flow Builder",
      description: "Create sophisticated drip campaigns and automation workflows with an intuitive visual builder. Trigger emails based on user actions, time delays, and conditions.",
      benefits: [
        "Drag-and-drop workflow designer",
        "Conditional logic & branching",
        "Multi-step campaign sequences"
      ]
    },
    {
      icon: Sparkles,
      title: "AI-Powered Email Optimization",
      description: "Advanced AI kit featuring spam scoring, subject line analysis, and ChatGPT-powered content generation to maximize deliverability and engagement.",
      benefits: [
        "Real-time spam score checking",
        "AI subject line optimization",
        "ChatGPT content generation"
      ]
    },
    {
      icon: BarChart3,
      title: "ISP Best Practices Compliance",
      description: "Follow recommended practices from Yahoo, Gmail, and Hotmail to achieve superior inbox placement rates compared to generic platforms.",
      benefits: [
        "SPF, DKIM, DMARC authentication",
        "Bounce & complaint management",
        "ISP-specific optimization"
      ]
    },
    {
      icon: Shield,
      title: "India Data Sovereignty",
      description: "Your data stays in India on NetGains FlexCloud infrastructure. Full compliance with Indian data protection regulations and complete control over your customer data.",
      benefits: [
        "100% India-hosted infrastructure",
        "No data transfer overseas",
        "GDPR & local compliance ready"
      ]
    },
    {
      icon: Boxes,
      title: "Comprehensive Campaign Management",
      description: "Manage multiple campaigns, A/B test subject lines, track detailed analytics, and optimize your promotional email strategy with powerful tools.",
      benefits: [
        "A/B testing & optimization",
        "Real-time delivery analytics",
        "Detailed engagement reports"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
              <Brain className="w-4 h-4" />
              <span className="text-sm">Powered by MailWizz + AI</span>
            </div>
            <h2 className="text-4xl mb-4">
              Everything You Need for Promotional Email Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              M3C.promo combines MailWizz's proven promotional email platform with cutting-edge AI and automation tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 border-orange-100 bg-white hover:border-orange-200 transition-all hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-xl mb-2">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}