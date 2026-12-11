import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';

interface PrivacyPolicyPageProps {
  onNavigate?: (page: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white flex flex-col">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Privacy Policy" }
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
              
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-8 sm:p-12 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                
                <h1 className="text-4xl sm:text-5xl mb-4">Privacy Policy</h1>
                <p className="text-xl text-gray-600 mb-8">
                  This page is currently under construction
                </p>
                
                <div className="max-w-2xl mx-auto text-left bg-white rounded-xl p-6 mb-8">
                  <p className="text-gray-700 mb-4">
                    NetGains is committed to protecting your privacy and ensuring the security of your data. 
                    Our comprehensive privacy policy will outline:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>How we collect and use your information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Data security and protection measures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Your rights and choices regarding your data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Compliance with Indian data protection laws (DPDPA)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Cookie usage and tracking policies</span>
                    </li>
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => onNavigate?.('home')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Return to Home
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate?.('contact')}
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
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