import { BlogLayout } from '../BlogLayout';
import { Shield, CheckCircle, Mail, Server, Users, Settings, Lock } from 'lucide-react';

interface BulkMailBestPracticesProps {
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

export function BulkMailBestPractices({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: BulkMailBestPracticesProps) {
  return (
    <BlogLayout
      title="Best practices for bulk mail senders and postmasters when sending to Yahoo/Gmail"
      description="General guidelines for postmasters who plan to send email to Yahoo/Gmail customers to ensure optimal deliverability and avoid being marked as spam."
      author="NetGains Team"
      date="June 15, 2024"
      readTime="10 min"
      category="Email Deliverability"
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
        #bulk-mail-best-practices-content p,
        #bulk-mail-best-practices-content li,
        #bulk-mail-best-practices-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #bulk-mail-best-practices-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }
        
        /* Keep main headings unchanged */
        #bulk-mail-best-practices-content h1,
        #bulk-mail-best-practices-content h2 {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: inherit !important;
          color: inherit !important;
          line-height: inherit !important;
        }
        
        /* Make subheadings bold */
        #bulk-mail-best-practices-content h3,
        #bulk-mail-best-practices-content h4 {
          font-weight: 700 !important;
        }
        
        /* Drop cap for first paragraph's first letter */
        #bulk-mail-best-practices-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>
      
      <div id="bulk-mail-best-practices-content">
        {/* Introduction */}
        <section className="mb-12">
          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Mission</h3>
            <p className="text-gray-900 font-semibold leading-relaxed mb-4 first-paragraph">
              The mission of any ESP is to deliver messages that users want to receive, and filter out messages they don't want.
            </p>
            <p className="text-gray-900 font-semibold leading-relaxed">
              The simplest way to ensure that your messages are delivered, then, is to <strong>avoid looking like a spammer</strong>. Below are a few suggestions on how to do so.
            </p>
          </div>
        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a 
                href="#authentication-compliance" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('authentication-compliance')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Authentication & Compliance
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a 
                href="#list-management" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('list-management')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                List Management & Consent
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a 
                href="#content-design" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('content-design')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Content & Design Standards
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a 
                href="#sending-reputation" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('sending-reputation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Sending Practices & Reputation
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a 
                href="#monitoring-optimization" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('monitoring-optimization')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Monitoring & Optimization
              </a>
            </li>
          </ol>
        </div>

        {/* Authentication */}
        <section className="mb-12" id="authentication-compliance">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">Authentication & Compliance</h2>
          
          <div className="space-y-8">
            {/* DKIM */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Use email authentication such as DKIM</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                This will help us identify that the email is legitimately from you and, if you sign all your email, it will help us identify forgeries, too.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                In addition, using dedicated domains for different mail streams (e.g., transactional messages vs. marketing emails) is also a recommended practice.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  <strong>Resource:</strong> DKIM.org is a good resource for information about DKIM.
                </p>
              </div>
            </div>

            {/* Segregate Mail Streams */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Segregate your mail streams by IP addresses and/or domains</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Yahoo! Mail keeps reputation data about each IP address and domain you send from.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  <strong>Example:</strong> By segmenting the mail stream that delivers marketing mail from another that sends transactional messages, you make it easier for Yahoo! Mail to determine and assign each mail stream's reputation.
                </p>
              </div>
            </div>

            {/* Manage Lists */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Consistently manage your lists</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Pay attention to hard and soft bounces as well as inactive recipients. Persistent emails to these addresses are a surefire way to get your connections deferred.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed">
                If your messages are being blocked, look closely at any SMTP Reply Codes our mail servers are returning to you and be sure you're addressing the problem.
              </p>
            </div>
          </div>
        </section>

        {/* List Management */}
        <section className="mb-12" id="list-management">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">List Management & Consent</h2>
          
          <div className="space-y-6">
            {/* Opt-in */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Send email only to those that want it</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Spammers write to many people who don't want their mail, so our anti-spam filters are designed to identify that behavior. To avoid being perceived as a spammer, use an opt-in method of subscription for your mailing list.
              </p>
              <div className="pl-4 border-l-2 border-gray-300 p-4">
                <p className="text-gray-900 font-semibold leading-relaxed">
                  <strong>Better yet:</strong> Utilize a confirmed opt-in process where subscribers actively verify their intent to receive your mailings by clicking on a confirmation email before being added to your list.
                </p>
              </div>
            </div>

            {/* Respect the Mailbox */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Respect the User's Mailbox</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                If a customer entrusts an email address to you during a transaction or for a particular newsletter, they do not expect to receive unrelated messages, such as extraneous marketing emails, in the process.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed">
                <strong>Warning:</strong> Adding email addresses to other lists without their explicit opt-in is a guaranteed way to lose a customer's trust.
              </p>
            </div>

            {/* Honor the frequency of the list's intent */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Honor the frequency of the list's intent</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                If customers believe they are signing up for a monthly newsletter but they start receiving messages on a weekly basis, such a practice will likely prompt users to label your messages as spam.
              </p>
            </div>

            {/* Use a consistent "From:" header address */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Use a consistent "From:" header address</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Your domain name is an important element of your brand. Using it consistently helps us and your recipients to distinguish your email from spam.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Additionally, using a static From: address helps users who have set up filters to route messages to a specific folder.
              </p>
            </div>
          </div>
        </section>

        {/* Content Design */}
        <section className="mb-12" id="content-design">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Content & Design Standards</h2>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✓ Test with image placeholders</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✓ Link to domains, not IP addresses</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✓ Use standard ports</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✗ Don't include HTML forms</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✗ Don't include Javascript</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-300 p-4">
              <p className="text-gray-900 font-semibold leading-relaxed">✗ Don't embed objects (Flash/ActiveX)</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Honor unsubscribe requests promptly</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                When a user unsubscribes, they don't want to receive that mail anymore. Promptly removing them from the list should help prevent users from marking your messages as spam in the future.
              </p>
            </div>

            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Be CAN-SPAM compliant</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Regardless of where in the world you're sending your mail, make sure that you adhere to the requirements stipulated by the CAN-SPAM Act.
              </p>
            </div>
          </div>
        </section>

        {/* Sending Reputation */}
        <section className="mb-12" id="sending-reputation">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Sending Practices & Reputation</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Publish reverse DNS (PTR) records for your sending IPs</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                If there is no reverse DNS entry for your IP address, or if it looks like a dynamically-assigned IP instead of a static mail server, Yahoo! is more likely to downgrade its sending reputation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure your mail servers</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Ensure your mail servers are not open to abuse. If your servers act as "open proxies" or "relays," spammers may attempt to send their own mail from your systems.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Keep your software up to date with the latest security patches, and always filter user-generated content before sending it out, to help prevent spammers from using your resources and tarnishing your reputation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Use common-sense settings</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                While we have not published guidelines for numbers of connections you can concurrently use, we ask that you treat our resources with respect. The more you take, the fewer there are for others, which may force us to defer your connections.
              </p>
            </div>
          </div>
        </section>

        {/* Monitoring Optimization */}
        <section className="mb-12" id="monitoring-optimization">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Monitoring & Optimization</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Monitor your sending reputation</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Regularly check your sending reputation with Yahoo! Mail and Gmail to ensure that your emails are not being marked as spam.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Optimize your email content</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Ensure that your email content is relevant, engaging, and free from spammy elements to improve deliverability.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Use feedback loops</h3>
              <p className="text-gray-900 font-semibold leading-relaxed">
                Participate in feedback loops provided by Yahoo! Mail and Gmail to receive reports on emails marked as spam and take corrective actions.
              </p>
            </div>
          </div>
        </section>
      </div>
    </BlogLayout>
  );
}