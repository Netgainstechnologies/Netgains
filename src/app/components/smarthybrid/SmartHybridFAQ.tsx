import { Badge } from "../ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

interface SmartHybridFAQProps {
  onNavigate?: (page: string) => void;
}

export const smartHybridFaqs = [
  {
    question: "Does my domain split?",
    answer: "No — same domain. SmartHybrid routes mail and maintains unified identity. All users send and receive from @yourcompany.com regardless of which platform they're on."
  },
  {
    question: "Will users notice differences?",
    answer: "Power users keep full Microsoft 365 or Google Workspace experience with all advanced features. Standard users use OfficeConnect with custom webmail, IMAP, and Outlook support. The email experience remains professional for everyone."
  },
  {
    question: "How long does deployment take?",
    answer: "Typical staged rollouts can be completed in 2–5 business days. We migrate in phases to ensure zero downtime and minimal disruption to your team."
  },
  {
    question: "What about data residency?",
    answer: "OfficeConnect servers are hosted in India, ensuring compliance with local data protection regulations including DPDPA. Your data stays in-country with full sovereignty controls."
  },
  {
    question: "How does pricing work?",
    answer: "Customized per tenant based on your premium vs standard seat ratio. Use our savings calculator for a quick estimate, or book a demo for a detailed quote based on your specific requirements."
  },
  {
    question: "Can I change the seat allocation later?",
    answer: "Yes! One of SmartHybrid's key benefits is flexibility. You can scale premium seats up or down as roles change, without needing to reprovision everyone."
  },
  {
    question: "What happens to shared resources like calendars?",
    answer: "Shared calendars, contacts, and resources work seamlessly across both platforms. Our hybrid routing ensures everyone can see availability and schedule meetings regardless of which platform they're on."
  },
  {
    question: "Is support included?",
    answer: "Yes. 24×7 support via phone, email, and ticket system is included for all users. Our India-based support team understands local business needs and time zones."
  }
];

export function SmartHybridFAQ({ onNavigate }: SmartHybridFAQProps) {

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Frequently Asked Questions
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Common <span style={{ color: '#089949' }}>questions</span> about SmartHybrid
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about hybrid email deployment
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {smartHybridFaqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="bg-white border-2 border-gray-200 rounded-xl px-6 hover:shadow-md transition-all"
                style={{ '--hover-border-color': '#089949' } as React.CSSProperties}
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg text-gray-900">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center rounded-2xl p-8 border-2" style={{ backgroundColor: 'rgba(8, 153, 73, 0.05)', borderColor: '#089949' }}>
            <h3 className="text-2xl mb-4 text-gray-900">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you understand how SmartHybrid can work for your organization
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="px-6 py-3 text-white rounded-lg hover:shadow-lg transition-all" 
                style={{ backgroundColor: '#089949' }}
                onClick={() => onNavigate?.('contact?service=smarthybrid')}
              >
                Book a Demo Call
              </button>
              <a 
                href="tel:+912248966000" 
                className="px-6 py-3 bg-white rounded-lg hover:shadow-md transition-all border-2 inline-block text-center" 
                style={{ color: '#089949', borderColor: '#089949' }}
              >
                Call +91 22 48966000
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
