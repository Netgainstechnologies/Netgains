import { useState } from 'react';
import { createPortal } from 'react-dom';
import { BlogLayout } from '../BlogLayout';

import officeConnectMeetings from '@/assets/officeconnect-meetings.png';
import officeConnectWorkhubProjects from '@/assets/officeconnect-workhub-projects.png';
import officeConnectFileSharingControls from '@/assets/officeconnect-file-sharing-controls.png';
import officeConnectOfficeDriveFiles from '@/assets/officeconnect-officedrive-files.png';
import officeConnectInbox from '@/assets/officeconnect-inbox.png';

interface OfficeConnectUpgradeProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
}

export function OfficeConnectUpgrade({
  onBack,
  onNavigate,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: OfficeConnectUpgradeProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageAlt, setSelectedImageAlt] = useState('');

  const openImage = (src: string, alt: string) => {
    setSelectedImage(src);
    setSelectedImageAlt(alt);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setSelectedImageAlt('');
  };

  return (
    <BlogLayout
      title="Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs"
      description="What traditional business email hosting gets right, where it falls short, and how OfficeConnect delivers secure business email with the collaboration tools a basic inbox was never built to provide."
      author="NetGains Team"
      date="September 2, 2026"
      readTime="8 min"
      category="Email Infrastructure"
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

        #office-connect-article {
          font-family: 'Manrope', sans-serif;
          color: #111827;
        }

        /* =========================================
           ARTICLE TYPOGRAPHY
        ========================================= */

        #office-connect-article p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          line-height: 1.75 !important;
          color: #111827 !important;
          margin: 0 0 1.5rem !important;
        }

        #office-connect-article h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.65rem !important;
          line-height: 1.35 !important;
          font-weight: 700 !important;
          color: #111827 !important;
          margin: 0 0 1.25rem !important;
        }

        #office-connect-article h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.2rem !important;
          line-height: 1.45 !important;
          font-weight: 700 !important;
          color: #111827 !important;
          margin: 0 0 0.7rem !important;
        }

        /* =========================================
           ARTICLE SECTIONS
        ========================================= */

        #office-connect-article .article-section {
          margin-bottom: 2.75rem !important;
        }

        #office-connect-article .article-section:last-child {
          margin-bottom: 0 !important;
        }

        #office-connect-article .introduction {
          margin-bottom: 3rem !important;
        }

        #office-connect-article .introduction p:last-child {
          margin-bottom: 0 !important;
        }

        /* =========================================
           TABLE OF CONTENTS
        ========================================= */

        #office-connect-article .table-of-contents {
          margin-bottom: 3rem !important;
          padding: 1.5rem 1.75rem !important;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }

        #office-connect-article .table-of-contents h3 {
          font-size: 1.3rem !important;
          margin-bottom: 1rem !important;
        }

        #office-connect-article .table-of-contents ol {
          margin: 0 !important;
          padding-left: 1.5rem !important;
        }

        #office-connect-article .table-of-contents li {
          font-family: 'Manrope', sans-serif;
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 0.5rem;
          color: #374151;
        }

        #office-connect-article .table-of-contents li:last-child {
          margin-bottom: 0;
        }

        #office-connect-article .table-of-contents a {
          color: #2563eb;
          text-decoration: none;
        }

        #office-connect-article .table-of-contents a:hover {
          text-decoration: underline;
        }

        /* =========================================
           SUBSECTIONS
        ========================================= */

        #office-connect-article .subsection-group {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        #office-connect-article .subsection {
          margin: 0 !important;
          padding: 0 !important;
        }

        /* =========================================
           ARTICLE IMAGES
        ========================================= */

        #office-connect-article .article-image {
          width: 100%;
          margin: 1.75rem 0 2rem !important;
          text-align: center;
        }

        #office-connect-article .article-image img {
          display: block;
          width: 100%;
          max-width: 900px;
          height: auto;
          margin: 0 auto;
          border-radius: 8px;
          object-fit: contain;
          cursor: zoom-in;
          transition: opacity 0.2s ease;
        }

        #office-connect-article .article-image img:hover {
          opacity: 0.92;
        }

        #office-connect-article .image-caption {
          max-width: 900px;
          margin: 0.6rem auto 0;
          font-family: 'Manrope', sans-serif;
          font-size: 13px !important;
          line-height: 1.5 !important;
          font-style: italic;
          color: #6b7280 !important;
          text-align: center;
        }

        /* =========================================
           IMAGE LIGHTBOX
           Rendered through a React Portal so it
           appears over the current viewport instead
           of inside the article layout.
        ========================================= */

        .image-lightbox {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          width: 100vw;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: rgba(0, 0, 0, 0.88);
          box-sizing: border-box;
        }

        .image-lightbox-content {
          position: relative;
          width: auto;
          max-width: 92vw;
          max-height: 92vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .image-lightbox img {
          display: block;
          width: auto;
          height: auto;
          max-width: 90vw;
          max-height: 82vh;
          object-fit: contain;
          border-radius: 6px;
        }

        .image-lightbox-close {
          position: absolute;
          top: -18px;
          right: -18px;
          z-index: 3;
          width: 40px;
          height: 40px;
          border: none;
          border-radius: 50%;
          background: #ffffff;
          color: #111827;
          font-size: 26px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-lightbox-caption {
          margin: 12px 0 0 !important;
          max-width: 850px;
          font-family: 'Manrope', sans-serif;
          font-size: 13px !important;
          line-height: 1.5 !important;
          font-style: italic;
          color: #ffffff !important;
          text-align: center;
        }

        /* =========================================
           COMPARISON TABLE
        ========================================= */

        #office-connect-article .comparison-table-wrapper {
          width: 100%;
          overflow-x: auto;
          margin: 2rem 0 1rem !important;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }

        #office-connect-article .comparison-table {
          width: 100%;
          min-width: 720px;
          border-collapse: collapse;
          font-family: 'Manrope', sans-serif;
          background: #ffffff;
        }

        #office-connect-article .comparison-table th,
        #office-connect-article .comparison-table td {
          padding: 0.85rem 1rem;
          border-bottom: 1px solid #e5e7eb;
          text-align: left;
          vertical-align: top;
          font-size: 14px;
          line-height: 1.55;
        }

        #office-connect-article .comparison-table th {
          font-weight: 700;
          background: #f8fafc;
          color: #111827;
        }

        #office-connect-article .comparison-table td {
          color: #374151;
        }

        #office-connect-article .comparison-table tr:last-child td {
          border-bottom: none;
        }

        #office-connect-article .comparison-table .yes {
          font-weight: 600;
        }

        #office-connect-article .comparison-table .no {
          color: #6b7280;
        }

        /* =========================================
           QUOTE
        ========================================= */

        #office-connect-article .article-quote {
          margin: 2rem 0 !important;
          padding: 0 0 0 1.25rem !important;
          border-left: 3px solid #9ca3af;
        }

        #office-connect-article .article-quote p {
          font-style: italic !important;
          color: #374151 !important;
          margin-bottom: 0 !important;
        }

        /* =========================================
           CTA BUTTONS
        ========================================= */

        #office-connect-article .article-cta-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-top: 1.25rem;
        }

        #office-connect-article .article-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.25rem;
          border-radius: 8px;
          font-family: 'Manrope', sans-serif;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.4;
          border: 1px solid #0060b4;
          background: #0060b4;
          color: #ffffff;
          cursor: pointer;
          transition:
            background-color 0.2s ease,
            border-color 0.2s ease;
        }

        #office-connect-article .article-cta-button:hover {
          background: #004f96;
          border-color: #004f96;
        }

        #office-connect-article .article-cta-button.secondary {
          background: #ffffff;
          color: #0060b4;
        }

        #office-connect-article .article-cta-button.secondary:hover {
          background: #f0f7ff;
        }

        /* =========================================
           RESPONSIVE
        ========================================= */

        @media (max-width: 768px) {
          #office-connect-article h2 {
            font-size: 1.45rem !important;
          }

          #office-connect-article h3 {
            font-size: 1.1rem !important;
          }

          #office-connect-article p,
          #office-connect-article li {
            font-size: 15px !important;
          }

          #office-connect-article .article-section {
            margin-bottom: 2.5rem !important;
          }

          #office-connect-article .article-image {
            margin: 1.5rem 0 1.75rem !important;
          }

          #office-connect-article .image-caption {
            font-size: 12px !important;
          }

          #office-connect-article .article-cta-button {
            width: 100%;
          }

          .image-lightbox {
            padding: 1rem;
          }

          .image-lightbox-content {
            max-width: 96vw;
            max-height: 90vh;
          }

          .image-lightbox img {
            max-width: 94vw;
            max-height: 78vh;
          }

          .image-lightbox-close {
            top: -10px;
            right: -10px;
          }

          #office-connect-article .table-of-contents {
            padding: 1.25rem !important;
          }
        }
      `}</style>

      <div id="office-connect-article">

        {/* =========================================
            INTRODUCTION
        ========================================= */}

        <section className="introduction">
          <p>
            For decades, "business email" has meant one predictable thing: a
            mailbox parked on a mail server, reached through webmail software —
            platforms like SmarterMail, Zimbra Collaboration, or Rediffmail
            Enterprise, among others, depending on who's doing the hosting.
            It's dependable. It's inexpensive. And for a very long time, that
            combination was more than enough to keep a small business running.
          </p>

          <p>
            But the moment a team grows past a handful of people, plain webmail
            starts to buckle under its own limitations — and this isn't really
            about which specific vendor is running underneath. It's a
            category-wide problem. Messages that need a follow-up quietly
            disappear into the scroll. File sharing has no real guardrails. A
            request buried three replies deep in a thread has no owner, no
            deadline, and no way of becoming tracked work without copying it
            into an entirely separate tool.
          </p>

          <p>
            This article walks through what traditional business email hosting
            does well, where its architecture starts to show its age regardless
            of which platform is behind it, and how a consolidated workspace
            like OfficeConnect closes those gaps — without the licensing
            complexity or per-seat sticker shock of a full enterprise suite.
          </p>

          <p>
            Whether you're evaluating professional email hosting for a growing
            team or specifically hunting for secure business email hosting
            that won't outgrow you in a year, this comparison should help you
            understand exactly what you're choosing between.
          </p>
        </section>

        {/* =========================================
            TABLE OF CONTENTS
        ========================================= */}

        <div className="table-of-contents">
          <h3>Table of Contents</h3>

          <ol>
            <li>
              <a
                href="#traditional-hosting"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('traditional-hosting')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                What Is Traditional Business Email Hosting?
              </a>
            </li>

            <li>
              <a
                href="#traditional-shortcomings"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('traditional-shortcomings')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                Where Traditional Webmail Falls Short
              </a>
            </li>

            <li>
              <a
                href="#comparison"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('comparison')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                Traditional Webmail vs Microsoft 365 vs OfficeConnect
              </a>
            </li>

            <li>
              <a
                href="#officeconnect-gap"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('officeconnect-gap')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                How OfficeConnect Closes the Gap
              </a>
            </li>

            <li>
              <a
                href="#security"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('security')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                What Makes Business Email Actually Secure
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('pricing')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                Business Email Pricing, Realistically
              </a>
            </li>

            <li>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('faq')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
              >
                Frequently Asked Questions
              </a>
            </li>
          </ol>
        </div>

        {/* =========================================
            TRADITIONAL BUSINESS EMAIL HOSTING
        ========================================= */}

        <section
          className="article-section"
          id="traditional-hosting"
        >
          <h2>
            What Is Traditional Business Email Hosting?
          </h2>

          <p>
            Most businesses running their own domain email are, underneath the
            branding, using one of a small number of mail server platforms. A
            few show up constantly across hosting providers and IT resellers,
            especially in India: self-hosted mail servers built as lower-cost
            alternatives to Microsoft Exchange, open-source collaboration
            suites that add some chat and file-sharing on top of mail, and
            India-hosted webmail services built around local data residency and
            lower per-mailbox pricing.
          </p>

          <p>
            Whatever the specific platform, the job description is largely the
            same, and each does that job competently: accept mail over SMTP,
            store it, retrieve it over IMAP or POP3, and expose a browser-based
            inbox on top. That narrow focus is exactly what made this category
            the default choice for secure email for small business for so long.
            Licensing is cheap, uptime is generally solid, and none of these
            platforms demand much configuration overhead to get a working
            @yourcompany.com inbox running.
          </p>

          <p>
            Interestingly, the vendors in this space tend to compete with each
            other on the same narrow ground. SmarterTools, for instance,
            publishes its own competitive comparisons for SmarterMail against
            Microsoft Exchange, IceWarp, Axigen, MailEnable, and others — and
            the battles are fought almost entirely over protocol support,
            licensing cost, and ease of server deployment. Those are legitimate
            concerns for an IT administrator, but a completely different
            battle from the one this article is actually about: what happens to
            a request, a file, or a task after the message lands in someone's
            inbox.
          </p>

          <p>
            The trouble starts once a business needs that inbox to do more than
            just file things away. Here's a closer look at how three commonly
            deployed platforms in this category actually differ from one
            another:
          </p>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>What it is</th>
                  <th>Typical buyer</th>
                  <th>Built-in extras</th>
                  <th>Where it still stops</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>
                    <strong>SmarterMail</strong>
                  </td>
                  <td>
                    Windows/Linux mail server software, licensed per server,
                    not per seat.
                  </td>
                  <td>
                    Hosting providers, ISPs, and SMBs wanting a cheaper
                    Exchange alternative.
                  </td>
                  <td>
                    Email, calendar, contacts, mobile access, and related
                    mail-server capabilities.
                  </td>
                  <td>
                    No task/project tracking, no file governance, no follow-up
                    automation.
                  </td>
                </tr>

                <tr>
                  <td>
                    <strong>Zimbra Collaboration</strong>
                  </td>
                  <td>
                    Open-source collaboration suite (self-hosted, cloud, or
                    hybrid), with a commercial edition.
                  </td>
                  <td>
                    Businesses, telecoms, and public-sector bodies wanting an
                    open, auditable platform.
                  </td>
                  <td>
                    Chat (Zimbra Talk), file sharing (Zimbra Drive), and
                    third-party integrations via "zimlets".
                  </td>
                  <td>
                    Zimlets extend it, but workflow tracking and file governance
                    still need third-party add-ons.
                  </td>
                </tr>

                <tr>
                  <td>
                    <strong>Rediffmail Enterprise</strong>
                  </td>
                  <td>
                    India-hosted business webmail service.
                  </td>
                  <td>
                    Indian SMEs prioritizing India data residency and low cost.
                  </td>
                  <td>
                    Spam and antivirus filtering, calendar sync, and mobile
                    apps.
                  </td>
                  <td>
                    Collaboration is largely limited to email and calendar; the
                    strength is compliance and price.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <em>
              Comparison based on each vendor's own public documentation and
              pricing pages.
            </em>
          </p>
        </section>

        {/* =========================================
            WHERE TRADITIONAL WEBMAIL FALLS SHORT
        ========================================= */}

        <section
          className="article-section"
          id="traditional-shortcomings"
        >
          <h2>
            Where Traditional Webmail Falls Short
          </h2>

          <p>
            The limitations of basic webmail rarely surface on day one. They
            tend to accumulate quietly, once a team grows past a handful of
            people and the inbox becomes, by default, the place where work gets
            requested, approved, and — just as often — forgotten. This shows up
            the same way regardless of which traditional platform is running
            underneath.
          </p>

          <div className="subsection-group">
            <div className="subsection">
              <h3>
                No follow-up memory
              </h3>

              <p>
                A basic inbox has no concept of unfinished business. If you send
                a proposal on Tuesday and hear nothing by Friday, that's
                entirely on you to remember, track, and chase.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Files shared, then forgotten
              </h3>

              <p>
                Attachments sent as email have no expiry date, no access log,
                and no way to revoke access once they're out. Send a sensitive
                contract to the wrong recipient, and there's no undo button.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Requests become untracked work
              </h3>

              <p>
                An approval request or an action item buried inside a long
                thread has no visible status. It either gets done because
                someone happens to remember it, or it quietly doesn't — and
                nobody notices until a deadline has already slipped.
              </p>
            </div>

            <div className="subsection">
              <h3>
                No real collaboration layer
              </h3>

              <p>
                Editing a shared document usually means downloading it, editing
                it locally, and emailing it back — typically under a new file
                name, because nobody trusts "final_v2" to actually be final. A
                handful of platforms in this category offer partial fixes
                through third-party add-ons, but true in-browser co-authoring
                generally isn't part of the core product.
              </p>
            </div>

            <div className="subsection">
              <h3>
                No automation for recurring work
              </h3>

              <p>
                Weekly status reports, monthly invoices, recurring check-ins —
                a plain inbox treats every one of these as a brand-new,
                unrelated message, forcing someone to manually reconstruct the
                same workflow again and again.
              </p>
            </div>
          </div>

          <div className="article-quote">
            <p>
              "The gap isn't in sending or receiving email — every platform
              does that competently. The gap is everything that happens after a
              message lands: what gets tracked, what gets forgotten, and who's
              accountable for either." — Industry Observation
            </p>
          </div>
        </section>

        {/* =========================================
            COMPARISON
        ========================================= */}

        <section
          className="article-section"
          id="comparison"
        >
          <h2>
            Traditional Webmail vs Microsoft 365 vs OfficeConnect
          </h2>

          <p>
            Here's a side-by-side look at three widely deployed traditional
            platforms, Microsoft business email, and OfficeConnect, across the
            capabilities that actually shape a team's daily workflow.
          </p>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>SmarterMail</th>
                  <th>Zimbra Collaboration</th>
                  <th>Rediffmail Enterprise</th>
                  <th>Microsoft 365 Business</th>
                  <th>OfficeConnect</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>
                    <strong>Custom domain business email</strong>
                  </td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Webmail & mobile access</strong>
                  </td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Follow-up tracking on sent mail</strong>
                  </td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Snooze & scheduled/recurring send</strong>
                  </td>
                  <td>Limited</td>
                  <td>Limited</td>
                  <td className="no">No</td>
                  <td>Partial</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Convert email to trackable task</strong>
                  </td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>In-browser document editing</strong>
                  </td>
                  <td className="no">No</td>
                  <td>Partial, via zimlets</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>One-time view file links</strong>
                  </td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Confidential mode (watermark, block copy)</strong>
                  </td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td>Partial</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Built-in project & task management</strong>
                  </td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Browser-based meetings, no install</strong>
                  </td>
                  <td className="no">No</td>
                  <td>Partial, via integrations</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>Single sign-on / directory integration</strong>
                  </td>
                  <td>Varies by host</td>
                  <td className="yes">Yes</td>
                  <td>Varies by host</td>
                  <td className="yes">Yes</td>
                  <td className="yes">Yes</td>
                </tr>

                <tr>
                  <td>
                    <strong>India-based data residency</strong>
                  </td>
                  <td>Varies by host</td>
                  <td>Varies by host</td>
                  <td className="yes">Yes</td>
                  <td className="no">No</td>
                  <td className="yes">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <em>
              Comparison reflects standard/basic tiers as commonly offered by
              these platforms and by Microsoft 365 Business; specific
              inclusions vary by provider, edition, and configuration, and is
              based on each vendor's own public documentation as of 2026.
            </em>
          </p>

          <p>
            The pattern across that table is worth naming outright: every
            traditional platform here, and even Microsoft's entry-level
            business tier, excels at the mechanics of sending and receiving
            mail. None of them were designed around accountability — around
            making sure a request, a file, or a task doesn't quietly
            evaporate.
          </p>
        </section>

        {/* =========================================
            OFFICECONNECT
        ========================================= */}

        <section
          className="article-section"
          id="officeconnect-gap"
        >
          <h2>
            How OfficeConnect Closes the Gap
          </h2>

          <p>
            OfficeConnect isn't positioned as just another mailbox — it's built
            around the premise that email is where work <em>starts</em>, not
            where it should quietly go to die. Instead of stitching together
            five or six separate subscriptions on top of a mail server, it
            consolidates six capabilities into a single workspace.
          </p>

          <div className="subsection-group">

            {/* Business Mail */}
            <div className="subsection">
              <h3>
                Business Mail That Remembers
              </h3>

              <p>
                Snooze a message until you're ready to deal with it. Schedule a
                send for 9 a.m. tomorrow, or set up a recurring send for that
                weekly status update. Most importantly, the platform
                automatically flags messages that went out and never got a
                reply, so follow-ups happen because the system remembered — not
                because you happened to.
              </p>

              <div className="article-image">
                <img
                  src={officeConnectInbox}
                  alt="OfficeConnect inbox interface showing business email management and follow-up features"
                  loading="lazy"
                  onClick={() =>
                    openImage(
                      officeConnectInbox,
                      'OfficeConnect inbox interface showing business email management and follow-up features'
                    )
                  }
                />

                <p className="image-caption">
                  OfficeConnect inbox interface showing business email
                  management and follow-up features.
                </p>
              </div>
            </div>

            {/* OfficeDrive */}
            <div className="subsection">
              <h3>
                OfficeDrive With Real Controls
              </h3>

              <p>
                File sharing gets the guardrails that plain email attachments
                never had, whatever platform they came from: password-protected
                links, one-time view access, time-limited expiry, and a complete
                audit trail on every share. Department folders keep sensitive
                material scoped to the teams that actually need it.
              </p>

              <div className="article-image">
                <img
                  src={officeConnectFileSharingControls}
                  alt="OfficeConnect file sharing controls showing secure access, permissions, and sharing options"
                  loading="lazy"
                  onClick={() =>
                    openImage(
                      officeConnectFileSharingControls,
                      'OfficeConnect file sharing controls showing secure access, permissions, and sharing options'
                    )
                  }
                />

                <p className="image-caption">
                  OfficeConnect file sharing controls showing secure access,
                  permissions, and sharing options.
                </p>
              </div>

              <p>
                The same file view exposes granular sharing controls per
                document — who has access, when a link was opened, and a
                running activity log that captures every verification step a
                recipient goes through before they can view a file.
              </p>

              <div className="article-image">
                <img
                  src={officeConnectOfficeDriveFiles}
                  alt="OfficeConnect OfficeDrive interface displaying shared business files and document management features"
                  loading="lazy"
                  onClick={() =>
                    openImage(
                      officeConnectOfficeDriveFiles,
                      'OfficeConnect OfficeDrive interface displaying shared business files and document management features'
                    )
                  }
                />

                <p className="image-caption">
                  OfficeConnect OfficeDrive interface displaying shared
                  business files and document management features.
                </p>
              </div>
            </div>

            {/* Docs */}
            <div className="subsection">
              <h3>
                Docs, Sheets & Slides In-Browser
              </h3>

              <p>
                Open an attachment straight from an email and edit it directly
                in the browser — no download, no desktop suite, and none of the
                extra configuration a traditional platform might otherwise
                require just to get partial co-authoring working.
              </p>
            </div>

            {/* WorkHub */}
            <div className="subsection">
              <h3>
                WorkHub for Accountability
              </h3>

              <p>
                Convert any email into a tracked task with an owner, a status,
                and a deadline attached. Projects can be viewed as a Kanban
                board or a flat list, complete with progress bars, overdue
                counts, and a daily "My Day" summary so nothing sits forgotten
                in someone's queue.
              </p>

              <div className="article-image">
                <img
                  src={officeConnectWorkhubProjects}
                  alt="OfficeConnect WorkHub project interface showing tasks, project progress, and team workflow management"
                  loading="lazy"
                  onClick={() =>
                    openImage(
                      officeConnectWorkhubProjects,
                      'OfficeConnect WorkHub project interface showing tasks, project progress, and team workflow management'
                    )
                  }
                />

                <p className="image-caption">
                  OfficeConnect WorkHub project interface showing tasks,
                  project progress, and team workflow management.
                </p>
              </div>

              <p>
                Spin up a browser-based video call in seconds, with guest links
                that let external participants join without creating an
                account or installing anything — something most traditional
                webmail platforms only offer, if at all, through a third-party
                integration.
              </p>

              <div className="article-image">
                <img
                  src={officeConnectMeetings}
                  alt="OfficeConnect browser-based meeting interface for online business video calls"
                  loading="lazy"
                  onClick={() =>
                    openImage(
                      officeConnectMeetings,
                      'OfficeConnect browser-based meeting interface for online business video calls'
                    )
                  }
                />

                <p className="image-caption">
                  OfficeConnect browser-based meeting interface for online
                  business video calls.
                </p>
              </div>
            </div>

            {/* NetGains ID */}
            <div className="subsection">
              <h3>
                NetGains ID
              </h3>

              <p>
                One identity spans the entire workspace — plug in an existing
                directory (AD/LDAP) or use OfficeConnect's own, with single
                sign-on, two-factor authentication, and a unified audit trail
                across mail, files, and tasks. For businesses with data
                residency requirements — often the same requirement that draws
                Indian teams toward India-hosted email providers in the first
                place — OfficeConnect runs on NetGains' own FlexCloud
                infrastructure, co-located at NTT's Mumbai data center,
                meaning no hyperscaler sits in the data path at any point.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================
            SECURITY
        ========================================= */}

        <section
          className="article-section"
          id="security"
        >
          <h2>
            What Makes Business Email Actually Secure
          </h2>

          <p>
            "Secure email service for business" gets thrown around loosely in
            marketing copy. In practice, secure business email hosting should
            mean more than a marketing label — a genuinely secure provider
            should be able to point to specific, verifiable mechanisms, not
            just the word "secure" printed somewhere on a pricing page.
          </p>

          <div className="subsection-group">
            <div className="subsection">
              <h3>
                Encryption in transit
              </h3>

              <p>
                Mail should move between servers over TLS-encrypted connections,
                not merely display a padlock icon on the login screen.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Domain authentication
              </h3>

              <p>
                SPF, DKIM, and DMARC need to be configured correctly to prevent
                someone else from spoofing your domain and sending fraudulent
                mail that appears to come from your company.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Multi-factor authentication
              </h3>

              <p>
                A second verification step beyond a password — ideally
                enforced organization-wide rather than left as an optional
                toggle each employee may or may not switch on.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Granular access control
              </h3>

              <p>
                The ability to specify precisely who can view, edit, or download
                a given file, and to see a record of when that access was
                actually exercised — the same kind of visibility shown in the
                sharing panel above.
              </p>
            </div>
          </div>

          <p>
            When evaluating secure business email providers, whatever platform
            they're currently running underneath, it's worth asking about each
            of these individually rather than accepting "enterprise-grade" as
            a sufficient answer on its own.
          </p>
        </section>

        {/* =========================================
            PRICING
        ========================================= */}

        <section
          className="article-section"
          id="pricing"
        >
          <h2>
            Business Email Pricing, Realistically
          </h2>

          <p>
            Business email pricing spans a genuinely wide range. India-hosted
            webmail plans can cost only a few dollars per mailbox each month,
            and self-hosted mail server deployments carry their own licensing
            and admin overhead rather than a per-seat subscription. Full
            productivity suites like Google Workspace or Microsoft 365
            Business cost considerably more once collaboration features, file
            storage, and meeting tools are factored in, and those costs tend to
            climb further as add-ons get layered on to cover gaps in the base
            plan.
          </p>

          <p>
            <strong>Where OfficeConnect fits:</strong> the platform is
            positioned to deliver comparable core capability to major
            productivity suites at a meaningfully lower cost — the idea being
            that a business shouldn't need to stack four or five separate
            subscriptions, or maintain its own mail server, just to get mail,
            files, docs, tasks, and meetings working together. Reach out for a
            quote tailored to your team size rather than estimating from a
            generic price list.
          </p>
        </section>

        {/* =========================================
            FAQ
        ========================================= */}

        <section
          className="article-section"
          id="faq"
        >
          <h2>
            Frequently Asked Questions
          </h2>

          <div className="subsection-group">
            <div className="subsection">
              <h3>
                What is the best email hosting for small business?
              </h3>

              <p>
                The right answer depends on what a small business actually
                needs beyond a working inbox. Traditional webmail hosting is
                inexpensive and handles sending and receiving competently, but
                growing teams typically need follow-up tracking, file-sharing
                controls, and task management layered on top — which is where a
                unified platform like OfficeConnect starts to earn its keep.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Is Microsoft business email secure?
              </h3>

              <p>
                Microsoft 365 offers a solid security baseline — encryption,
                authentication, and compliance tooling are all present. But
                real-world security also hinges on configuration choices, data
                residency requirements, and whether features like granular
                file-sharing controls are even included on your specific plan
                tier.
              </p>
            </div>

            <div className="subsection">
              <h3>
                How does OfficeConnect compare to open-source or self-hosted
                collaboration suites?
              </h3>

              <p>
                Some of these platforms go further than others on collaboration,
                adding basic chat and file sharing plus third-party
                integrations. But task tracking, file governance with a full
                audit trail, and true in-browser co-authoring generally still
                aren't native — which is exactly the layer OfficeConnect adds.
              </p>
            </div>

            <div className="subsection">
              <h3>
                We're already on an India-hosted email provider for data
                residency. Does OfficeConnect offer that too?
              </h3>

              <p>
                Yes. OfficeConnect runs on NetGains' own FlexCloud
                infrastructure, co-located at NTT's Mumbai data center, so data
                residency doesn't have to be traded off against getting a
                modern collaboration layer.
              </p>
            </div>

            <div className="subsection">
              <h3>
                What makes an email service secure for business?
              </h3>

              <p>
                Look for TLS encryption in transit, domain authentication
                (SPF/DKIM/DMARC), multi-factor authentication, granular access
                controls on shared files, and a clear, timestamped audit trail —
                not just a password screen guarding the inbox.
              </p>
            </div>

            <div className="subsection">
              <h3>
                What is the difference between webmail and a business email
                platform?
              </h3>

              <p>
                Webmail typically handles sending, receiving, and folder
                storage, plus whatever collaboration extras a particular
                vendor happens to bundle in. A business email platform adds the
                surrounding layer — task tracking, file governance, meetings,
                and identity management — which most webmail hosting was never
                architected to provide as its core product.
              </p>
            </div>

            <div className="subsection">
              <h3>
                Can an existing mailbox be migrated to OfficeConnect?
              </h3>

              <p>
                Yes — moving from any webmail-hosted inbox generally involves
                exporting existing mail and contacts and importing them into
                the new platform, with DNS records (MX, SPF, DKIM) updated to
                point to OfficeConnect once the migration is verified. Guided
                migration support is available to avoid downtime during the
                switch.
              </p>
            </div>
          </div>

          {/* =========================================
              FINAL CTA
          ========================================= */}

          <div className="article-cta">
            <h3>
              Ready for Email That Does More Than Send and Receive?
            </h3>

            <p>
              See how OfficeConnect brings mail, files, documents, tasks,
              meetings, and identity into one secure workspace — built for
              teams that have outgrown their basic webmail setup.
            </p>

            <div className="article-cta-buttons">
              <button
                type="button"
                className="article-cta-button"
                onClick={() => onNavigate?.('service/officeconnect')}
              >
                Explore OfficeConnect →
              </button>

              <button
                type="button"
                className="article-cta-button secondary"
                onClick={() => onNavigate?.('contact?service=officeconnect')}
              >
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* =========================================
            IMAGE LIGHTBOX
        ========================================= */}

      </div>

      {selectedImage &&
        createPortal(
          <div
            className="image-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded article image"
            onClick={closeImage}
          >
            <div
              className="image-lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="image-lightbox-close"
                onClick={closeImage}
                aria-label="Close expanded image"
              >
                ×
              </button>

              <img
                src={selectedImage}
                alt={selectedImageAlt}
              />

              <p className="image-lightbox-caption">
                {selectedImageAlt}.
              </p>
            </div>
          </div>,
          document.body
        )}
    </BlogLayout>
  );
}