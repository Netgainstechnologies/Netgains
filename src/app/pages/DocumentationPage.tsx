import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { ArrowLeft, Book, Code, FileText, Zap } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';

interface DocumentationPageProps {
  onNavigate?: (page: string) => void;
}

export function DocumentationPage({ onNavigate }: DocumentationPageProps) {
  const docCategories = [
    {
      title: "Getting Started",
      icon: Book,
      color: "blue",
      description: "Quick start guides and tutorials for all NetGains products"
    },
    {
      title: "API Reference",
      icon: Code,
      color: "green",
      description: "Complete API documentation for M3C Quantum and other services"
    },
    {
      title: "Integration Guides",
      icon: Zap,
      color: "orange",
      description: "Step-by-step integration guides for popular platforms"
    },
    {
      title: "Best Practices",
      icon: FileText,
      color: "purple",
      description: "Security, compliance, and optimization recommendations"
    }
  ];

  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white flex flex-col">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Documentation" }
          ]}
          onNavigate={onNavigate}
        />
        
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl mb-4">Documentation</h1>
                <p className="text-xl text-gray-600">
                  This comprehensive documentation hub is currently under construction
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {docCategories.map((category) => {
                  const Icon = category.icon;
                  const colorClasses = {
                    blue: "bg-blue-50 border-blue-200 text-blue-600",
                    green: "bg-green-50 border-green-200 text-green-600",
                    orange: "bg-orange-50 border-orange-200 text-orange-600",
                    purple: "bg-purple-50 border-purple-200 text-purple-600"
                  };
                  
                  return (
                    <Card key={category.title} className={`border-2 ${colorClasses[category.color as keyof typeof colorClasses].split(' ').slice(1).join(' ')}`}>
                      <CardContent className="pt-6">
                        <div className={`w-12 h-12 rounded-lg ${colorClasses[category.color as keyof typeof colorClasses].split(' ')[0]} flex items-center justify-center mb-4`}>
                          <Icon className={`w-6 h-6 ${colorClasses[category.color as keyof typeof colorClasses].split(' ')[2]}`} />
                        </div>
                        <h3 className="text-xl mb-2">{category.title}</h3>
                        <p className="text-gray-600">{category.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              
              <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-8 text-center">
                <p className="text-gray-700 mb-6">
                  Our complete documentation will include detailed guides, code examples, and best practices for all NetGains products and services.
                </p>
                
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
                    Contact Support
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