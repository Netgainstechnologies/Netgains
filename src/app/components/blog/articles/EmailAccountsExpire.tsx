import { BlogLayout } from '../BlogLayout';
import { AlertCircle, Clock, XCircle, Info, Mail, Archive } from 'lucide-react';

interface EmailAccountsExpireProps {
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

export function EmailAccountsExpire({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: EmailAccountsExpireProps) {
  return (
    <BlogLayout
      title="Why and When Do Email Accounts Expire?"
      description="Understanding why email addresses become inactive and when popular webmail providers deactivate dormant accounts."
      author="NetGains Team"
      date="July 8, 2024"
      readTime="6 min"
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

        #email-accounts-expire-content {
          font-family: 'Manrope', sans-serif;
        }

        /* =========================================
           PARAGRAPHS
        ========================================= */

        #email-accounts-expire-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.75 !important;
          margin-top: 0 !important;
        }

        #email-accounts-expire-content .article-paragraph {
          margin-bottom: 0 !important;
        }

        #email-accounts-expire-content .section-intro {
          margin-bottom: 2rem !important;
        }

        /* =========================================
           MAIN SECTION HEADINGS
        ========================================= */

        #email-accounts-expire-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.6rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 0 !important;
          margin-bottom: 1.25rem !important;
        }

        #email-accounts-expire-content .article-section {
          margin-bottom: 3.5rem !important;
        }

        #email-accounts-expire-content .article-section + .article-section {
          margin-top: 3.5rem !important;
        }

        /* =========================================
           SUBSECTION HEADINGS
        ========================================= */

        #email-accounts-expire-content h3,
        #email-accounts-expire-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.2rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 0 !important;
          margin-bottom: 0.65rem !important;
        }

        /* =========================================
           SUBSECTION GROUPS
        ========================================= */

        #email-accounts-expire-content .subsection-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        #email-accounts-expire-content .subsection {
          margin: 0 !important;
          padding: 0 !important;
        }

        /* =========================================
           INTRODUCTION
        ========================================= */

        #email-accounts-expire-content .introduction {
          margin-bottom: 3.5rem !important;
        }

        #email-accounts-expire-content .introduction p {
          margin-bottom: 1.5rem !important;
        }

        #email-accounts-expire-content .introduction p:last-child {
          margin-bottom: 0 !important;
        }

        /* =========================================
           TABLE OF CONTENTS
        ========================================= */

        #email-accounts-expire-content .table-of-contents {
          margin-bottom: 3.5rem !important;
        }

        #email-accounts-expire-content .table-of-contents h2 {
          font-size: 1.35rem !important;
          margin-bottom: 1rem !important;
        }

        #email-accounts-expire-content .table-of-contents ol {
          margin: 0 !important;
          padding-left: 1.5rem !important;
        }

        #email-accounts-expire-content .table-of-contents li {
          font-size: 15px !important;
          line-height: 1.6 !important;
          margin-bottom: 0.45rem !important;
        }

        #email-accounts-expire-content .table-of-contents li:last-child {
          margin-bottom: 0 !important;
        }

        /* =========================================
           PROVIDER GUIDELINES
        ========================================= */

        #email-accounts-expire-content .provider-intro {
          margin-bottom: 2rem !important;
        }

        #email-accounts-expire-content .provider-list {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        #email-accounts-expire-content .provider {
          margin: 0 !important;
          padding: 0 !important;
        }

        #email-accounts-expire-content .provider-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 0.75rem !important;
        }

        #email-accounts-expire-content .provider-header h3 {
          margin-bottom: 0 !important;
        }

        #email-accounts-expire-content .provider-badge {
          flex-shrink: 0;
          padding: 0.35rem 0.8rem;
          border-radius: 9999px;
          font-family: 'Manrope', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          line-height: 1.2;
          color: #ffffff;
        }

        #email-accounts-expire-content .provider-quote {
          font-style: italic !important;
          margin-bottom: 0.6rem !important;
        }

        #email-accounts-expire-content .provider-source {
          font-size: 13px !important;
          color: #4b5563 !important;
          margin-bottom: 0 !important;
        }

        /* =========================================
           INFORMATION / TIP SECTION
        ========================================= */

        #email-accounts-expire-content .list-hygiene-tip {
          margin-top: 0 !important;
          margin-bottom: 3.5rem !important;
          padding: 0 !important;
        }

        #email-accounts-expire-content .list-hygiene-tip h3 {
          font-size: 1.2rem !important;
          margin-bottom: 0.65rem !important;
        }

        /* =========================================
           KEY TAKEAWAYS
        ========================================= */

        #email-accounts-expire-content .key-takeaways {
          margin-top: 0 !important;
          margin-bottom: 0 !important;
        }

        #email-accounts-expire-content .key-takeaways h3 {
          font-size: 1.35rem !important;
          font-weight: 700 !important;
          margin-bottom: 1rem !important;
        }

        #email-accounts-expire-content .key-takeaways ul {
          margin: 0 !important;
          padding-left: 1.5rem !important;
        }

        #email-accounts-expire-content .key-takeaways li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        #email-accounts-expire-content .key-takeaways li:last-child {
          margin-bottom: 0 !important;
        }

        /* =========================================
           LISTS
        ========================================= */

        #email-accounts-expire-content ul,
        #email-accounts-expire-content ol {
          font-family: 'Manrope', sans-serif !important;
        }

        #email-accounts-expire-content li {
          color: #111827 !important;
        }

        /* =========================================
           DROP CAP
        ========================================= */

        #email-accounts-expire-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* =========================================
           MOBILE SPACING
        ========================================= */

        @media (max-width: 640px) {
          #email-accounts-expire-content .article-section {
            margin-bottom: 2.75rem !important;
          }

          #email-accounts-expire-content .article-section + .article-section {
            margin-top: 2.75rem !important;
          }

          #email-accounts-expire-content .subsection-list {
            gap: 1.75rem;
          }

          #email-accounts-expire-content .provider-list {
            gap: 2rem;
          }

          #email-accounts-expire-content .provider-header {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div id="email-accounts-expire-content">

        {/* Introduction */}
        <section className="introduction">
          <p className="first-paragraph">
            Email addresses are not permanent. In fact, a historically active email address may suddenly croak—without warning or a farewell note—much to an email marketer's dismay.
          </p>

          <p>
            Such email addresses that vanish into the ether do come with a somewhat bland obituary, though, in the form of a non-delivery report (NDR). The NDR generally indicates a useful yet enduring error, such as: "no such user"; "mailbox not found"; "the mailbox has been deactivated"; "the recipient has moved on so please stop mailing". (OK, I may have made up the last one.) These are what are known as hard bounces.
          </p>

          <p>
            Hard bounces indicate an invalid email address or an address that is no longer in use. For this post, we'll focus on the latter case as it applies to webmail accounts: Why do some email addresses at popular webmail providers, such as Gmail, Hotmail, or Yahoo!, suddenly become undeliverable?
          </p>
        </section>

        {/* Table of Contents */}
        <div className="table-of-contents bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2>Table of Contents</h2>

          <ol>
            <li className="flex gap-2">
              <span className="font-medium">1.</span>

              <a
                href="#why-accounts-expire"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('why-accounts-expire')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Why Email Accounts Expire
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>

              <a
                href="#trap-accounts"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('trap-accounts')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                How Expired Accounts Become Spam Traps
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>

              <a
                href="#impact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('impact')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Impact on Email Deliverability
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>

              <a
                href="#prevention"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('prevention')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Best Practices for Prevention
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>

              <a
                href="#list-hygiene"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('list-hygiene')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Maintaining List Hygiene
              </a>
            </li>
          </ol>
        </div>

        {/* Why Email Accounts Expire */}
        <section className="article-section" id="why-accounts-expire">
          <h2>
            Why Email Accounts Expire
          </h2>

          <div className="subsection-list">

            <div className="subsection">
              <h3>
                The user has chosen to close the account
              </h3>

              <p className="article-paragraph">
                It's easy to open a webmail account, and it is just as easy to close one. Users who decide to ditch their existing email address usually have an online, self-service option to permanently deactivate their mailbox with any of the top webmail providers.
              </p>
            </div>

            <div className="subsection">
              <h3>
                The account has been deactivated for abuse
              </h3>

              <p className="article-paragraph">
                Webmail accounts are governed by the provider's Acceptable Use Policy (AUP) or Terms of Service (TOS). If a particular account has been investigated and verified by the webmail provider to violate their AUP or TOS, that account may be terminated immediately if the violation warrants it.
              </p>
            </div>

            <div className="subsection">
              <h3>
                The email account has turned dormant
              </h3>

              <p className="article-paragraph">
                Webmail accounts are free to register for, but they do come with storage and other costs to their providers. As such, most providers periodically deactivate accounts that are no longer used. Specifically, if an email account has not been logged in to for a certain period of time (more info on specific timeframes below), then that account will be deemed dormant and will be a candidate for automatic deactivation. The routine purging of inactive accounts from the system helps providers maximize their resources.
              </p>
            </div>

          </div>
        </section>

        {/* List Hygiene Info */}
        <section className="list-hygiene-tip" id="list-hygiene">
          <h3>
            List Hygiene Tip
          </h3>

          <p>
            As one of the tenets of list hygiene is to stop emailing an address that results in a permanent error (aka hard bounce), this information can help senders understand why there is constant attrition within their mailing lists.
          </p>
        </section>

        {/* Provider Guidelines */}
        <section className="article-section" id="provider-guidelines">
          <h2>
            When Popular Providers Deactivate Dormant Accounts
          </h2>

          <p className="provider-intro">
            Here's specific guidelines on when popular providers deem an account as dormant and, therefore, eligible for deactivation:
          </p>

          <div className="provider-list">

            {/* AOL */}
            <div className="provider">
              <div className="provider-header">
                <h3>AOL</h3>

                <span className="provider-badge bg-blue-600">
                  90 days
                </span>
              </div>

              <p className="provider-quote">
                "Your username and account may be terminated if you do not sign on a Service with your username at least once every 90 days."
              </p>

              <p className="provider-source">
                Via http://legal.aol.com/terms-of-service/full-terms/
              </p>
            </div>

            {/* Gmail */}
            <div className="provider">
              <div className="provider-header">
                <h3>Gmail</h3>

                <span className="provider-badge bg-red-600">
                  9 months
                </span>
              </div>

              <p className="provider-quote">
                "Google may terminate your account in accordance with the terms of service if you fail to login to your account for a period of nine months."
              </p>

              <p className="provider-source">
                Via https://mail.google.com/mail/help/intl/en/program_policies.html
              </p>
            </div>

            {/* Hotmail */}
            <div className="provider">
              <div className="provider-header">
                <h3>Hotmail</h3>

                <span className="provider-badge bg-purple-600">
                  270 days
                </span>
              </div>

              <p className="provider-quote">
                "Your Outlook.com or Hotmail account will become inactive if you don't sign in for more than 270 days or within the first 10 days after signing up for your account."
              </p>

              <p className="provider-source">
                Via http://windows.microsoft.com/en-US/windows-live/account-close-account
              </p>
            </div>

            {/* Yahoo! Mail */}
            <div className="provider">
              <div className="provider-header">
                <h3>Yahoo! Mail</h3>

                <span className="provider-badge bg-indigo-600">
                  6+ months
                </span>
              </div>

              <p className="provider-quote">
                "Yahoo! Mail accounts are deactivated and removed after six months of not being used, plus an additional two months for each year you held the account."
              </p>

              <p className="provider-source">
                Via http://help.yahoo.com/kb/index?locale=en_US&y=PROD_ACCT&page=content&id=SLN3057
              </p>
            </div>

            {/* BT Yahoo! Mail */}
            <div className="provider">
              <div className="provider-header">
                <h3>BT Yahoo! Mail</h3>

                <span className="provider-badge bg-green-600">
                  150 days
                </span>
              </div>

              <p className="article-paragraph">
                BT Yahoo! Mail, the Yahoo-powered email service for customers of BT (a UK ISP) has recently stated that their inactivity period is set to 150 days.
              </p>
            </div>

          </div>
        </section>

        {/* Key Takeaways */}
        <section className="key-takeaways">
          <h3>
            Key Takeaways
          </h3>

          <ul>
            <li>
              Email addresses are not permanent and can be deactivated without warning
            </li>

            <li>
              Hard bounces indicate invalid or inactive email addresses
            </li>

            <li>
              Accounts can be closed by users, deactivated for abuse, or removed for inactivity
            </li>

            <li>
              Different providers have different inactivity periods (90 days to 9+ months)
            </li>

            <li>
              Regular list hygiene is essential to maintain deliverability
            </li>
          </ul>
        </section>

      </div>
    </BlogLayout>
  );
}