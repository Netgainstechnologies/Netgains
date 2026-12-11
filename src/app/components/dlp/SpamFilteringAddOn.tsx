import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Shield, Lock, Mail, AlertTriangle, Plus, CheckCircle, Zap } from "lucide-react";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface SpamFilteringAddOnProps {
  onNavigate?: (page: string) => void;
}

export function SpamFilteringAddOn({ onNavigate }: SpamFilteringAddOnProps) {
  const spamFeatures = [
    {
      category: "Advanced Threat Protection",
      icon: Shield,
      features: [
        "AI-powered phishing detection",
        "Zero-day malware protection",
        "Business Email Compromise (BEC) prevention",
        "Ransomware blocking"
      ]
    },
    {
      category: "Content Filtering",
      icon: Mail,
      features: [
        "Spam score analysis",
        "URL reputation checking",
        "Attachment sandboxing",
        "Image-based spam detection"
      ]
    },
    {
      category: "Email Authentication",
      icon: Lock,
      features: [
        "SPF, DKIM, DMARC validation",
        "Sender reputation analysis",
        "Domain spoofing prevention",
        "Display name spoofing detection"
      ]
    },
    {
      category: "Compliance & Reporting",
      icon: AlertTriangle,
      features: [
        "Real-time threat dashboards",
        "Email quarantine management",
        "Compliance reporting",
        "Audit logs and forensics"
      ]
    }
  ];

  return (
    <section className="py-8 bg-[#F2F7FB]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F9F2DD] text-gray-800 px-4 py-2 rounded-full mb-6 border border-[#E9C874]">
              <Plus className="w-4 h-4" />
              <span>Optional Add-On Module</span>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Add AI Spam Filtering for Complete Protection
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In addition to outbound DLP protection, consider adding the 
              <span className="text-[#0060b4]"> AI Spam Filtering module</span> for comprehensive 
              inbound email security and threat protection against phishing, malware, and sophisticated attacks.
            </p>
          </div>

          {/* Spam Filtering Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {spamFeatures.map((section, idx) => (
              <Card key={idx} className="border-2 border-blue-200 bg-white hover:border-indigo-400 hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#0060b4] rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900">{section.category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-indigo-600 mt-1 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Key Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-2 border-blue-200 bg-white text-center hover:border-indigo-400 hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Stop Phishing Attacks</h3>
                <p className="text-gray-600">
                  Block sophisticated phishing from compromised trusted services like Salesforce and Microsoft 365
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-indigo-200 bg-white text-center hover:border-indigo-400 hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Detect BEC Fraud</h3>
                <p className="text-gray-600">
                  AI-powered detection of executive impersonation and vendor fraud attempts
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-white text-center hover:border-indigo-400 hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Zero-Day Protection</h3>
                <p className="text-gray-600">
                  Behavioral analysis catches new threats before signature databases are updated
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Box */}
          <div className="bg-white border-2 border-[#0060b4] rounded-2xl p-8 text-center shadow-xl">
            <h3 className="text-2xl mb-4 text-gray-900">
              Unified Inbound + Outbound Email Protection
            </h3>
            <p className="text-xl text-gray-600 mb-6">
              SpamFence with AI Spam Filtering delivers comprehensive coverage: prevent data leaks going out, 
              stop threats coming in.
            </p>
            <Button size="lg" className="bg-[#0060b4] text-white hover:bg-[#004d91]" onClick={() => onNavigate?.(getServiceRoute('spamfence'))}>
              Learn More About AI Spam Filtering
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
