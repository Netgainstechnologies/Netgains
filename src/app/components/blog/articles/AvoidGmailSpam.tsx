import { BlogLayout } from '../BlogLayout';
import { AlertTriangle, Link, Shield, CheckCircle, XCircle, Lock, Globe, Search, RefreshCw, FileText } from 'lucide-react';

interface AvoidGmailSpamProps {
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

export function AvoidGmailSpam({ 
  onBack, 
  onNext, 
  onPrevious, 
  hasNext, 
  hasPrevious, 
  nextTitle, 
  previousTitle, 
  nextExcerpt, 
  previousExcerpt 
}: AvoidGmailSpamProps) {
  return (
    <BlogLayout
      title="How to avoid Gmail marking your emails spam due to suspicious URLs"
      description="Learn how to prevent Gmail from classifying your emails as spam by understanding URL best practices and implementing proper link management strategies."
      author="NetGains CEO"
      date="May 28, 2021"
      readTime="7 min"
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

        /* =========================================
           ARTICLE BASE
        ========================================= */

        #avoid-gmail-spam-content {
          font-family: 'Manrope', sans-serif;
        }

        /* =========================================
           PARAGRAPHS
        ========================================= */

        #avoid-gmail-spam-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.75 !important;
          margin-top: 0 !important;
        }

        /* Paragraph immediately before a subsection group */
        #avoid-gmail-spam-content .section-intro {
          margin-bottom: 2rem !important;
        }

        /* Normal article paragraphs */
        #avoid-gmail-spam-content .article-paragraph {
          margin-bottom: 0 !important;
        }

        /* =========================================
           MAIN SECTION HEADINGS
        ========================================= */

        #avoid-gmail-spam-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.6rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 0 !important;
          margin-bottom: 1.25rem !important;
        }

        /* Every major section gets consistent separation */
        #avoid-gmail-spam-content .article-section {
          margin-bottom: 3.5rem !important;
        }

        /* Separation between major sections */
        #avoid-gmail-spam-content .article-section + .article-section {
          margin-top: 3.5rem !important;
        }

        /* =========================================
           SUBSECTION HEADINGS
        ========================================= */

        #avoid-gmail-spam-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.2rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 0 !important;
          margin-bottom: 0.65rem !important;
        }

        #avoid-gmail-spam-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 0 !important;
          margin-bottom: 0.65rem !important;
        }

        /* =========================================
           SUBSECTION GROUPS
        ========================================= */

        #avoid-gmail-spam-content .subsection-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        #avoid-gmail-spam-content .subsection {
          margin: 0 !important;
          padding: 0 !important;
        }

        /* =========================================
           TABLE OF CONTENTS
        ========================================= */

        #avoid-gmail-spam-content .table-of-contents {
          margin-bottom: 3.5rem !important;
        }

        #avoid-gmail-spam-content .table-of-contents h2 {
          margin-bottom: 1rem !important;
        }

        #avoid-gmail-spam-content .table-of-contents ol {
          margin: 0 !important;
          padding-left: 1.5rem !important;
        }

        #avoid-gmail-spam-content .table-of-contents li {
          margin: 0 !important;
          line-height: 1.6 !important;
        }

        /* =========================================
           LISTS
        ========================================= */

        #avoid-gmail-spam-content ul {
          font-family: 'Manrope', sans-serif !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #avoid-gmail-spam-content ol {
          font-family: 'Manrope', sans-serif !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
          padding-left: 1.5rem !important;
        }

        #avoid-gmail-spam-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.5rem !important;
        }

        /* =========================================
           KEY TAKEAWAYS
        ========================================= */

        #avoid-gmail-spam-content .key-takeaways {
          margin-top: 3.5rem !important;
          margin-bottom: 0 !important;
        }

        #avoid-gmail-spam-content .key-takeaways h3 {
          font-size: 1.35rem !important;
          margin-bottom: 1rem !important;
        }

        #avoid-gmail-spam-content .key-takeaways ul {
          margin-bottom: 0 !important;
        }

        /* =========================================
           INLINE TEXT
        ========================================= */

        #avoid-gmail-spam-content span {
          font-family: 'Manrope', sans-serif !important;
        }

        /* =========================================
           DROP CAP
        ========================================= */

        #avoid-gmail-spam-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>

      <div id="avoid-gmail-spam-content">

        {/* Introduction */}
        <section className="article-section">
          <p className="first-paragraph section-intro">
            Gmail is careful to protect its users from phishing activities, so it classifies suspicious emails as spam. To prevent its users from unknowingly opening a phishing email, Gmail notifies recipients of the reason the mail is classified as suspicious.
          </p>

          <p className="article-paragraph">
            These reasons will help the senders to identify their mistakes and prevent repeating them in the future. If your URLs are improper, Gmail classifies the emails as spam with specific warnings that can severely impact your email deliverability.
          </p>
        </section>

        {/* Table of Contents */}
        <div className="table-of-contents bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2>
            Table of Contents
          </h2>

          <ol>
            <li className="flex gap-2">
              <span className="font-medium">1.</span>

              <a
                href="#authentication-setup"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('authentication-setup')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Authentication Setup
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>

              <a
                href="#list-quality"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('list-quality')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                List Quality and Management
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>

              <a
                href="#content-best-practices"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('content-best-practices')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Content Best Practices
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>

              <a
                href="#sender-reputation"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('sender-reputation')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Sender Reputation Management
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>

              <a
                href="#engagement-strategies"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('engagement-strategies')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Engagement Strategies
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">6.</span>

              <a
                href="#monitoring-improvement"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('monitoring-improvement')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Monitoring and Continuous Improvement
              </a>
            </li>
          </ol>
        </div>

        {/* Authentication Setup */}
        <section className="article-section" id="authentication-setup">
          <h2>
            Authentication Setup
          </h2>

          <p className="section-intro">
            Setting up proper authentication mechanisms is crucial to ensure that your emails are recognized as legitimate by Gmail and other email providers.
          </p>

          <div className="subsection-list">

            {/* SPF */}
            <div className="subsection">
              <h3>
                SPF (Sender Policy Framework)
              </h3>

              <p className="article-paragraph">
                SPF is a DNS record that specifies which mail servers are permitted to send emails on behalf of your domain. This helps prevent spoofing and ensures that your emails are not marked as spam.
              </p>
            </div>

            {/* DKIM */}
            <div className="subsection">
              <h3>
                DKIM (DomainKeys Identified Mail)
              </h3>

              <p className="article-paragraph">
                DKIM adds a digital signature to your emails, verifying that the email content has not been altered and that it comes from an authorized sender. This enhances the trustworthiness of your emails.
              </p>
            </div>

            {/* DMARC */}
            <div className="subsection">
              <h3>
                DMARC (Domain-based Message Authentication, Reporting, and Conformance)
              </h3>

              <p className="article-paragraph">
                DMARC builds on SPF and DKIM by providing instructions to email receivers on how to handle emails that fail authentication checks. It also allows you to receive reports on email authentication results.
              </p>
            </div>

          </div>
        </section>

        {/* List Quality and Management */}
        <section className="article-section" id="list-quality">
          <h2>
            List Quality and Management
          </h2>

          <p className="section-intro">
            Maintaining a high-quality email list is essential to ensure that your emails reach the inbox and are not marked as spam.
          </p>

          <div className="subsection-list">

            {/* Opt-In Process */}
            <div className="subsection">
              <h3>
                Opt-In Process
              </h3>

              <p className="article-paragraph">
                Ensure that all subscribers have opted in to receive your emails. Use double opt-in processes to verify their consent and reduce the risk of spam complaints.
              </p>
            </div>

            {/* List Hygiene */}
            <div className="subsection">
              <h3>
                List Hygiene
              </h3>

              <p className="article-paragraph">
                Regularly clean your email list by removing inactive subscribers, invalid email addresses, and those who have unsubscribed. This helps maintain a high engagement rate and reduces spam complaints.
              </p>
            </div>

            {/* Segmentation */}
            <div className="subsection">
              <h3>
                Segmentation
              </h3>

              <p className="article-paragraph">
                Segment your email list based on subscriber behavior, preferences, and engagement levels. This allows you to send targeted and relevant content, improving open rates and reducing spam complaints.
              </p>
            </div>

          </div>
        </section>

        {/* Content Best Practices */}
        <section className="article-section" id="content-best-practices">
          <h2>
            Content Best Practices
          </h2>

          <p className="section-intro">
            Creating high-quality and relevant content is key to ensuring that your emails are not marked as spam.
          </p>

          <div className="subsection-list">

            {/* Clear Subject Lines */}
            <div className="subsection">
              <h3>
                Clear Subject Lines
              </h3>

              <p className="article-paragraph">
                Use clear and descriptive subject lines that accurately reflect the content of your email. Avoid using spammy keywords or excessive punctuation.
              </p>
            </div>

            {/* Personalization */}
            <div className="subsection">
              <h3>
                Personalization
              </h3>

              <p className="article-paragraph">
                Personalize your emails by addressing subscribers by name and including relevant content based on their preferences and behavior. This improves engagement and reduces spam complaints.
              </p>
            </div>

            {/* Value-Driven Content */}
            <div className="subsection">
              <h3>
                Value-Driven Content
              </h3>

              <p className="article-paragraph">
                Provide value to your subscribers through informative and useful content. Avoid sending promotional emails that do not offer any benefit to the recipient.
              </p>
            </div>

          </div>
        </section>

        {/* Sender Reputation Management */}
        <section className="article-section" id="sender-reputation">
          <h2>
            Sender Reputation Management
          </h2>

          <p className="section-intro">
            Maintaining a good sender reputation is crucial to ensure that your emails are not marked as spam.
          </p>

          <div className="subsection-list">

            {/* Avoid Spam Traps */}
            <div className="subsection">
              <h3>
                Avoid Spam Traps
              </h3>

              <p className="article-paragraph">
                Avoid sending emails to spam traps, which are email addresses set up to catch spam. These can severely damage your sender reputation.
              </p>
            </div>

            {/* Monitor Complaints */}
            <div className="subsection">
              <h3>
                Monitor Complaints
              </h3>

              <p className="article-paragraph">
                Regularly monitor spam complaints and unsubscribe requests. Address any issues promptly to prevent them from affecting your sender reputation.
              </p>
            </div>

            {/* Engage with Recipients */}
            <div className="subsection">
              <h3>
                Engage with Recipients
              </h3>

              <p className="article-paragraph">
                Engage with your subscribers through interactive content, surveys, and feedback requests. This helps build trust and improves your sender reputation.
              </p>
            </div>

          </div>
        </section>

        {/* Engagement Strategies */}
        <section className="article-section" id="engagement-strategies">
          <h2>
            Engagement Strategies
          </h2>

          <p className="section-intro">
            Implementing effective engagement strategies can help improve open rates and reduce spam complaints.
          </p>

          <div className="subsection-list">

            {/* Interactive Content */}
            <div className="subsection">
              <h3>
                Interactive Content
              </h3>

              <p className="article-paragraph">
                Use interactive content such as quizzes, polls, and surveys to engage your subscribers. This increases engagement and reduces the likelihood of spam complaints.
              </p>
            </div>

            {/* Personalized Offers */}
            <div className="subsection">
              <h3>
                Personalized Offers
              </h3>

              <p className="article-paragraph">
                Offer personalized discounts, promotions, and exclusive content to your subscribers. This creates a sense of value and reduces spam complaints.
              </p>
            </div>

            {/* Educational Content */}
            <div className="subsection">
              <h3>
                Educational Content
              </h3>

              <p className="article-paragraph">
                Provide educational content that helps subscribers solve problems or learn new information. This builds trust and reduces spam complaints.
              </p>
            </div>

          </div>
        </section>

        {/* Monitoring and Continuous Improvement */}
        <section className="article-section" id="monitoring-improvement">
          <h2>
            Monitoring and Continuous Improvement
          </h2>

          <p className="section-intro">
            Regularly monitoring your email performance and making improvements is essential to maintaining high deliverability rates.
          </p>

          <div className="subsection-list">

            {/* Email Analytics */}
            <div className="subsection">
              <h3>
                Email Analytics
              </h3>

              <p className="article-paragraph">
                Use email analytics tools to track open rates, click-through rates, and unsubscribe rates. This data helps you identify areas for improvement.
              </p>
            </div>

            {/* A/B Testing */}
            <div className="subsection">
              <h3>
                A/B Testing
              </h3>

              <p className="article-paragraph">
                Conduct A/B tests to compare different email versions and determine which performs best. This helps you optimize your email content and improve deliverability.
              </p>
            </div>

            {/* Feedback Loops */}
            <div className="subsection">
              <h3>
                Feedback Loops
              </h3>

              <p className="article-paragraph">
                Participate in feedback loops provided by email providers to receive real-time feedback on your email performance. This helps you address issues promptly.
              </p>
            </div>

          </div>
        </section>

        {/* Conclusion */}
        <section className="article-section" id="conclusion">
          <h2>
            Conclusion
          </h2>

          <p className="article-paragraph">
            By implementing the strategies outlined in this article, you can significantly reduce the risk of your emails being marked as spam by Gmail and other email providers. Focus on authentication setup, list quality, content best practices, sender reputation management, engagement strategies, and continuous improvement to ensure high deliverability rates.
          </p>
        </section>

        {/* Key Takeaways */}
        <section className="key-takeaways">
          <h3>
            Key Takeaways
          </h3>

          <ul>
            <li>
              Set up SPF, DKIM, and DMARC to authenticate your emails
            </li>

            <li>
              Maintain a high-quality email list through opt-in processes and list hygiene
            </li>

            <li>
              Create clear and personalized content that provides value to subscribers
            </li>

            <li>
              Avoid spam traps and monitor complaints to manage your sender reputation
            </li>

            <li>
              Engage subscribers with interactive and personalized content
            </li>

            <li>
              Monitor email performance and continuously improve your strategies
            </li>
          </ul>
        </section>

      </div>
    </BlogLayout>
  );
}