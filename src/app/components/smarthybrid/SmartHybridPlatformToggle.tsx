import { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { CheckCircle2, Mail, Users, Calendar } from "lucide-react";

interface SmartHybridPlatformToggleProps {
  onNavigate?: (page: string) => void;
}

export function SmartHybridPlatformToggle({ onNavigate }: SmartHybridPlatformToggleProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<'microsoft' | 'google'>('microsoft');

  const platforms = {
    microsoft: {
      name: "OfficeConnect + Microsoft 365",
      tagline: "Best for Outlook-first organizations",
      color: "blue",
      benefits: [
        {
          icon: Mail,
          title: "Native Outlook experience",
          description: "Power users get full Exchange-level features and seamless Outlook integration"
        },
        {
          icon: Users,
          title: "Teams collaboration",
          description: "Premium users access Microsoft Teams while standard users use OfficeConnect chat"
        },
        {
          icon: Calendar,
          title: "Advanced scheduling",
          description: "Bookings and scheduling tools for executives, basic calendar for everyone else"
        }
      ]
    },
    google: {
      name: "OfficeConnect + Google Workspace",
      tagline: "Best for collaboration-first teams",
      color: "red",
      benefits: [
        {
          icon: Mail,
          title: "Gmail power features",
          description: "Power users get advanced Gmail with Smart Compose and priority inbox"
        },
        {
          icon: Users,
          title: "Google Meet & Chat",
          description: "Premium users access Meet and Chat while standard users use OfficeConnect video"
        },
        {
          icon: Calendar,
          title: "Google Calendar integration",
          description: "Advanced appointment slots and working hours for power users"
        }
      ]
    }
  };

  const current = platforms[selectedPlatform];
  const colorClasses = {
    blue: {
      solid: "#0060b4",
      badge: { backgroundColor: 'rgba(0, 96, 180, 0.1)', color: '#0060b4', borderColor: 'rgba(0, 96, 180, 0.3)' },
      button: "#0060b4",
      cardBorder: "#DCE6F1"
    },
    red: {
      solid: "#0060b4",
      badge: { backgroundColor: 'rgba(0, 96, 180, 0.1)', color: '#0060b4', borderColor: 'rgba(0, 96, 180, 0.3)' },
      button: "#0060b4",
      cardBorder: "#DCE6F1"
    }
  };

  const colors = colorClasses[current.color as keyof typeof colorClasses];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      <div className="absolute bottom-40 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(228, 37, 39, 0.1)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Platform Variants
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Pick your <span style={{ color: '#089949' }}>Hybrid</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your hybrid flavor based on what your power users rely on
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white rounded-lg shadow-lg border-2 border-gray-200 p-2 gap-2">
              <button
                onClick={() => setSelectedPlatform('microsoft')}
                className={`px-8 py-4 rounded-lg transition-all duration-300 ${
                  selectedPlatform === 'microsoft'
                    ? 'text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
                style={selectedPlatform === 'microsoft' ? { backgroundColor: '#0060b4' } : {}}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: selectedPlatform === 'microsoft' ? 'white' : '#0060b4' }} />
                  <span>Microsoft 365</span>
                </div>
              </button>
              <button
                onClick={() => setSelectedPlatform('google')}
                className={`px-8 py-4 rounded-lg transition-all duration-300 ${
                  selectedPlatform === 'google'
                    ? 'text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
                style={selectedPlatform === 'google' ? { backgroundColor: '#089949' } : {}}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: selectedPlatform === 'google' ? 'white' : '#089949' }} />
                  <span>Google Workspace</span>
                </div>
              </button>
            </div>
          </div>

          {/* Content area */}
          <div className="mb-8">
            <div className={`rounded-2xl p-8 text-white shadow-2xl mb-8`} style={{ backgroundColor: selectedPlatform === 'google' ? '#089949' : '#0060b4' }}>
              <h3 className="text-3xl mb-2">{current.name}</h3>
              <p className="text-lg opacity-90">{current.tagline}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {current.benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className={`p-6 border-2 hover:shadow-xl transition-all duration-300`} style={{ borderColor: selectedPlatform === 'google' ? '#089949' : '#DCE6F1' }}>
                    <div className={`w-12 h-12 flex items-center justify-center rounded-xl shadow-lg mb-4`} style={{ backgroundColor: selectedPlatform === 'google' ? '#089949' : '#0060b4' }}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg mb-2 text-gray-900">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-white hover:shadow-lg" 
              style={{ backgroundColor: selectedPlatform === 'google' ? '#089949' : '#0060b4' }}
              onClick={() => onNavigate?.('contact?service=smarthybrid')}
            >
              Request Demo — {selectedPlatform === 'microsoft' ? 'Microsoft' : 'Google'} Hybrid
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gray-300 hover:bg-gray-50 hover:text-[#0060b4]"
              onClick={() => {
                const comparisonSection = document.getElementById('comparison');
                if (comparisonSection) {
                  comparisonSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Compare SmartHybrid with others
            </Button>
          </div>

          {/* Tooltip info */}
          <div className="mt-8 bg-gray-50 rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              <span className="text-gray-900">💡 Not sure which to choose?</span> Select Microsoft 365 if your power users 
              rely heavily on Outlook/Teams. Choose Google Workspace if collaboration apps (Gmail, Drive, Meet) are core 
              to your operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}