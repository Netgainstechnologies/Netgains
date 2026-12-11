import { Code2, Plug, Webhook, Database, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function PromoIntegrations() {
  const integrations = [
    {
      icon: Code2,
      title: "REST API",
      description: "Full-featured REST API for programmatic access to all MailWizz features",
      features: ["List management", "Campaign creation", "Subscriber handling"]
    },
    {
      icon: Webhook,
      title: "Webhooks",
      description: "Real-time event notifications for opens, clicks, bounces, and unsubscribes",
      features: ["Real-time events", "Custom endpoints", "Event filtering"]
    },
    {
      icon: Plug,
      title: "Native Integrations",
      description: "Connect with popular platforms and tools directly from the dashboard",
      features: ["CRM integration", "E-commerce platforms", "Analytics tools"]
    },
    {
      icon: Database,
      title: "SMTP Support",
      description: "Send emails via SMTP for legacy systems and applications",
      features: ["Standard SMTP", "Bulk sending", "Authentication"]
    }
  ];

  const platforms = [
    "WordPress", "Shopify", "WooCommerce", "Magento",
    "Salesforce", "HubSpot", "Zapier", "Custom APIs"
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              Powerful <span className="text-orange-600">APIs & Integrations</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              MailWizz-powered APIs and webhooks for seamless integration with your existing tools and workflows
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {integrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <Card key={index} className="border-2 border-orange-100 bg-white hover:border-orange-200 transition-all hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-lg mb-2">{integration.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{integration.description}</p>
                    <ul className="space-y-1">
                      {integration.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-3 h-3 text-orange-600 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Code Example */}
          <Card className="border-2 border-orange-200 bg-white shadow-lg mb-12">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl">Send Campaign via API</h3>
                <span className="text-sm text-gray-600">MailWizz REST API</span>
              </div>
              <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm overflow-x-auto">
                <div className="text-green-400 mb-4">// Create and send campaign via MailWizz API</div>
                <div className="text-white">
                  <span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> <span className="text-yellow-300">fetch</span>(<span className="text-green-300">'https://api.m3c.promo/v1/campaigns'</span>, {'{'}<br/>
                  <span className="ml-4">method: <span className="text-green-300">'POST'</span>,</span><br/>
                  <span className="ml-4">headers: {'{'}</span><br/>
                  <span className="ml-8"><span className="text-green-300">'X-API-KEY'</span>: <span className="text-green-300">'YOUR_API_KEY'</span>,</span><br/>
                  <span className="ml-8"><span className="text-green-300">'Content-Type'</span>: <span className="text-green-300">'application/json'</span></span><br/>
                  <span className="ml-4">{'}'},</span><br/>
                  <span className="ml-4">body: <span className="text-yellow-300">JSON</span>.<span className="text-yellow-300">stringify</span>({'{'}</span><br/>
                  <span className="ml-8">name: <span className="text-green-300">'Summer Sale 2024'</span>,</span><br/>
                  <span className="ml-8">list_id: <span className="text-green-300">'xyz123'</span>,</span><br/>
                  <span className="ml-8">template_id: <span className="text-green-300">'promo-template'</span>,</span><br/>
                  <span className="ml-8">subject: <span className="text-green-300">'Get 50% Off Everything!'</span></span><br/>
                  <span className="ml-4">{'}'})</span><br/>
                  {'}'});
                </div>
                <div className="mt-4 text-gray-500">// ✓ Campaign created and queued for delivery</div>
              </div>
            </CardContent>
          </Card>

          {/* Platform Logos */}
          <div className="text-center">
            <p className="text-gray-600 mb-6">Works seamlessly with your favorite platforms</p>
            <div className="flex flex-wrap justify-center gap-4">
              {platforms.map((platform, index) => (
                <div key={index} className="bg-white border-2 border-orange-100 rounded-lg px-6 py-3 text-gray-700 hover:border-orange-200 transition-colors">
                  {platform}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}