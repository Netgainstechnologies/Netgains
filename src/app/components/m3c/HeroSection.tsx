import { Button } from "../ui/button";
import { Send, CheckCircle2 } from "lucide-react";
import { Badge } from "../ui/badge";
import m3cLogo from "@/assets/c481af9ff5b1021716645dd0e1fd7b8920bb4e79.png";

interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100/30 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge className="bg-white text-orange-600 border-orange-200 hover:bg-white shadow-sm px-3 py-1.5">
                  <Send className="w-4 h-4 mr-2" />
                  Enterprise Transactional Email Platform
                </Badge>
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100 px-3 py-1.5">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  DPDPA-Ready
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
                Reliable Transactional Email Delivery
                <br />
                <span className="text-orange-600">At Scale</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl leading-relaxed">
                M3C.quantum delivers your transactional emails with consistent 99.99% uptime SLA backed, real-time webhook updates, and powerful APIs. Built for developers who need speed, reliability, and control.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 h-auto" onClick={() => onNavigate?.("contact?service=m3c")}>
                  Get Started 
                </Button>
                {/* <Button size="lg" variant="outline" className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900 px-6 py-3 h-auto" onClick={() => onNavigate?.("docs")}>
                  Read API Docs
                </Button> */}
              </div>
            </div>
            
            {/* Right Side - Logo Card */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 w-full max-w-sm">
                <img src={m3cLogo} alt="M3C Quantum" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}