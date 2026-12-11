import { DollarSign, Workflow, Shield } from "lucide-react";

export function SmartHybridStats() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Save on licensing",
      description: "Assign premium seats only where needed"
    },
    {
      icon: Workflow,
      title: "Seamless integration",
      description: "Works with Microsoft 365 or Google Workspace, same domain"
    },
    {
      icon: Shield,
      title: "Unified security & compliance",
      description: "Single admin, unified DLP and policies"
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mb-3 sm:mb-4 transition-shadow duration-300 group-hover:shadow-lg" style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)' }}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110" style={{ color: '#089949' }} />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 text-gray-900">{benefit.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
          
          <div className="text-center mt-6 sm:mt-8">
            <button 
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg hover:shadow-md transition-all border text-sm sm:text-base" 
              style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }}
              onClick={() => {
                const pricingSection = document.getElementById('pricing');
                if (pricingSection) {
                  pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
              Get Your Free Savings Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}