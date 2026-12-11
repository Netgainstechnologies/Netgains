import { AlertCircle, XCircle, Cog, TrendingUp, Zap } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const threats = [
  {
    icon: XCircle,
    title: "Traditional DLP creates alert fatigue",
    description: "Rule-based systems generate excessive false positives, training employees to ignore alerts and creating security blind spots"
  },
  {
    icon: Cog,
    title: "Complex policy management slows you down",
    description: "Traditional DLP requires constant manual rule updates and regex configurations that can't keep pace with evolving threats"
  },
  {
    icon: TrendingUp,
    title: "Sophisticated threats bypass legacy filters",
    description: "Attackers using compromised trusted services (Salesforce, Microsoft 365) and AI-generated content easily evade signature-based detection"
  },
  {
    icon: Zap,
    title: "Reactive detection leaves you exposed",
    description: "Traditional solutions only catch known patterns — leaving zero-day data exfiltration attempts undetected until it's too late"
  }
];

export function Problem() {
  return (
    <section className="py-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-y border-indigo-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4 mb-8">
            <AlertCircle className="w-12 h-12 text-indigo-600 shrink-0" />
            <div>
              <h2 className="text-4xl mb-4 text-gray-900">
                Why Traditional DLP Falls Short
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                Legacy DLP solutions rely on <span className="text-indigo-600">static rules and signature-based detection</span> that 
                can't adapt to modern threats. The result? Data breaches slip through, security teams drown in false positives, 
                and your organization remains vulnerable to:
              </p>
            </div>
          </div>
          
          <div className="space-y-4 mb-8">
            {threats.map((threat, index) => (
              <Card key={index} className="border-2 border-blue-200 bg-white hover:border-indigo-300 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                      <threat.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1 text-gray-900">{threat.title}</h3>
                      <p className="text-gray-600">{threat.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="bg-white border-2 border-indigo-300 rounded-lg p-6 text-center shadow-lg">
            <p className="text-xl mb-2">
              <span className="text-gray-700">You need </span>
              <span className="text-indigo-600">AI-powered behavioral detection</span>
              <span className="text-gray-700"> that adapts to new threats in real-time.</span>
            </p>
            <p className="text-2xl text-indigo-600">
              That's exactly what SpamFence AI DLP delivers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}