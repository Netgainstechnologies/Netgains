import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Code, Lock, Zap, Mail } from "lucide-react";

export function APIReference() {
  return (
    <section id="api" className="py-8 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">API Reference</h2>
            <p className="text-xl text-gray-600">
              Complete API documentation for M3C.promo platform
            </p>
          </div>

          <Tabs defaultValue="authentication" className="mb-12">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="authentication">Authentication</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="lists">Lists</TabsTrigger>
              <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            </TabsList>

            <TabsContent value="authentication">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="w-6 h-6 text-orange-600" />
                  <h3 className="text-2xl">Authentication</h3>
                </div>
                
                <p className="text-gray-600 mb-6">
                  M3C.promo uses API keys to authenticate requests. Include your API key in the Authorization header.
                </p>

                <div className="bg-gray-900 text-white p-4 rounded-lg mb-6 overflow-x-auto">
                  <code className="text-sm">
                    curl https://api.m3c.promo/v1/campaigns \<br />
                    &nbsp;&nbsp;-H "Authorization: Bearer your_api_key_here" \<br />
                    &nbsp;&nbsp;-H "Content-Type: application/json"
                  </code>
                </div>

                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="mb-2">API Key Location</h4>
                    <p className="text-gray-600 text-sm">
                      Find your API key in Dashboard → Settings → API Keys. Keep it secure and never share publicly.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="mb-2">Rate Limits</h4>
                    <p className="text-gray-600 text-sm">
                      Free tier: 100 requests/minute. Pro tier: 1000 requests/minute. Enterprise: Custom limits.
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="campaigns">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Mail className="w-6 h-6 text-orange-600" />
                  <h3 className="text-2xl">Campaign Management</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <Badge className="bg-green-100 text-green-700 border-green-200 mb-2">POST</Badge>
                    <h4 className="text-lg mb-2">/v1/campaigns</h4>
                    <p className="text-gray-600 mb-4">Create a new promotional campaign</p>
                    
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto text-sm">
                      <code className="text-green-400">
{`{
  "name": "Summer Sale 2025",
  "subject": "Get 50% Off This Weekend",
  "from_name": "Your Brand",
  "from_email": "marketing@yourdomain.com",
  "reply_to": "support@yourdomain.com",
  "lists": ["list-id-1", "list-id-2"],
  "template_id": "template-123",
  "content": {
    "html": "<html>...</html>",
    "text": "Plain text version"
  },
  "schedule": {
    "send_at": "2025-06-15T10:00:00Z",
    "timezone": "Asia/Kolkata"
  },
  "options": {
    "track_opens": true,
    "track_clicks": true,
    "ai_optimize": true
  }
}`}
                      </code>
                    </div>
                  </div>

                  <div>
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-2">GET</Badge>
                    <h4 className="text-lg mb-2">/v1/campaigns/:id</h4>
                    <p className="text-gray-600">Retrieve campaign details and statistics</p>
                  </div>

                  <div>
                    <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 mb-2">PUT</Badge>
                    <h4 className="text-lg mb-2">/v1/campaigns/:id</h4>
                    <p className="text-gray-600">Update campaign (only before sending)</p>
                  </div>

                  <div>
                    <Badge className="bg-red-100 text-red-700 border-red-200 mb-2">DELETE</Badge>
                    <h4 className="text-lg mb-2">/v1/campaigns/:id</h4>
                    <p className="text-gray-600">Delete a draft campaign</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="lists">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Code className="w-6 h-6 text-orange-600" />
                  <h3 className="text-2xl">Subscriber Lists</h3>
                </div>

                <p className="text-gray-600 mb-6">
                  Manage your subscriber lists and segments. Add, remove, or update subscribers programmatically.
                </p>

                <div className="space-y-6">
                  <div>
                    <Badge className="bg-green-100 text-green-700 border-green-200 mb-2">POST</Badge>
                    <h4 className="text-lg mb-2">/v1/lists</h4>
                    <p className="text-gray-600 mb-4">Create a new subscriber list</p>
                    
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto text-sm">
                      <code className="text-green-400">
{`{
  "name": "Summer Campaign Subscribers",
  "description": "Users interested in summer products",
  "default_from": {
    "name": "Your Brand",
    "email": "marketing@yourdomain.com"
  },
  "custom_fields": [
    {
      "name": "first_name",
      "type": "string",
      "required": true
    },
    {
      "name": "preference",
      "type": "select",
      "options": ["electronics", "fashion", "home"]
    }
  ]
}`}
                      </code>
                    </div>
                  </div>

                  <div>
                    <Badge className="bg-green-100 text-green-700 border-green-200 mb-2">POST</Badge>
                    <h4 className="text-lg mb-2">/v1/lists/:id/subscribers</h4>
                    <p className="text-gray-600">Add subscribers to a list (supports bulk import)</p>
                  </div>

                  <div>
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-2">GET</Badge>
                    <h4 className="text-lg mb-2">/v1/lists/:id/subscribers</h4>
                    <p className="text-gray-600">Retrieve all subscribers in a list with pagination</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="webhooks">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="w-6 h-6 text-orange-600" />
                  <h3 className="text-2xl">Webhooks</h3>
                </div>

                <p className="text-gray-600 mb-6">
                  Receive real-time notifications about email events. Set up webhooks to track opens, clicks, bounces, and more.
                </p>

                <div className="space-y-4 mb-6">
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 className="mb-2">Available Events</h4>
                    <div className="grid md:grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">campaign.sent</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">email.delivered</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">email.opened</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">email.clicked</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">email.bounced</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">subscriber.unsubscribed</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">subscriber.complained</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">email.failed</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto text-sm">
                  <p className="text-gray-400 mb-2">// Example webhook payload for email.opened event</p>
                  <code className="text-green-400">
{`{
  "event": "email.opened",
  "timestamp": "2025-06-15T10:30:45Z",
  "campaign_id": "camp_123456",
  "subscriber_id": "sub_789012",
  "email": "user@example.com",
  "metadata": {
    "ip_address": "203.0.113.0",
    "user_agent": "Mozilla/5.0...",
    "location": {
      "country": "IN",
      "city": "Mumbai"
    }
  }
}`}
                  </code>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}