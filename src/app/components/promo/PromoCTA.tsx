import { Button } from "../ui/button";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface PromoCTAProps {
  onNavigate?: (page: string) => void;
}

export default function PromoCTA({ onNavigate }: PromoCTAProps) {
  return (
    <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#fffbeb' }}>
      {/* Background decorative elements removed for flat design */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Start Your Free Trial Today</span>
          </div>

          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Ready to Boost Your Email Performance?
          </h2>
          
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join 500+ Indian businesses achieving better open rates, click rates, and inbox delivery with M3C.promo
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="text-white hover:opacity-90 text-lg px-8" 
              style={{ backgroundColor: '#F54900' }}
              onClick={() => onNavigate?.('contact?service=promo')}
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 bg-white font-semibold shadow-lg text-lg px-8 transition-transform duration-200 hover:scale-105 hover:bg-[#F54900] hover:text-white text-[#F54900]" 
              style={{ borderColor: '#F54900' }}
              onClick={() => onNavigate?.('contact?service=promo')}
            >
              Schedule Demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" style={{ color: '#F54900' }} />
              <span>10,000 free emails/month</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" style={{ color: '#F54900' }} />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" style={{ color: '#F54900' }} />
              <span>Setup in 5 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" style={{ color: '#F54900' }} />
              <span>Cancel anytime</span>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-gray-300">
            <p className="text-gray-700 text-lg">
              Questions? Our team is here to help. Contact us at{" "}
              <button 
                onClick={() => onNavigate?.('contact?service=promo')}
                className="underline hover:no-underline inline-block cursor-pointer bg-transparent border-0 p-0 align-baseline"
                style={{ 
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='20' viewBox='0 0 280 20'%3E%3Ctext x='0' y='15' fill='%23F54900' font-size='18' font-family='system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif' text-decoration='underline'%3Esales@netgainstechnologies.com%3C/text%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  width: '280px',
                  height: '20px',
                  textIndent: '-9999px',
                  overflow: 'hidden',
                  verticalAlign: 'baseline'
                }}
                aria-label="Contact sales team"
              >
                sales@netgainstechnologies.com
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}