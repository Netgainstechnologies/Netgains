import { Button } from "../ui/button";
import { ArrowRight, Send } from "lucide-react";

export function CareersCTA() {
  const scrollToApply = () => {
    const applySection = document.getElementById('apply-for-role');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-8 bg-orange-600" data-careers-cta>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-orange-50 mb-8">
            Join NetGains Technologies and become part of a team that values growth, 
            learning, and excellence. Your success story could inspire the next generation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8"
              onClick={scrollToApply}
            >
              <Send className="w-5 h-5 mr-2" />
              Apply Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white bg-white text-gray-900 font-semibold shadow-lg text-lg px-8 transition-transform duration-200 hover:scale-105"
              onClick={() => {
                const contributorsSection = document.querySelector('[data-contributors]');
                if (contributorsSection) {
                  contributorsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Learn More
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}