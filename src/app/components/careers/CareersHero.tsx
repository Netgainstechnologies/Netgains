import { Button } from "../ui/button";
import { Star, Users, Send } from "lucide-react";
import { Badge } from "../ui/badge";

export function CareersHero() {
  const scrollToApply = () => {
    const applySection = document.getElementById('apply-for-role');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative bg-orange-50 py-8 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl mx-auto mb-8 text-center">
            <Badge className="mb-6 bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-100 mx-auto">
              <Star className="w-4 h-4 mr-2" />
              An Inspiration for Every New Joinee
            </Badge>
            
            <h1 className="text-4xl md:text-5xl mb-6">
              People Who Helped Build
              <span className="block text-orange-600">NetGains Technologies Pvt. Ltd.</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              NetGains Technologies has been shaped by individuals who put in extraordinary effort, 
              embraced learning, and grew into strong professionals. Their dedication, hard work, and 
              commitment to excellence are the true reasons for their growth and for the company's progress.
              <br /><br />
              I enabled the environment — they built the success through dedication.
              <br /><br />
              It is their ownership, discipline, and continuous learning that helped create the NetGains you see today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center">
              <Button 
                size="lg" 
                className="bg-orange-600 hover:bg-orange-700 text-lg px-8"
                onClick={() => scrollToApply()}
              >
                <Send className="w-5 h-5 mr-2" />
                Apply Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white transition-colors text-lg px-8"
                onClick={() => {
                  const contributorsSection = document.querySelector('[data-contributors]');
                  if (contributorsSection) {
                    contributorsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                <Users className="w-5 h-5 mr-2" />
                View Contributors
              </Button>
            </div>

            <div className="bg-orange-50 border border-orange-300 rounded-lg p-6 text-left">
              <p className="text-gray-700">
                <strong className="text-orange-700">Note:</strong> All LinkedIn links are included so new joiners can verify and 
                learn from their real career journeys. Profile details like photos, titles, and current employers 
                can be viewed by opening the links.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}