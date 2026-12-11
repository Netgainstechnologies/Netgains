import { Button } from "../ui/button";
import { BookOpen, Code, Shield, Zap } from "lucide-react";

export default function PromoHero() {
  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white pt-12 pb-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 border border-orange-200 rounded-full mb-8">
            <BookOpen className="w-4 h-4 text-orange-600" />
            <span className="text-orange-700">Developer Documentation & Integration Guide</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 max-w-4xl mx-auto">
            Build Powerful Email Campaigns with{" "}
            <span className="text-orange-600">M3C Promo</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Complete guide to integrating M3C Promo's promotional email platform into your 
            application. From API basics to advanced automation workflows.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-lg px-8">
              <Code className="w-5 h-5 mr-2" />
              Quick Start Guide
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 hover:text-orange-700 text-lg px-8"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              API Reference
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Code className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">RESTful API</h3>
              <p className="text-gray-600 text-sm">Simple integration</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">Webhooks</h3>
              <p className="text-gray-600 text-sm">Real-time events</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">Secure Auth</h3>
              <p className="text-gray-600 text-sm">API keys & OAuth</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <BookOpen className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">SDKs</h3>
              <p className="text-gray-600 text-sm">Multiple languages</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}