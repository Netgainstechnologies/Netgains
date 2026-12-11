import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle2, Copy } from "lucide-react";
import { Button } from "../ui/button";

export function QuickStart() {
  const codeExample = `// Install the M3C.promo SDK
npm install @m3c/promo-sdk

// Initialize the client
import { M3CPromo } from '@m3c/promo-sdk';

const client = new M3CPromo({
  apiKey: 'your_api_key_here',
  region: 'in' // India region
});

// Send a promotional campaign
const campaign = await client.campaigns.create({
  name: 'Summer Sale 2025',
  subject: 'Exclusive 50% Off This Weekend',
  from: {
    name: 'Your Brand',
    email: 'marketing@yourdomain.com'
  },
  lists: ['summer-subscribers'],
  template: 'summer-sale-template',
  schedule: {
    sendAt: '2025-06-15T10:00:00Z'
  }
});

console.log('Campaign created:', campaign.id);`;

  return (
    <section id="overview" className="py-8 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Quick Start Guide</h2>
            <p className="text-xl text-gray-600">
              Get up and running with M3C.promo in less than 5 minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 border-orange-200">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-orange-600">1</span>
                </div>
                <div>
                  <h3 className="text-xl mb-2">Create Account & Get API Key</h3>
                  <p className="text-gray-600 mb-4">
                    Sign up for M3C.promo and generate your API key from the dashboard. 
                    Free tier includes 10,000 emails/month.
                  </p>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    No credit card required
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-orange-200">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-orange-600">2</span>
                </div>
                <div>
                  <h3 className="text-xl mb-2">Verify Your Domain</h3>
                  <p className="text-gray-600 mb-4">
                    Add DNS records (SPF, DKIM, DMARC) to verify your sending domain. 
                    This ensures maximum deliverability.
                  </p>
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                    Takes ~5 minutes
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-orange-200">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-orange-600">3</span>
                </div>
                <div>
                  <h3 className="text-xl mb-2">Install SDK or Use API</h3>
                  <p className="text-gray-600 mb-4">
                    Choose your preferred integration method. Use our SDK for quick setup 
                    or direct REST API for maximum flexibility.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline">Node.js</Badge>
                    <Badge variant="outline">Python</Badge>
                    <Badge variant="outline">PHP</Badge>
                    <Badge variant="outline">REST API</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-orange-200">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 rounded-full p-2 flex-shrink-0">
                  <span className="text-orange-600">4</span>
                </div>
                <div>
                  <h3 className="text-xl mb-2">Send Your First Campaign</h3>
                  <p className="text-gray-600 mb-4">
                    Create your first promotional campaign with AI-powered spam scoring 
                    and subject line optimization.
                  </p>
                  <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                    AI-assisted
                  </Badge>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-gray-900 text-white border-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl">Sample Code</h3>
              <Button size="sm" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                <Copy className="w-4 h-4 mr-2" />
                Copy Code
              </Button>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-green-400">{codeExample}</code>
            </pre>
          </Card>
        </div>
      </div>
    </section>
  );
}