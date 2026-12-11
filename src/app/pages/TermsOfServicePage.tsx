import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

interface TermsOfServicePageProps {
  onNavigate?: (page: string) => void;
}

export function TermsOfServicePage({ onNavigate }: TermsOfServicePageProps) {
  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white flex flex-col">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Terms of Service" }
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
              
              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-8 sm:p-12 text-center">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                
                <h1 className="text-4xl sm:text-5xl mb-4">Terms of Service</h1>
                <p className="text-xl text-gray-600 mb-8">
                  This page is currently under construction
                </p>
                
                <div className="max-w-2xl mx-auto text-left bg-white rounded-xl p-6 mb-8">
                  <p className="text-gray-700 mb-4">
                    Our Terms of Service will provide clear guidelines on the use of NetGains services, including:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>Service usage rights and restrictions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>Account registration and security responsibilities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>Payment terms and billing policies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>Service Level Agreements (SLA) and uptime guarantees</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>Limitation of liability and dispute resolution</span>
                    </li>
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => onNavigate?.('home')}
                    className="bg-indigo-600 hover:bg-indigo-700"
                  >
                    Return to Home
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate?.('contact')}
                    className="border-indigo-600 text-indigo-600 hover:bg-indigo-50"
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