import { BlogLayout } from '../BlogLayout';

interface Microsoft365VsGoogleWorkspaceProps {
  onBack?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
}

export function Microsoft365VsGoogleWorkspace({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: Microsoft365VsGoogleWorkspaceProps) {
  // For V2 blog system, render ONLY content (no BlogLayout wrapper)
  // The V2 ArticleContent component provides its own article structure
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap');

        #m365-vs-gworkspace-content {
          font-family: 'Manrope', sans-serif;
        }

        /* Body text */
        #m365-vs-gworkspace-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.75 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #m365-vs-gworkspace-content ul,
        #m365-vs-gworkspace-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
        }

        #m365-vs-gworkspace-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Main section headings */
        #m365-vs-gworkspace-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.65rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.75rem !important;
          margin-bottom: 1.25rem !important;
        }

        /* Subheadings */
        #m365-vs-gworkspace-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.75rem !important;
        }

        #m365-vs-gworkspace-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.1rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.45 !important;
          margin-top: 1.25rem !important;
          margin-bottom: 0.65rem !important;
        }

        /* Strong text */
        #m365-vs-gworkspace-content strong,
        #m365-vs-gworkspace-content .font-semibold {
          font-weight: 700 !important;
        }

        /* Article sections - remove excessive borders */
        #m365-vs-gworkspace-content .article-section {
          padding-left: 0 !important;
          border-left: none !important;
        }

        /* First paragraph */
        #m365-vs-gworkspace-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        @media (max-width: 640px) {
          #m365-vs-gworkspace-content h2 {
            font-size: 1.4rem !important;
          }

          #m365-vs-gworkspace-content h3 {
            font-size: 1.15rem !important;
          }

          #m365-vs-gworkspace-content h4 {
            font-size: 1rem !important;
          }

          #m365-vs-gworkspace-content p,
          #m365-vs-gworkspace-content li {
            font-size: 15px !important;
          }
        }
      `}</style>

      <div id="m365-vs-gworkspace-content">

        {/* Introduction */}
        <div className="mb-10">

          <p className="text-lg leading-relaxed mb-5 first-paragraph">
            Choosing between Microsoft 365 and Google Workspace is one of the most critical decisions your business will make for productivity infrastructure. Both platforms offer comprehensive suites of tools, but they differ significantly in features, pricing, integration capabilities, and overall approach.
          </p>

          <p className="text-lg leading-relaxed">
            This detailed comparison will help you understand the strengths and weaknesses of each platform, enabling you to make an informed decision based on your organization's specific needs.
          </p>

        </div>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-10">

          <h2 className="text-xl font-semibold text-gray-900 mb-5">
            Table of Contents
          </h2>

          <ol className="space-y-3 text-gray-700">

            <li className="flex gap-3">
              <span className="font-semibold">1.</span>
              <a
                href="#platform-overview"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('platform-overview')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Platform Overview
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">2.</span>
              <a
                href="#core-apps"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('core-apps')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Core Applications Comparison
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">3.</span>
              <a
                href="#collaboration"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('collaboration')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Collaboration and Communication
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">4.</span>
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
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Pricing Comparison
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">5.</span>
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
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Security and Compliance
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">6.</span>
              <a
                href="#integration"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('integration')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Integration and Extensibility
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">7.</span>
              <a
                href="#user-experience"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('user-experience')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                User Experience and Learning Curve
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">8.</span>
              <a
                href="#migration"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('migration')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Migration and Deployment
              </a>
            </li>

            <li className="flex gap-3">
              <span className="font-semibold">9.</span>
              <a
                href="#which-platform"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('which-platform')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Which Platform is Right for Your Business?
              </a>
            </li>

          </ol>

        </div>

        {/* Section 1 */}
        <div className="article-section mb-12" id="platform-overview">

          <h2 className="font-semibold text-2xl mb-6">
            Platform Overview
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Microsoft 365
          </h3>

          <p className="leading-relaxed mb-5">
            Microsoft 365 (formerly Office 365) combines the traditional Office applications—Word, Excel, PowerPoint, and Outlook—with cloud services like OneDrive, SharePoint, and Teams. It's designed for businesses that need powerful desktop applications alongside cloud collaboration tools.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Google Workspace
          </h3>

          <p className="leading-relaxed">
            Google Workspace (formerly G Suite) focuses on cloud-native applications including Gmail, Google Drive, Docs, Sheets, Slides, and Meet. It emphasizes real-time collaboration and simplicity, with all applications designed to work primarily through web browsers.
          </p>

        </div>

        {/* Section 2 */}
        <div className="article-section mb-12" id="core-apps">

          <h2 className="font-semibold text-2xl mb-6">
            Core Applications Comparison
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Email and Calendar
          </h3>

          <p className="leading-relaxed mb-5">
            <span className="font-semibold">Microsoft 365:</span> Outlook provides a feature-rich email client with advanced organization tools, rules, and deep integration with other Office applications. The desktop version offers offline capabilities and powerful search features.
          </p>

          <p className="leading-relaxed mb-6">
            <span className="font-semibold">Google Workspace:</span> Gmail's web-based interface is intuitive and fast, with excellent spam filtering and smart features like priority inbox and automatic categorization. Google Calendar integrates seamlessly with Gmail and other Google services.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Document Creation and Editing
          </h3>

          <p className="leading-relaxed mb-5">
            <span className="font-semibold">Microsoft 365:</span> Word, Excel, and PowerPoint remain the industry standard for document creation, offering unmatched formatting control, advanced features, and compatibility with existing documents.
          </p>

          <p className="leading-relaxed mb-6">
            <span className="font-semibold">Google Workspace:</span> Google Docs, Sheets, and Slides prioritize simplicity and real-time collaboration. While they have fewer advanced features than Microsoft's offerings, they excel at multi-user editing and accessibility.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Storage and File Management
          </h3>

          <p className="leading-relaxed mb-5">
            <span className="font-semibold">Microsoft 365:</span> OneDrive provides cloud storage with deep integration into Windows and Office applications. SharePoint offers enterprise-grade document management with version control and workflows.
          </p>

          <p className="leading-relaxed">
            <span className="font-semibold">Google Workspace:</span> Google Drive excels at file sharing and collaboration with intuitive permissions and real-time co-editing. Its search capabilities are particularly strong thanks to Google's search expertise.
          </p>

        </div>

        {/* Section 3 */}
        <div className="article-section mb-12" id="collaboration">

          <h2 className="font-semibold text-2xl mb-6">
            Collaboration and Communication
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Video Conferencing
          </h3>

          <p className="leading-relaxed mb-5">
            <span className="font-semibold">Microsoft 365:</span> Microsoft Teams integrates chat, video calls, file sharing, and app integration in one platform. It's particularly strong for organizations already using Office applications.
          </p>

          <p className="leading-relaxed mb-6">
            <span className="font-semibold">Google Workspace:</span> Google Meet offers reliable video conferencing with features like live captions, breakout rooms, and easy screen sharing. It integrates seamlessly with Calendar and Gmail.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Team Collaboration
          </h3>

          <p className="leading-relaxed mb-5">
            <span className="font-semibold">Microsoft 365:</span> Teams serves as a central hub for collaboration with channels, threaded conversations, and extensive third-party integrations. It's ideal for larger organizations with complex team structures.
          </p>

          <p className="leading-relaxed">
            <span className="font-semibold">Google Workspace:</span> Google Chat provides straightforward team messaging with spaces for different projects. While simpler than Teams, it's easier to learn and more lightweight.
          </p>

        </div>

        {/* Section 4 */}
        <div className="article-section mb-12" id="pricing">

          <h2 className="font-semibold text-2xl mb-6">
            Pricing Comparison
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Microsoft 365 Pricing
          </h3>

          <p className="leading-relaxed mb-6">
            Microsoft 365 offers several business plans starting at $6/user/month for basic features up to $22/user/month for advanced security and compliance features. Enterprise plans provide additional customization and advanced capabilities.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Google Workspace Pricing
          </h3>

          <p className="leading-relaxed mb-6">
            Google Workspace plans range from $6/user/month for Business Starter to $18/user/month for Business Plus. Enterprise plans offer custom pricing with enhanced security and unlimited storage.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Value Considerations
          </h3>

          <p className="leading-relaxed">
            Both platforms offer competitive pricing, but the true value depends on your specific needs. Microsoft 365 typically provides better value for organizations requiring advanced desktop applications, while Google Workspace may be more cost-effective for companies prioritizing cloud collaboration.
          </p>

        </div>

        {/* Section 5 */}
        <div className="article-section mb-12" id="security">

          <h2 className="font-semibold text-2xl mb-6">
            Security and Compliance
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Microsoft 365 Security
          </h3>

          <p className="leading-relaxed mb-6">
            Microsoft 365 provides comprehensive security features including Advanced Threat Protection, Data Loss Prevention, encryption, and extensive compliance certifications. It's particularly strong for enterprises with complex security requirements.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Google Workspace Security
          </h3>

          <p className="leading-relaxed mb-6">
            Google Workspace offers robust security with two-factor authentication, endpoint management, data loss prevention, and comprehensive audit logs. Google's security infrastructure benefits from the company's expertise in protecting its own services.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Compliance Certifications
          </h3>

          <p className="leading-relaxed">
            Both platforms maintain extensive compliance certifications including GDPR, HIPAA, SOC 2, and ISO 27001. Microsoft 365 typically offers more granular compliance controls, while Google Workspace provides strong baseline security with simpler management.
          </p>

        </div>

        {/* Section 6 */}
        <div className="article-section mb-12" id="integration">

          <h2 className="font-semibold text-2xl mb-6">
            Integration and Extensibility
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Microsoft 365 Integrations
          </h3>

          <p className="leading-relaxed mb-6">
            Microsoft 365 integrates deeply with Windows environments and offers extensive APIs for custom development. The Power Platform (Power Apps, Power Automate, Power BI) provides powerful low-code solutions for business processes.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Google Workspace Integrations
          </h3>

          <p className="leading-relaxed mb-6">
            Google Workspace excels at third-party integrations with thousands of apps available in the Google Workspace Marketplace. Google Apps Script enables custom automation and integration with Google services.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Developer Ecosystem
          </h3>

          <p className="leading-relaxed">
            Both platforms offer robust developer tools and APIs. Microsoft's ecosystem is more extensive for enterprise development, while Google's tools are often simpler to implement for web-based integrations.
          </p>

        </div>

        {/* Section 7 */}
        <div className="article-section mb-12" id="user-experience">

          <h2 className="font-semibold text-2xl mb-6">
            User Experience and Learning Curve
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Microsoft 365
          </h3>

          <p className="leading-relaxed mb-6">
            Organizations already using Office applications will find Microsoft 365 familiar. However, the platform's extensive features can create a steeper learning curve for new users, particularly when utilizing advanced capabilities.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Google Workspace
          </h3>

          <p className="leading-relaxed mb-6">
            Google Workspace's web-first approach and simplified interfaces make it easier for new users to get started. The learning curve is generally gentler, though advanced features may require exploration to discover.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Training and Support
          </h3>

          <p className="leading-relaxed">
            Both platforms offer extensive documentation, training resources, and support options. Microsoft 365 benefits from decades of enterprise support infrastructure, while Google Workspace provides strong community support and intuitive help systems.
          </p>

        </div>

        {/* Section 8 */}
        <div className="article-section mb-12" id="migration">

          <h2 className="font-semibold text-2xl mb-6">
            Migration and Deployment
          </h2>

          <h3 className="font-semibold text-xl mb-3">
            Migrating to Microsoft 365
          </h3>

          <p className="leading-relaxed mb-6">
            Organizations can migrate email, files, and data from various sources to Microsoft 365. The process can be complex for large organizations but is well-documented with numerous migration tools available.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Migrating to Google Workspace
          </h3>

          <p className="leading-relaxed mb-6">
            Google provides migration tools for moving data from Microsoft, other email systems, and file storage platforms. The migration process is often simpler due to Google Workspace's cloud-native architecture.
          </p>

          <h3 className="font-semibold text-xl mb-3">
            Hybrid Approaches
          </h3>

          <p className="leading-relaxed">
            Some organizations use both platforms in parallel or adopt a hybrid approach. While this increases complexity, it can be valuable during transition periods or for teams with specific needs.
          </p>

        </div>

        {/* Section 9 */}
        <div className="article-section mb-12" id="which-platform">

          <h2 className="font-semibold text-2xl mb-6">
            Which Platform is Right for Your Business?
          </h2>

          <h3 className="font-semibold text-xl mb-4">
            Choose Microsoft 365 If:
          </h3>

          <ul className="pl-6 list-disc space-y-2 mb-7">
            <li>Your organization relies heavily on advanced Excel features or desktop Office applications</li>
            <li>You need extensive compliance and security controls</li>
            <li>You're already invested in the Microsoft ecosystem (Windows, Active Directory, Azure)</li>
            <li>Your industry requires sophisticated document formatting and compatibility</li>
            <li>You need powerful enterprise communication through Teams</li>
          </ul>

          <h3 className="font-semibold text-xl mb-4">
            Choose Google Workspace If:
          </h3>

          <ul className="pl-6 list-disc space-y-2 mb-7">
            <li>Real-time collaboration is your top priority</li>
            <li>You prefer cloud-native, browser-based applications</li>
            <li>Your organization values simplicity and ease of use</li>
            <li>You want superior search capabilities across documents and email</li>
            <li>Your budget is constrained and you need good value for basic productivity needs</li>
          </ul>

          <h3 className="font-semibold text-xl mb-3">
            Industry Considerations
          </h3>

          <p className="leading-relaxed">
            Microsoft 365 is often preferred in finance, legal, and healthcare due to advanced features and compliance capabilities. Google Workspace is popular in education, creative industries, and tech startups that value collaboration and agility.
          </p>

        </div>

        {/* Conclusion */}
        <div className="mb-10">

          <h2 className="font-semibold text-2xl mb-6">
            Making Your Decision
          </h2>

          <p className="leading-relaxed mb-6">
            Both Microsoft 365 and Google Workspace are excellent productivity platforms capable of meeting most business needs. The right choice depends on your organization's specific requirements, existing technology investments, budget constraints, and user preferences.
          </p>

          <p className="leading-relaxed mb-6">
            Consider conducting a pilot program with both platforms, involving representatives from different departments to gather feedback on real-world usage. This hands-on experience will provide valuable insights beyond theoretical comparisons.
          </p>

          <p className="leading-relaxed">
            <span className="font-semibold">
              Need expert guidance on choosing and implementing the right platform?
            </span>{' '}
            NetGains specializes in enterprise productivity solutions and can help you evaluate, migrate, and optimize your chosen platform. Contact us to discuss your specific requirements and learn how we can support your organization's productivity transformation.
          </p>

        </div>

      </div>
    </>
  );
}
// import { BlogLayout } from '../BlogLayout';

// interface Microsoft365VsGoogleWorkspaceProps {
//   onBack?: () => void;
//   onNext?: () => void;
//   onPrevious?: () => void;
//   hasNext?: boolean;
//   hasPrevious?: boolean;
//   nextTitle?: string;
//   previousTitle?: string;
//   nextExcerpt?: string;
//   previousExcerpt?: string;
// }

// export function Microsoft365VsGoogleWorkspace({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: Microsoft365VsGoogleWorkspaceProps) {
//   // For V2 blog system, render ONLY content (no BlogLayout wrapper)
//   // The V2 ArticleContent component provides its own article structure
//   return (
//     <>
//       <style>{`
//         /* Manrope font import */
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
//         /* Apply ONLY to this blog's all text content */
//         #m365-vs-gworkspace-content p,
//         #m365-vs-gworkspace-content li,
//         #m365-vs-gworkspace-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #m365-vs-gworkspace-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #m365-vs-gworkspace-content h1,
//         #m365-vs-gworkspace-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #m365-vs-gworkspace-content h3,
//         #m365-vs-gworkspace-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #m365-vs-gworkspace-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="m365-vs-gworkspace-content">
//         {/* Introduction */}
//         <div className="mb-8">
//           <p className="text-lg leading-relaxed mb-4 first-paragraph">
//             Choosing between Microsoft 365 and Google Workspace is one of the most critical decisions your business will make for productivity infrastructure. Both platforms offer comprehensive suites of tools, but they differ significantly in features, pricing, integration capabilities, and overall approach.
//           </p>
//           <p className="text-lg leading-relaxed">
//             This detailed comparison will help you understand the strengths and weaknesses of each platform, enabling you to make an informed decision based on your organization's specific needs.
//           </p>
//         </div>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#platform-overview" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('platform-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Platform Overview
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#core-apps" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('core-apps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Core Applications Comparison
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#collaboration" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('collaboration')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Collaboration and Communication
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">4.</span>
//               <a 
//                 href="#pricing" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Pricing Comparison
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">5.</span>
//               <a 
//                 href="#security" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('security')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Security and Compliance
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">6.</span>
//               <a 
//                 href="#integration" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('integration')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Integration and Extensibility
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">7.</span>
//               <a 
//                 href="#user-experience" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('user-experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 User Experience and Learning Curve
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">8.</span>
//               <a 
//                 href="#migration" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('migration')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Migration and Deployment
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">9.</span>
//               <a 
//                 href="#which-platform" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('which-platform')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Which Platform is Right for Your Business?
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* Section 1 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="platform-overview">
//           <h2 className="font-semibold text-2xl mb-4">Platform Overview</h2>
//           <h3 className="font-semibold text-xl mb-3">Microsoft 365</h3>
//           <p className="leading-relaxed mb-4">
//             Microsoft 365 (formerly Office 365) combines the traditional Office applications—Word, Excel, PowerPoint, and Outlook—with cloud services like OneDrive, SharePoint, and Teams. It's designed for businesses that need powerful desktop applications alongside cloud collaboration tools.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Google Workspace</h3>
//           <p className="leading-relaxed">
//             Google Workspace (formerly G Suite) focuses on cloud-native applications including Gmail, Google Drive, Docs, Sheets, Slides, and Meet. It emphasizes real-time collaboration and simplicity, with all applications designed to work primarily through web browsers.
//           </p>
//         </div>

//         {/* Section 2 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="core-apps">
//           <h2 className="font-semibold text-2xl mb-4">Core Applications Comparison</h2>
//           <h3 className="font-semibold text-xl mb-3">Email and Calendar</h3>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Microsoft 365:</span> Outlook provides a feature-rich email client with advanced organization tools, rules, and deep integration with other Office applications. The desktop version offers offline capabilities and powerful search features.
//           </p>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Google Workspace:</span> Gmail's web-based interface is intuitive and fast, with excellent spam filtering and smart features like priority inbox and automatic categorization. Google Calendar integrates seamlessly with Gmail and other Google services.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Document Creation and Editing</h3>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Microsoft 365:</span> Word, Excel, and PowerPoint remain the industry standard for document creation, offering unmatched formatting control, advanced features, and compatibility with existing documents.
//           </p>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Google Workspace:</span> Google Docs, Sheets, and Slides prioritize simplicity and real-time collaboration. While they have fewer advanced features than Microsoft's offerings, they excel at multi-user editing and accessibility.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Storage and File Management</h3>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Microsoft 365:</span> OneDrive provides cloud storage with deep integration into Windows and Office applications. SharePoint offers enterprise-grade document management with version control and workflows.
//           </p>
//           <p className="leading-relaxed">
//             <span className="font-semibold">Google Workspace:</span> Google Drive excels at file sharing and collaboration with intuitive permissions and real-time co-editing. Its search capabilities are particularly strong thanks to Google's search expertise.
//           </p>
//         </div>

//         {/* Section 3 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="collaboration">
//           <h2 className="font-semibold text-2xl mb-4">Collaboration and Communication</h2>
//           <h3 className="font-semibold text-xl mb-3">Video Conferencing</h3>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Microsoft 365:</span> Microsoft Teams integrates chat, video calls, file sharing, and app integration in one platform. It's particularly strong for organizations already using Office applications.
//           </p>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Google Workspace:</span> Google Meet offers reliable video conferencing with features like live captions, breakout rooms, and easy screen sharing. It integrates seamlessly with Calendar and Gmail.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Team Collaboration</h3>
//           <p className="leading-relaxed mb-4">
//             <span className="font-semibold">Microsoft 365:</span> Teams serves as a central hub for collaboration with channels, threaded conversations, and extensive third-party integrations. It's ideal for larger organizations with complex team structures.
//           </p>
//           <p className="leading-relaxed">
//             <span className="font-semibold">Google Workspace:</span> Google Chat provides straightforward team messaging with spaces for different projects. While simpler than Teams, it's easier to learn and more lightweight.
//           </p>
//         </div>

//         {/* Section 4 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="pricing">
//           <h2 className="font-semibold text-2xl mb-4">Pricing Comparison</h2>
//           <h3 className="font-semibold text-xl mb-3">Microsoft 365 Pricing</h3>
//           <p className="leading-relaxed mb-4">
//             Microsoft 365 offers several business plans starting at $6/user/month for basic features up to $22/user/month for advanced security and compliance features. Enterprise plans provide additional customization and advanced capabilities.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Google Workspace Pricing</h3>
//           <p className="leading-relaxed mb-4">
//             Google Workspace plans range from $6/user/month for Business Starter to $18/user/month for Business Plus. Enterprise plans offer custom pricing with enhanced security and unlimited storage.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Value Considerations</h3>
//           <p className="leading-relaxed">
//             Both platforms offer competitive pricing, but the true value depends on your specific needs. Microsoft 365 typically provides better value for organizations requiring advanced desktop applications, while Google Workspace may be more cost-effective for companies prioritizing cloud collaboration.
//           </p>
//         </div>

//         {/* Section 5 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="security">
//           <h2 className="font-semibold text-2xl mb-4">Security and Compliance</h2>
//           <h3 className="font-semibold text-xl mb-3">Microsoft 365 Security</h3>
//           <p className="leading-relaxed mb-4">
//             Microsoft 365 provides comprehensive security features including Advanced Threat Protection, Data Loss Prevention, encryption, and extensive compliance certifications. It's particularly strong for enterprises with complex security requirements.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Google Workspace Security</h3>
//           <p className="leading-relaxed mb-4">
//             Google Workspace offers robust security with two-factor authentication, endpoint management, data loss prevention, and comprehensive audit logs. Google's security infrastructure benefits from the company's expertise in protecting its own services.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Compliance Certifications</h3>
//           <p className="leading-relaxed">
//             Both platforms maintain extensive compliance certifications including GDPR, HIPAA, SOC 2, and ISO 27001. Microsoft 365 typically offers more granular compliance controls, while Google Workspace provides strong baseline security with simpler management.
//           </p>
//         </div>

//         {/* Section 6 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="integration">
//           <h2 className="font-semibold text-2xl mb-4">Integration and Extensibility</h2>
//           <h3 className="font-semibold text-xl mb-3">Microsoft 365 Integrations</h3>
//           <p className="leading-relaxed mb-4">
//             Microsoft 365 integrates deeply with Windows environments and offers extensive APIs for custom development. The Power Platform (Power Apps, Power Automate, Power BI) provides powerful low-code solutions for business processes.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Google Workspace Integrations</h3>
//           <p className="leading-relaxed mb-4">
//             Google Workspace excels at third-party integrations with thousands of apps available in the Google Workspace Marketplace. Google Apps Script enables custom automation and integration with Google services.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Developer Ecosystem</h3>
//           <p className="leading-relaxed">
//             Both platforms offer robust developer tools and APIs. Microsoft's ecosystem is more extensive for enterprise development, while Google's tools are often simpler to implement for web-based integrations.
//           </p>
//         </div>

//         {/* Section 7 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="user-experience">
//           <h2 className="font-semibold text-2xl mb-4">User Experience and Learning Curve</h2>
//           <h3 className="font-semibold text-xl mb-3">Microsoft 365</h3>
//           <p className="leading-relaxed mb-4">
//             Organizations already using Office applications will find Microsoft 365 familiar. However, the platform's extensive features can create a steeper learning curve for new users, particularly when utilizing advanced capabilities.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Google Workspace</h3>
//           <p className="leading-relaxed mb-4">
//             Google Workspace's web-first approach and simplified interfaces make it easier for new users to get started. The learning curve is generally gentler, though advanced features may require exploration to discover.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Training and Support</h3>
//           <p className="leading-relaxed">
//             Both platforms offer extensive documentation, training resources, and support options. Microsoft 365 benefits from decades of enterprise support infrastructure, while Google Workspace provides strong community support and intuitive help systems.
//           </p>
//         </div>

//         {/* Section 8 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="migration">
//           <h2 className="font-semibold text-2xl mb-4">Migration and Deployment</h2>
//           <h3 className="font-semibold text-xl mb-3">Migrating to Microsoft 365</h3>
//           <p className="leading-relaxed mb-4">
//             Organizations can migrate email, files, and data from various sources to Microsoft 365. The process can be complex for large organizations but is well-documented with numerous migration tools available.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Migrating to Google Workspace</h3>
//           <p className="leading-relaxed mb-4">
//             Google provides migration tools for moving data from Microsoft, other email systems, and file storage platforms. The migration process is often simpler due to Google Workspace's cloud-native architecture.
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Hybrid Approaches</h3>
//           <p className="leading-relaxed">
//             Some organizations use both platforms in parallel or adopt a hybrid approach. While this increases complexity, it can be valuable during transition periods or for teams with specific needs.
//           </p>
//         </div>

//         {/* Section 9 */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="which-platform">
//           <h2 className="font-semibold text-2xl mb-4">Which Platform is Right for Your Business?</h2>
//           <h3 className="font-semibold text-xl mb-3">Choose Microsoft 365 If:</h3>
//           <p className="leading-relaxed mb-4">
//             • Your organization relies heavily on advanced Excel features or desktop Office applications<br />
//             • You need extensive compliance and security controls<br />
//             • You're already invested in the Microsoft ecosystem (Windows, Active Directory, Azure)<br />
//             • Your industry requires sophisticated document formatting and compatibility<br />
//             • You need powerful enterprise communication through Teams
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Choose Google Workspace If:</h3>
//           <p className="leading-relaxed mb-4">
//             • Real-time collaboration is your top priority<br />
//             • You prefer cloud-native, browser-based applications<br />
//             • Your organization values simplicity and ease of use<br />
//             • You want superior search capabilities across documents and email<br />
//             • Your budget is constrained and you need good value for basic productivity needs
//           </p>
//           <h3 className="font-semibold text-xl mb-3">Industry Considerations</h3>
//           <p className="leading-relaxed">
//             Microsoft 365 is often preferred in finance, legal, and healthcare due to advanced features and compliance capabilities. Google Workspace is popular in education, creative industries, and tech startups that value collaboration and agility.
//           </p>
//         </div>

//         {/* Conclusion */}
//         <div className="mb-8">
//           <h2 className="font-semibold text-2xl mb-4">Making Your Decision</h2>
//           <p className="leading-relaxed mb-4">
//             Both Microsoft 365 and Google Workspace are excellent productivity platforms capable of meeting most business needs. The right choice depends on your organization's specific requirements, existing technology investments, budget constraints, and user preferences.
//           </p>
//           <p className="leading-relaxed mb-4">
//             Consider conducting a pilot program with both platforms, involving representatives from different departments to gather feedback on real-world usage. This hands-on experience will provide valuable insights beyond theoretical comparisons.
//           </p>
//           <p className="leading-relaxed">
//             <span className="font-semibold">Need expert guidance on choosing and implementing the right platform?</span> NetGains specializes in enterprise productivity solutions and can help you evaluate, migrate, and optimize your chosen platform. Contact us to discuss your specific requirements and learn how we can support your organization's productivity transformation.
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }