import { Card, CardContent } from "../ui/card";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
            Trusted by Security-First Organizations
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-indigo-300 bg-white shadow-xl hover:shadow-2xl transition-shadow duration-150">
            <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 px-5 sm:px-6 md:px-8">
              <Quote className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600 mb-5 sm:mb-6" />
              
              <p className="text-lg sm:text-xl md:text-2xl text-gray-900 mb-6 sm:mb-8 leading-relaxed">
                "SpamFence AI DLP stopped a potential data breach before it happened. 
                An employee was about to send a spreadsheet containing customer PII to a personal email account. 
                The system blocked it instantly and alerted our security team."
              </p>
              
              <div className="border-t-2 border-indigo-200 pt-5 sm:pt-6">
                <div className="text-base sm:text-lg md:text-xl text-gray-900 font-medium">CISO</div>
                <div className="text-sm sm:text-base md:text-lg text-gray-600">Healthcare Technology Company</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}