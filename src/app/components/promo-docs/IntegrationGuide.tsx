import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Copy, Terminal } from "lucide-react";

export function IntegrationGuide() {
  return (
    <section id="integration" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Integration Examples</h2>
            <p className="text-xl text-gray-600">
              Choose your language and start integrating in minutes
            </p>
          </div>

          <Tabs defaultValue="nodejs" className="mb-12">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              <TabsTrigger value="nodejs">Node.js</TabsTrigger>
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="php">PHP</TabsTrigger>
              <TabsTrigger value="curl">cURL</TabsTrigger>
              <TabsTrigger value="wordpress">WordPress</TabsTrigger>
            </TabsList>

            <TabsContent value="nodejs">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">Node.js / JavaScript</h3>
                  </div>
                  <Button size="sm" variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Badge className="mb-2">Installation</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg">
                      <code className="text-green-400">npm install @m3c/promo-sdk</code>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Basic Usage</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`const { M3CPromo } = require('@m3c/promo-sdk');

// Initialize client
const client = new M3CPromo({
  apiKey: process.env.M3C_API_KEY,
  region: 'in'
});

// Create a campaign
async function sendCampaign() {
  try {
    const campaign = await client.campaigns.create({
      name: 'New Year Sale',
      subject: 'Start 2025 with 50% Off',
      from: {
        name: 'Your Store',
        email: 'sales@yourstore.com'
      },
      lists: ['winter-sale-subscribers'],
      content: {
        html: '<h1>Happy New Year!</h1><p>Get 50% off...</p>',
        text: 'Happy New Year! Get 50% off...'
      },
      options: {
        track_opens: true,
        track_clicks: true,
        ai_optimize: true // Enable AI optimization
      }
    });
    
    console.log('Campaign created:', campaign.id);
    console.log('AI Spam Score:', campaign.ai_analysis.spam_score);
    
    // Send immediately or schedule
    await campaign.send();
    // OR: await campaign.schedule('2025-01-01T00:00:00Z');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

sendCampaign();`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Add Subscribers</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`// Add single subscriber
await client.lists.addSubscriber('list-id', {
  email: 'user@example.com',
  first_name: 'John',
  last_name: 'Doe',
  custom_fields: {
    city: 'Mumbai',
    interest: 'electronics'
  }
});

// Bulk import subscribers
await client.lists.importSubscribers('list-id', [
  { email: 'user1@example.com', first_name: 'Alice' },
  { email: 'user2@example.com', first_name: 'Bob' },
  // ... up to 10,000 at once
]);`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="python">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">Python</h3>
                  </div>
                  <Button size="sm" variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Badge className="mb-2">Installation</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg">
                      <code className="text-green-400">pip install m3c-promo</code>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Basic Usage</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`from m3c_promo import M3CPromo
import os

# Initialize client
client = M3CPromo(
    api_key=os.environ.get('M3C_API_KEY'),
    region='in'
)

# Create and send campaign
campaign = client.campaigns.create(
    name='Summer Sale 2025',
    subject='Get Ready for Summer - 40% Off',
    from_name='Your Brand',
    from_email='marketing@yourbrand.com',
    lists=['summer-subscribers'],
    content={
        'html': '<h1>Summer Sale</h1><p>Shop now...</p>',
        'text': 'Summer Sale - Shop now and save 40%'
    },
    options={
        'track_opens': True,
        'track_clicks': True,
        'ai_optimize': True
    }
)

print(f"Campaign created: {campaign.id}")
print(f"AI Spam Score: {campaign.ai_analysis.spam_score}/10")

# Send campaign
campaign.send()

# Or schedule for later
# campaign.schedule('2025-06-01T10:00:00+05:30')`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Flask Integration</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`from flask import Flask, request, jsonify
from m3c_promo import M3CPromo

app = Flask(__name__)
client = M3CPromo(api_key=os.environ.get('M3C_API_KEY'))

@app.route('/api/subscribe', methods=['POST'])
def subscribe():
    data = request.json
    
    try:
        subscriber = client.lists.add_subscriber(
            list_id='your-list-id',
            email=data['email'],
            first_name=data.get('first_name'),
            custom_fields=data.get('custom_fields')
        )
        return jsonify({'success': True, 'id': subscriber.id})
    except Exception as e:
        return jsonify({'error': str(e)}), 400`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="php">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">PHP</h3>
                  </div>
                  <Button size="sm" variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Badge className="mb-2">Installation</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg">
                      <code className="text-green-400">composer require m3c/promo-sdk</code>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Basic Usage</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`<?php
require 'vendor/autoload.php';

use M3C\\Promo\\Client;

// Initialize client
$client = new Client([
    'api_key' => getenv('M3C_API_KEY'),
    'region' => 'in'
]);

// Create campaign
$campaign = $client->campaigns->create([
    'name' => 'Monsoon Sale',
    'subject' => 'Monsoon Specials - Up to 60% Off',
    'from' => [
        'name' => 'Your Shop',
        'email' => 'sales@yourshop.com'
    ],
    'lists' => ['monsoon-subscribers'],
    'content' => [
        'html' => '<h1>Monsoon Sale</h1><p>Great deals...</p>',
        'text' => 'Monsoon Sale - Great deals on all items'
    ],
    'options' => [
        'track_opens' => true,
        'track_clicks' => true,
        'ai_optimize' => true
    ]
]);

echo "Campaign created: " . $campaign->id . "\\n";
echo "AI Spam Score: " . $campaign->ai_analysis->spam_score . "\\n";

// Send campaign
$campaign->send();
?>`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Laravel Integration</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`// In your Laravel controller
use M3C\\Promo\\Client;

class NewsletterController extends Controller
{
    public function subscribe(Request $request)
    {
        $client = new Client(['api_key' => config('m3c.api_key')]);
        
        try {
            $subscriber = $client->lists->addSubscriber(
                config('m3c.list_id'),
                [
                    'email' => $request->email,
                    'first_name' => $request->first_name,
                    'custom_fields' => [
                        'signup_source' => 'website'
                    ]
                ]
            );
            
            return response()->json(['success' => true]);
        } catch (\\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
}`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="curl">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">REST API (cURL)</h3>
                  </div>
                  <Button size="sm" variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Badge className="mb-2">Create Campaign</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`curl -X POST https://api.m3c.promo/v1/campaigns \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Diwali Special Offer",
    "subject": "Celebrate Diwali with 50% Off",
    "from_name": "Your Brand",
    "from_email": "offers@yourbrand.com",
    "lists": ["diwali-campaign"],
    "content": {
      "html": "<h1>Happy Diwali!</h1>",
      "text": "Happy Diwali! Get 50% off"
    },
    "options": {
      "track_opens": true,
      "track_clicks": true,
      "ai_optimize": true
    }
  }'`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Add Subscriber</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`curl -X POST https://api.m3c.promo/v1/lists/LIST_ID/subscribers \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "customer@example.com",
    "first_name": "Rahul",
    "last_name": "Sharma",
    "custom_fields": {
      "city": "Delhi",
      "interest": "fashion"
    }
  }'`}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">Get Campaign Stats</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`curl -X GET https://api.m3c.promo/v1/campaigns/CAMPAIGN_ID/stats \\
  -H "Authorization: Bearer YOUR_API_KEY"`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="wordpress">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">WordPress Plugin</h3>
                  </div>
                  <Button size="sm" variant="outline">
                    Download Plugin
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="mb-2">Installation Steps</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                      <li>Download M3C.promo WordPress plugin</li>
                      <li>Upload to /wp-content/plugins/ directory</li>
                      <li>Activate plugin from WordPress admin</li>
                      <li>Enter your M3C.promo API key in settings</li>
                      <li>Configure default list and settings</li>
                    </ol>
                  </div>

                  <div>
                    <Badge className="mb-2">Shortcode Usage</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg">
                      <code className="text-green-400">[m3c_subscribe_form list="your-list-id" button_text="Subscribe Now"]</code>
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2">PHP Integration in Theme</Badge>
                    <div className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
                        <code className="text-green-400">{`<?php
// Add subscriber when user registers
add_action('user_register', 'add_to_m3c_list');

function add_to_m3c_list($user_id) {
    $user = get_userdata($user_id);
    
    $m3c = new M3C_Promo_Client();
    $m3c->add_subscriber(array(
        'list_id' => get_option('m3c_default_list'),
        'email' => $user->user_email,
        'first_name' => $user->first_name,
        'last_name' => $user->last_name
    ));
}
?>`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="p-8 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
            <div className="text-center">
              <h3 className="text-2xl mb-4">Need Help with Integration?</h3>
              <p className="text-gray-600 mb-6">
                Our developer support team is here to help you get started. Get personalized assistance with your integration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Talk to Developer Support
                </Button>
                <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                  View Full Documentation
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
