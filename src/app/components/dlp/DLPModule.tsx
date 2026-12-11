import { Shield, FileText, Eye, Lock, AlertCircle, Plus, CheckCircle } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

const dlpFeatures = [
  {
    category: "Content Inspection",
    icon: FileText,
    features: [
      "Deep packet inspection",
      "Keyword and regex matching",
      "File type analysis",
      "Image and OCR scanning"
    ]
  },
  {
    category: "Data Classification",
    icon: Eye,
    features: [
      "PII detection (SSN, credit cards)",
      "PHI and health data compliance",
      "PCI-DSS sensitive data",
      "Custom data dictionaries"
    ]
  },
  {
    category: "Policy Enforcement",
    icon: Shield,
    features: [
      "Block, quarantine, or alert",
      "Encrypt sensitive attachments",
      "User notification workflows",
      "Remediation actions"
    ]
  },
  {
    category: "Behavioral Analytics",
    icon: AlertCircle,
    features: [
      "Anomalous send patterns",
      "Insider threat detection",
      "Shadow IT usage monitoring",
      "Data exfiltration alerts"
    ]
  }
];

export function DLPModule() {
  return (
    <section className="py-8 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
              <Plus className="w-4 h-4" />
              <span>Optional Add-On Module</span>
            </div>
            <h2 className="text-4xl mb-4">
              Add AI DLP for Complete Protection
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In addition to inbound Email Security and Threat Protection, consider adding the 
              <span className="text-purple-600"> AI DLP module</span> if data security and 
              outbound protection is a key objective for your organization.
            </p>
          </div>

          {/* DLP Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {dlpFeatures.map((section, idx) => (
              <Card key={idx} className="border-2 border-purple-200 bg-white hover:border-purple-300 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="text-xl text-purple-900">{section.category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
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
            <Card className="border-2 border-purple-200 bg-white text-center hover:border-purple-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg mb-2">Prevent Data Leaks</h3>
                <p className="text-gray-600">
                  Stop sensitive data from leaving your organization through email and collaboration tools
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-white text-center hover:border-purple-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Lock className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg mb-2">Compliance Ready</h3>
                <p className="text-gray-600">
                  Meet SOC 2 and ISO 27001 requirements with automated DLP policies
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-white text-center hover:border-purple-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Eye className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg mb-2">Insider Threat Detection</h3>
                <p className="text-gray-600">
                  AI-powered behavioral analytics identify anomalous data access and exfiltration
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Box */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl mb-4">
              Unified Inbound + Outbound Email Protection
            </h3>
            <p className="text-xl text-purple-100 mb-6">
              SpamFence with AI DLP delivers comprehensive coverage: stop threats coming in, 
              prevent data leaks going out.
            </p>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Learn More About AI DLP
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}