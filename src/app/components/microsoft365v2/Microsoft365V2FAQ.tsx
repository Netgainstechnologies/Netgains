import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

interface Microsoft365V2FAQProps {
  onNavigate?: (page: string) => void;
}

export const microsoft365Faqs = [
  {
    question: "Why should I buy Microsoft 365 from NetGains instead of directly from Microsoft?",
    answer: "Microsoft 365 costs the same regardless of where you buy. But when you buy direct from Microsoft, you get basic online support with 24-48 hour response times. With NetGains, you get 24/7 phone support in Hindi & English, free migration, dedicated account manager, and SpamFence security integration — all at no extra cost."
  },
  {
    question: "How long does migration from Gmail/Google Workspace take?",
    answer: "Most migrations complete in 5-7 days. We follow a proven process: Day 1 (discovery), Day 2-3 (setup), Day 4-5 (data migration), Day 6-7 (user onboarding). For urgent migrations, we can complete everything over a weekend. Zero downtime guaranteed."
  },
  {
    question: "Will I lose any emails during migration?",
    answer: "No. We guarantee zero data loss. Our migration process includes multiple verification steps to ensure every email, attachment, contact, and calendar entry is transferred. We also maintain your original email system as backup for 30 days post-migration."
  },
  {
    question: "What happens if I have issues after migration?",
    answer: "Every migration includes 90 days of dedicated post-migration support. Call us anytime — day or night — and our engineers will help. Most issues are resolved in under 30 minutes."
  },
  {
    question: "Can I mix different Microsoft 365 plans for different users?",
    answer: "Yes! You can assign different plans to different users based on their needs. For example, executives can get Business Premium (advanced security) while staff gets Business Basic (web apps only). We help you optimize licensing costs."
  },
  {
    question: "What's the difference between Business Standard and Business Premium?",
    answer: "Business Standard includes desktop Office apps, Outlook, Teams, and 1TB storage. Business Premium adds advanced security: threat protection, mobile device management (MDM), Azure Information Protection, and conditional access policies. Choose Premium if you handle sensitive data or need mobile device security."
  },
  {
    question: "Do you provide training for our team?",
    answer: "Yes, free training is included. We conduct live training sessions (in-person or virtual) covering Outlook, Teams, OneDrive, and SharePoint. We also provide video tutorials and quick reference guides. Additional advanced training available at extra cost."
  },
  {
    question: "Can we try Microsoft 365 before committing?",
    answer: "Absolutely! We provide a 30-day free trial with full functionality. We'll migrate a test group of users so you can evaluate everything before committing. No credit card required for trial."
  },
  {
    question: "What if we need to add or remove users later?",
    answer: "You can add or remove users anytime. On annual plans, new users are prorated. Removed users' data is archived for 90 days. Just email your account manager or call support — changes are implemented within 2 hours during business hours."
  },
  {
    question: "Is SpamFence security really necessary? Microsoft 365 has built-in security.",
    answer: "Microsoft's Exchange Online Protection (EOP) catches about 70% of spam and threats. SpamFence catches 99.9% including zero-day threats, ransomware, and sophisticated phishing. For most businesses, SpamFence pays for itself by preventing just one successful attack."
  },
  {
    question: "What payment terms do you offer?",
    answer: "We offer monthly and annual billing. Annual plans save 14% (equivalent to 2 months free). For businesses with 50+ users, we offer quarterly payment terms. We accept bank transfer, credit card, and for established businesses, we can provide 30-day payment terms."
  },
  {
    question: "What happens to our data if we decide to leave Microsoft 365?",
    answer: "Your data is always yours. We provide free export of all emails, contacts, calendars, and OneDrive files in standard formats. We also assist with migration to your new platform. No lock-in, no data hostage situations."
  }
];

export function Microsoft365V2FAQ({ onNavigate }: Microsoft365V2FAQProps) {

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-4">
              Common Questions
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about Microsoft 365 with NetGains
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {microsoft365Faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-2 border-gray-200 rounded-lg px-6 last:border-b-2">
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="text-lg text-gray-900">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact Support CTA */}
          <div className="mt-10 sm:mt-12 bg-white border-2 border-[#0060b4]/20 rounded-2xl p-6 sm:p-8 text-center shadow-sm">
            <h3 className="text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">
              Still have questions?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 max-w-xl mx-auto">
              Our team is here to help. Get in touch with our experts for personalized assistance.
            </p>
            <button
              onClick={() => onNavigate?.("contact?service=microsoft365")}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-[#0060b4] text-white font-medium hover:bg-[#004d91] transition-colors duration-150 text-sm sm:text-base min-h-[48px]"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
