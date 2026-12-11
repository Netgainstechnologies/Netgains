import { BlogLayout } from '../BlogLayout';
import { AlertTriangle, XCircle, Shield, Users, Target, TrendingDown } from 'lucide-react';

interface ShunPurchasingListProps {
  onBack: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
}

export function ShunPurchasingList({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: ShunPurchasingListProps) {
  return (
    <BlogLayout
      title="Why You Should Shun Purchasing Email Lists"
      description="Understanding the risks, legal implications, and deliverability damage caused by purchased email lists, plus legitimate alternatives for list growth."
      author="NetGains Team"
      date="January 22, 2024"
      readTime="8 min"
      category="Email Marketing"
      onBack={onBack}
      onNext={onNext}
      onPrevious={onPrevious}
      hasNext={hasNext}
      hasPrevious={hasPrevious}
      nextTitle={nextTitle}
      previousTitle={previousTitle}
      nextExcerpt={nextExcerpt}
      previousExcerpt={previousExcerpt}
    >
      <style>{`
        /* Manrope font import */
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
        /* Apply ONLY to this blog's all text content */
        #shun-purchasing-list-content p,
        #shun-purchasing-list-content li,
        #shun-purchasing-list-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #shun-purchasing-list-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }
        
        /* Keep main headings unchanged */
        #shun-purchasing-list-content h1,
        #shun-purchasing-list-content h2 {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: inherit !important;
          color: inherit !important;
          line-height: inherit !important;
        }
        
        /* Make subheadings bold */
        #shun-purchasing-list-content h3,
        #shun-purchasing-list-content h4 {
          font-weight: 700 !important;
        }
        
        /* Drop cap for first paragraph's first letter */
        #shun-purchasing-list-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>
      
      <div id="shun-purchasing-list-content">
        {/* Introduction */}
        <section className="mb-12">
          <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6 first-paragraph">
            Marketing has become a mainstay part of business. Email marketing has grown exponentially for the past couple of years. Companies try to reach out to their potential customers with their services and products through email market campaign. In order to do this, they require a bulky email list to reach the maximum number of targeted customers.
          </p>
        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a 
                href="#quality-concerns" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('quality-concerns')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Quality and Consent Concerns
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a 
                href="#legal-risks" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('legal-risks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Legal and Compliance Risks
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a 
                href="#deliverability-damage" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('deliverability-damage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Deliverability Damage
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a 
                href="#roi-impact" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('roi-impact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                ROI and Business Impact
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a 
                href="#better-alternatives" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('better-alternatives')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Better Alternatives
              </a>
            </li>
          </ol>
        </div>

        {/* Quality Concerns */}
        <section className="mb-12" id="quality-concerns">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quality and Consent Concerns</h2>
          <p className="text-gray-900 font-semibold leading-relaxed mb-6">
            Purchased email lists often come with significant quality and consent issues:
          </p>

          <div className="space-y-6">
            {/* Low Quality */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Email Addresses of Low Quality</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Email addresses obtained from trade fairs, online form filling etc. are usually forged email addresses. When asked, many people give away false email addresses mostly to prevent flooding of their genuine inboxes with such commercial emails.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  When you buy an email list, you probably buy numerous defunct and unused email addresses.
                </p>
              </div>

              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                A list seller has to make his business so he will certainly not be selling the list to merely you but to various other buyers. The list bought by you must have been bought by other vendors and businesses as well.
              </p>

              <p className="text-gray-900 font-semibold leading-relaxed">
                These companies would also be emailing the recipients whose email addresses are listed in the purchased list. It may happen that the companies or people who have bought this list have already landed in the recipients' mailboxes before your landing. And your landing time can turn out to be the recipient's threshold limit of reading and dealing with unwanted commercial emails. As a result the recipient is more likely to ignore your email and report it as spam. So the purchase list does guarantee poor deliverability.
              </p>
            </div>

            {/* Lack of Consent */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Recipients on Purchase List May Not Know You</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Be careful while buying a list from a vendor that is termed as opt-in. <strong>How can the term 'opt-in' imply to be given to others?</strong> The name says all.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                If the customers have opted to receive email from the vendor, you are by no means entitled to send emails to them for a simple reason that they haven't opted to receive email from you yet.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  And since there is no positive nexus with the customers they may either mark your email as SPAM or delete it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Risks */}
        <section className="mb-12" id="legal-risks">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Legal and Compliance Risks</h2>
          <p className="text-gray-900 font-semibold leading-relaxed mb-6">
            Using purchased email lists can expose you to significant legal and compliance risks:
          </p>

          <div className="space-y-6">
            {/* Blacklisted */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Could Get You Blacklisted</h3>
              
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Purchased list usage implies non compliance to the ISP and email client guidelines.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">How Lists Are Created</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Experienced marketers are aware that purchased email list is not only illegally procured and web scrapped breaching federal CAN-SPAM laws, but also created by websites that do swap email addresses or download user's address book.
                </p>
              </div>

              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                In each of these cases, the purchased lists often generate really high hard bounces and get flagged as spam by recipients. Consequently, you will soon be noticed by ISP filters, getting blocked or blacklisted for sure; and instead of reaching customer's inbox, you will reside in his spam folder.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Spam Traps & Honey-Pots</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Certain Email service providers take aid from organizations that combat email SPAM. These organizations plant spam traps or honey-pots so that the dubious list sellers can carry out their unethical practices by collecting these email addresses. Your purchased lists can contain such spam traps or defunct email addresses that may land you to a terrific destination (email blacklist), finding it difficult to come back on track.
                </p>
              </div>

              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                The brand will lose its sheen. Thereon, it is definitely going to hamper your delivery results as you risked your company's reputation and rebuilding it would be consuming your resources heavily.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  <strong>B2B Alert:</strong> Many corporate domains use spam reporting services that identify emails from blacklisted entities and block them. Now that rings an alarm for B2B companies!
                </p>
              </div>
            </div>

            {/* Banned by Vendors */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Usage of Purchased Lists Banned by Reputed Email Marketing Vendors</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Reputable companies, using email marketing software, will always assert on opt-in list usage and disallow usage of purchased list. You might have to use an illegitimate service already on blacklist block lists if at all you have to use the Purchase list.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  And sharing IPs with blacklisted senders is bound to get ill reputation to your company and misplaced landing in customers' mailboxes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverability Damage */}
        <section className="mb-12" id="deliverability-damage">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Deliverability Damage</h2>
          <p className="text-gray-900 font-semibold leading-relaxed mb-6">
            Purchased email lists can severely damage your email deliverability:
          </p>

          <div className="space-y-6">
            {/* Sender Score */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Drop in Your Sender Score</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Purchased lists possibly have high hard bounces and spam reports, inflicting disorder on your sender score (Score tracked by Return Path that rates the reputation of outgoing email server IP address on a scale of 0-100).
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  <strong>Impact:</strong> Dip in your sender score would surely and severely lower your chances of landing in recipient's inboxes despite your so called non-spam inbox optimized future emails.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ROI and Business Impact */}
        <section className="mb-12" id="roi-impact">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">ROI and Business Impact</h2>
          <p className="text-gray-900 font-semibold leading-relaxed mb-6">
            The use of purchased email lists can have a detrimental impact on your ROI and business:
          </p>

          <div className="space-y-6">
            {/* Low Response Rate */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Low Response Rate</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                How does it feel receiving an email in inbox from an unknown company? It's irksome, isn't it? Similarly, it can irk the recipients, who haven't opted in to receive email from you. Surely you don't want to be one of a kind.
              </p>
              
              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">A Word of Caution</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  If at all you feel the need to send emails to non opt-in recipients because you believe that your products or services are apt for them, then your email should carry some weighted content and provide value, not interrupt them with a barrage of marketing messages and risk your relationship with potential customers and in turn your business. But this might be a short term win.
                </p>
              </div>

              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-lg text-gray-900 font-semibold leading-relaxed">
                  <strong>Permission-based emails will carry out the campaigning more effectively than those on purchased lists.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Better Alternatives */}
        <section className="mb-12" id="better-alternatives">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Better Alternatives</h2>
          <p className="text-gray-900 font-semibold leading-relaxed mb-6">
            There are better and more effective ways to build your email list:
          </p>

          <div className="space-y-6">
            {/* Opt-in */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Generating an opt-in/permission-based/subscribed email list</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-3">
                This kind of email list comprises either of following:
              </p>
              <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
                <li>Customers who have joined recently</li>
                <li>People who have opted, chosen and agreed to receive emails directly from you</li>
                <li>Subscribed/signed up through an online sign-up form on your website or your landing page</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-12">
          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Right Way Forward</h2>
            <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
              <li>Build your list organically through opt-in subscribers</li>
              <li>Focus on quality over quantity</li>
              <li>Provide value to earn and maintain trust</li>
              <li>Use permission-based marketing practices</li>
              <li>Protect your sender reputation at all costs</li>
            </ul>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-12">
          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Takeaway</h3>
            <p className="text-lg text-gray-900 font-semibold leading-relaxed">
              Purchasing email lists may seem like a shortcut to reach more customers, but it's a path that leads to damaged reputation, poor deliverability, and ultimately, failed campaigns. Build your list the right way—with permission, trust, and value.
            </p>
          </div>
        </section>
      </div>
    </BlogLayout>
  );
}