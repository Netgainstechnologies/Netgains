import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Book, Code, Zap, Shield, FileText } from "lucide-react";

export default function PromoDocsHero() {
  return (
    <section className="bg-gradient-to-b from-orange-50/80 via-orange-50/40 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <Badge className="mb-6 bg-orange-100 text-orange-600 border-orange-200 hover:bg-orange-100 inline-flex items-center gap-2 px-4 py-2">
            <Book className="w-4 h-4" />
            Developer Documentation & Integration Guide
          </Badge>
          
          <h1 className="text-5xl md:text-6xl mb-6">
            Build Powerful Email Campaigns with
            <span className="block text-orange-600">M3C.promo Platform</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Complete guide to integrating M3C.promo's promotional email platform into your application. 
            From API basics to advanced automation workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-lg px-8">
              <Code className="w-5 h-5 mr-2" />
              Quick Start Guide
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-orange-300 text-orange-600 hover:bg-orange-50 text-lg px-8">
              <FileText className="w-5 h-5 mr-2" />
              API Reference
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <Code className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">RESTful API</div>
              <div className="text-gray-500 text-sm">Simple integration</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <Zap className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">Webhooks</div>
              <div className="text-gray-500 text-sm">Real-time events</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <Shield className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">Secure Auth</div>
              <div className="text-gray-500 text-sm">API keys & OAuth</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <Book className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">SDKs</div>
              <div className="text-gray-500 text-sm">Multiple languages</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}