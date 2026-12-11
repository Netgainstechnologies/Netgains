import { Button } from "../ui/button";
import { Send, CheckCircle2, Copy, Check, ArrowRight } from "lucide-react";
import { Badge } from "../ui/badge";
import { useState } from "react";
import m3cLogo from "@/assets/b5951432dea905d47fabaed739ead6d4dc34bbb0.png";

const codeExamples = {
  nodejs: `// Send transactional emails via REST API
const response = await fetch('https://api.m3c.quantum/v1/send', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    to: 'user@example.com',
    from: 'noreply@yourapp.com',
    subject: 'Welcome to our platform!',
    template: 'welcome-email',
    variables: { name: 'John' }
  })
});`,
  python: `# Send transactional emails via REST API
import requests

response = requests.post(
  'https://api.m3c.quantum/v1/send',
  headers={
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  json={
    'to': 'user@example.com',
    'from': 'noreply@yourapp.com',
    'subject': 'Welcome to our platform!',
    'template': 'welcome-email',
    'variables': { 'name': 'John' }
  }
)`,
  dotnet: `// Send transactional emails via REST API
using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization = 
  new AuthenticationHeaderValue("Bearer", "YOUR_API_KEY");

var payload = new {
  to = "user@example.com",
  from = "noreply@yourapp.com",
  subject = "Welcome to our platform!",
  template = "welcome-email",
  variables = new { name = "John" }
};

var response = await client.PostAsJsonAsync(
  "https://api.m3c.quantum/v1/send", payload
);`,
  php: `// Send transactional emails via REST API
$ch = curl_init('https://api.m3c.quantum/v1/send');

curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer YOUR_API_KEY',
    'Content-Type: application/json'
  ],
  CURLOPT_POSTFIELDS => json_encode([
    'to' => 'user@example.com',
    'from' => 'noreply@yourapp.com',
    'subject' => 'Welcome to our platform!',
    'template' => 'welcome-email',
    'variables' => ['name' => 'John']
  ])
]);

$response = curl_exec($ch);`
};

interface M3CHeroProps {
  onNavigate?: (page: string) => void;
}

export function M3CHero({ onNavigate }: M3CHeroProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<keyof typeof codeExamples>('nodejs');
  const [copied, setCopied] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sent' | 'delivered' | 'opened'>('idle');

  const handleCopy = () => {
    // Fallback copy method that works without Clipboard API permissions
    const textToCopy = codeExamples[selectedLanguage];
    const textArea = document.createElement('textarea');
    textArea.value = textToCopy;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      textArea.remove();
      setCopied(true);
      setEmailStatus('sent');
      
      setTimeout(() => {
        setEmailStatus('delivered');
        setTimeout(() => {
          setEmailStatus('opened');
          setTimeout(() => {
            setEmailStatus('idle');
          }, 2000);
        }, 1000);
      }, 800);
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      textArea.remove();
    }
  };

  return (
    <section className="relative py-12 overflow-visible" style={{ backgroundColor: '#fff7ed' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-visible">
            <div className="relative bg-white rounded-2xl p-6 shadow-2xl border overflow-visible" style={{ borderColor: '#F54900' }}>
              {/* Code Editor Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3 overflow-visible">
                {/* Language Selector Dropdown (all screen sizes) */}
                <div className="flex items-center gap-3 overflow-visible">
                  <div className="flex flex-col relative overflow-visible">
                    <label htmlFor="language-select" className="text-xs text-gray-600 mb-1">Select Language</label>
                    <select
                      id="language-select"
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value as keyof typeof codeExamples)}
                      className="w-[180px] h-9 px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 8px center',
                        backgroundSize: '16px',
                        paddingRight: '32px'
                      }}
                    >
                      <option value="nodejs">Node.js</option>
                      <option value="python">Python</option>
                      <option value="dotnet">.NET / C#</option>
                      <option value="php">PHP</option>
                    </select>
                  </div>
                  <Badge variant="outline" className="text-xs self-end mb-2">REST API</Badge>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleCopy}
                  className="flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Code
                    </>
                  )}
                </Button>
              </div>

              {/* Code Block */}
              <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre className="text-white whitespace-pre">{codeExamples[selectedLanguage]}</pre>
                <div className="mt-3 text-gray-500">// ✓ Delivered in &lt; 500ms</div>
              </div>

              {/* Email Progress Indicator */}
              {emailStatus !== 'idle' && (
                <div className="mt-4 flex items-center justify-center gap-2 p-3 rounded-lg border" style={{ backgroundColor: '#fed7aa', borderColor: '#F54900' }}>
                  <div className="flex items-center gap-6">
                    <div className={`flex items-center gap-2 transition-opacity ${emailStatus === 'sent' || emailStatus === 'delivered' || emailStatus === 'opened' ? 'opacity-100' : 'opacity-30'}`}>
                      <div className={`w-3 h-3 rounded-full ${emailStatus === 'sent' || emailStatus === 'delivered' || emailStatus === 'opened' ? '' : 'bg-gray-300'}`} style={emailStatus === 'sent' || emailStatus === 'delivered' || emailStatus === 'opened' ? { backgroundColor: '#EC8366' } : {}}></div>
                      <span className="text-sm">Sent</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className={`flex items-center gap-2 transition-opacity ${emailStatus === 'delivered' || emailStatus === 'opened' ? 'opacity-100' : 'opacity-30'}`}>
                      <div className={`w-3 h-3 rounded-full ${emailStatus === 'delivered' || emailStatus === 'opened' ? '' : 'bg-gray-300'}`} style={emailStatus === 'delivered' || emailStatus === 'opened' ? { backgroundColor: '#F54900' } : {}}></div>
                      <span className="text-sm">Delivered</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className={`flex items-center gap-2 transition-opacity ${emailStatus === 'opened' ? 'opacity-100' : 'opacity-30'}`}>
                      <div className={`w-3 h-3 rounded-full ${emailStatus === 'opened' ? '' : 'bg-gray-300'}`} style={emailStatus === 'opened' ? { backgroundColor: '#10b981' } : {}}></div>
                      <span className="text-sm">Opened</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}