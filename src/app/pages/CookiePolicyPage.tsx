import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';

interface CookiePolicyPageProps {
  onNavigate?: (page: string) => void;
}

export function CookiePolicyPage({ onNavigate }: CookiePolicyPageProps) {
  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white flex flex-col">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Cookie Policy" }
          ]}
          onNavigate={onNavigate}
        />
        
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-4xl mx-auto">
              <Button
                variant="ghost"
                onClick={() => onNavigate?.('home')}
                className="mb-8"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              
              <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-8 sm:p-12 text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                
                <h1 className="text-4xl sm:text-5xl mb-4">Cookie Policy</h1>
                <p className="text-xl text-gray-600 mb-8">
                  This page is currently under construction
                </p>
                
                <div className="max-w-2xl mx-auto text-left bg-white rounded-xl p-6 mb-8">
                  <p className="text-gray-700 mb-4">
                    Our Cookie Policy will explain how we use cookies and similar technologies to enhance your experience:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Types of cookies we use (essential, functional, analytics)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>How cookies improve your browsing experience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Third-party cookies and analytics tools</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>How to manage and disable cookies in your browser</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Cookie consent and user preferences</span>
                    </li>
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => onNavigate?.('home')}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Return to Home
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate?.('contact')}
                    className="border-purple-600 text-purple-600 hover:bg-purple-50"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer onNavigate={onNavigate} />
      </div>
    </MobileScrollWrapper>
  );
}