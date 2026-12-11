import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Home, Search, ArrowLeft, Mail, Phone } from "lucide-react";

interface NotFoundPageProps {
  onNavigate: (page: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <Card className="border-2 border-gray-200 shadow-xl">
          <CardContent className="pt-12 pb-12 px-6 sm:px-12 text-center">
            {/* 404 Error Code */}
            <div className="mb-8">
              <h1 className="text-8xl sm:text-9xl font-bold text-[#0060b4] mb-2">404</h1>
              <div className="h-1 w-24 bg-[#0060b4] mx-auto mb-4"></div>
            </div>

            {/* Error Message */}
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Sorry, we couldn't find the page you're looking for. The URL may be incorrect or the page may have been moved.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg"
                className="bg-[#0060b4] hover:shadow-lg text-base px-6"
                onClick={() => onNavigate('home')}
              >
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-[#0060b4] text-[#0060b4] hover:shadow-md text-base px-6"
                onClick={() => onNavigate('solutions')}
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Services
              </Button>
            </div>

            {/* Quick Links */}
            <div className="border-t border-gray-200 pt-8">
              <p className="text-sm font-semibold text-gray-700 mb-4">Popular Pages</p>
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <button
                  onClick={() => onNavigate('service/microsoft365')}
                  className="text-sm text-[#0060b4] hover:underline"
                >
                  Microsoft 365
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => onNavigate('service/google-workspace')}
                  className="text-sm text-[#0060b4] hover:underline"
                >
                  Google Workspace
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => onNavigate('service/spamfence')}
                  className="text-sm text-[#0060b4] hover:underline"
                >
                  SpamFence
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-sm text-[#0060b4] hover:underline"
                >
                  Contact Us
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-sm text-[#0060b4] hover:underline"
                >
                  About Us
                </button>
              </div>

              {/* Contact Options */}
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-sm text-gray-700 mb-4">
                  <span className="font-semibold">Need help?</span> Our team is here to assist you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
                  <div className="flex items-center justify-center gap-2 text-gray-700">
                    <Phone className="w-4 h-4 text-[#0060b4]" />
                    <span>+91-22-48966000</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-700">
                    <Mail className="w-4 h-4 text-[#0060b4]" />
                    <span className="text-xs sm:text-sm">sales@netgainstechnologies.com</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* NetGains Branding */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} NetGains Technologies. Enterprise Email & Cloud Solutions.
          </p>
        </div>
      </div>
    </div>
  );
}
