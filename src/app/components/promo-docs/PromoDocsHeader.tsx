import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import netgainsLogo from "@/assets/ee5b91ad1ea1e75bbf17edf62337f60ae52010de.png";

export default function PromoDocsHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src={netgainsLogo} alt="NetGains" className="h-10 w-auto" />
            <span className="text-xl text-orange-600">.promo</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#overview" className="text-gray-600 hover:text-orange-600 transition-colors">
              Overview
            </a>
            <a href="#api" className="text-gray-600 hover:text-orange-600 transition-colors">
              API Docs
            </a>
            <a href="#features" className="text-gray-600 hover:text-orange-600 transition-colors">
              Features
            </a>
            <a href="#use-cases" className="text-gray-600 hover:text-orange-600 transition-colors">
              Use Cases
            </a>
            <a href="#integration" className="text-gray-600 hover:text-orange-600 transition-colors">
              Integration
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button className="bg-orange-500 hover:bg-orange-600">
              Get Started
            </Button>
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}