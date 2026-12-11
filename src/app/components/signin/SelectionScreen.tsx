import { Headphones, Users, ArrowRight } from 'lucide-react';
import { BrandBlock } from './BrandBlock';
import { SelectionCard } from './SelectionCard';

interface SelectionScreenProps {
  onContactTeam: () => void;
  onSignInPortal: () => void;
  onRegisterPartner: () => void;
  onViewPartnerProgram?: () => void;
}

export function SelectionScreen({ 
  onContactTeam, 
  onSignInPortal,
  onRegisterPartner,
  onViewPartnerProgram
}: SelectionScreenProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative blurred blobs - hide on mobile for performance */}
      <div className="hidden sm:block absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20" />
      <div className="hidden sm:block absolute bottom-10 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20" />
      
      {/* Content - starts immediately below fixed header */}
      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-[76px] sm:pt-[88px] pb-12">
        {/* Brand and heading */}
        <div className="text-center mb-6 sm:mb-9">
          <div className="flex justify-center mb-3 sm:mb-4">
            <BrandBlock />
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 sm:mb-2.5 px-2">
            How would you like to get started?
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
            Choose the option that best describes your needs
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {/* Card 1 - I Need Services */}
          <SelectionCard
            icon={Headphones}
            title="I Need Services"
            description="Looking for expert IT solutions and support for your business? Let's discuss your needs."
            features={[
              'Personalized consultation',
              'Custom service packages',
              'Dedicated support team'
            ]}
            primaryButton={{
              text: 'Contact Our Team',
              icon: ArrowRight,
              onClick: onContactTeam
            }}
          />

          {/* Card 2 - I Want to Partner */}
          <SelectionCard
            icon={Users}
            title="I Want to Partner"
            description="Join our partner network and grow your business with attractive commissions and dedicated support."
            features={[
              'Attractive commission structure',
              'Dedicated partner portal',
              'Marketing & training resources'
            ]}
            primaryButton={{
              text: 'Sign In to Portal',
              onClick: onSignInPortal
            }}
            secondaryButton={{
              text: 'Register as Partner',
              onClick: onRegisterPartner
            }}
            tertiaryButton={{
              text: 'Learn More About Partnership',
              onClick: onViewPartnerProgram || (() => {})
            }}
            badge="PARTNER"
            highlighted
          />
        </div>
      </div>
    </div>
  );
}
