import { BlogLayout } from '../BlogLayout';
import { XCircle, AlertTriangle, CheckCircle, Mail, Settings, Target } from 'lucide-react';

interface UnsubscribeMistakesProps {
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

export function UnsubscribeMistakes({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: UnsubscribeMistakesProps) {
  return (
    <BlogLayout
      title="Common Unsubscribe Mistakes to Avoid in Email Marketing"
      description="Learn the critical unsubscribe mistakes that damage sender reputation and how to implement best practices for managing opt-outs effectively."
      author="NetGains Team"
      date="December 18, 2023"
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
        /* Manrope font import */
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
        /* Apply ONLY to this blog's all text content */
        #unsubscribe-mistakes-content p,
        #unsubscribe-mistakes-content li,
        #unsubscribe-mistakes-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #unsubscribe-mistakes-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }
        
        /* Keep main headings unchanged */
        #unsubscribe-mistakes-content h1,
        #unsubscribe-mistakes-content h2 {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: inherit !important;
          color: inherit !important;
          line-height: inherit !important;
        }
        
        /* Make subheadings bold */
        #unsubscribe-mistakes-content h3,
        #unsubscribe-mistakes-content h4 {
          font-weight: 700 !important;
        }
        
        /* Drop cap for first paragraph's first letter */
        #unsubscribe-mistakes-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>
      
      <div id="unsubscribe-mistakes-content">
        {/* Introduction */}
        <section className="mb-12">
          <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6 first-paragraph">
            Growing a high-quality mailing list can be a expensive, time-consuming effort, but countless companies take the pain for a simple reason: <strong>email marketing is one of the most effective ways to grow a business</strong>.
          </p>
          
          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
            <p className="text-lg text-gray-900 font-semibold leading-relaxed">
              Building a mailing list is only half the battle. The other half: <strong>keeping subscribers happy!</strong>
            </p>
          </div>

          <p className="text-gray-900 font-semibold leading-relaxed">
            Unfortunately, it's extremely easy to make mistakes that drive subscribers away. Here are four of the most common such mistakes.
          </p>
        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a 
                href="#hiding-link" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('hiding-link')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Hiding the Unsubscribe Link
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a 
                href="#complex-process" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('complex-process')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Making It Too Complex
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a 
                href="#slow-processing" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('slow-processing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Slow Processing Times
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a 
                href="#login-required" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('login-required')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Requiring Login to Unsubscribe
              </a>
            </li>
            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a 
                href="#best-practices" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('best-practices')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Best Practices for Unsubscribe
              </a>
            </li>
          </ol>
        </div>

        {/* Hiding the Unsubscribe Link */}
        <section className="mb-12" id="hiding-link">
          <div className="space-y-10">
            {/* Mistake 1 */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Hiding the Unsubscribe Link</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-6">
                One of the most common mistakes is hiding the unsubscribe link in a way that makes it difficult for subscribers to find. This can lead to frustration and a negative perception of your brand.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">How to Address</h4>
                <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                  Ensure that the unsubscribe link is clearly visible and easily accessible in every email you send. It should be placed in a prominent location, such as the footer of the email.
                </p>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Additionally, consider using a clear and concise label for the link, such as "Unsubscribe" or "Stop receiving emails from us."
                </p>
              </div>
            </div>

            {/* Mistake 2 */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Making It Too Complex</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Another common mistake is making the unsubscribe process overly complicated. This can include requiring multiple steps, additional information, or even a login to unsubscribe.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed mb-6">
                A complex unsubscribe process can lead to frustration and a negative perception of your brand.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">How to Address</h4>
                <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                  Keep the unsubscribe process simple and straightforward. The link should lead directly to a confirmation page where the subscriber can easily confirm their decision to unsubscribe.
                </p>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Avoid requiring additional information or steps beyond clicking the unsubscribe link.
                </p>
              </div>
            </div>

            {/* Mistake 3 */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Slow Processing Times</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-6">
                Slow processing times for unsubscribe requests can lead to frustration and a negative perception of your brand. Subscribers expect their unsubscribe request to be processed quickly and efficiently.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">How to Address</h4>
                <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                  Ensure that your unsubscribe process is efficient and that requests are processed promptly. This can include automating the unsubscribe process and ensuring that your systems are capable of handling unsubscribe requests quickly.
                </p>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Provide confirmation to the subscriber that their request has been received and processed.
                </p>
              </div>
            </div>

            {/* Mistake 4 */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">4. Requiring Login to Unsubscribe</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                Requiring a login to unsubscribe is a common mistake that can lead to frustration and a negative perception of your brand. Subscribers should be able to unsubscribe without having to log in or provide additional information.
              </p>
              <p className="text-gray-900 font-semibold leading-relaxed mb-6">
                Requiring a login can also lead to a higher unsubscribe rate, as subscribers may be deterred from the process.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">How to Address</h4>
                <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                  Ensure that the unsubscribe link is accessible without requiring a login. The link should lead directly to a confirmation page where the subscriber can easily confirm their decision to unsubscribe.
                </p>
                <p className="text-gray-900 font-semibold leading-relaxed">
                  Avoid requiring additional information or steps beyond clicking the unsubscribe link.
                </p>
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4" id="best-practices">5. Best Practices for Unsubscribe</h3>
              <p className="text-gray-900 font-semibold leading-relaxed mb-4">
                To maintain a healthy, engaged subscriber list, it's important to follow best practices for unsubscribe processes. These include:
              </p>
              <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
                <li>
                  <strong>Clearly visible unsubscribe link</strong> in every email
                </li>
                <li>
                  <strong>Simple and straightforward process</strong> for unsubscribing
                </li>
                <li>
                  <strong>Prompt processing</strong> of unsubscribe requests
                </li>
                <li>
                  <strong>No login required</strong> to unsubscribe
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-12" id="quick-reference">
          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Reference Guide</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Hiding the Unsubscribe Link</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">Ensure the link is clearly visible and easily accessible</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Making It Too Complex</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">Keep the process simple and straightforward</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Slow Processing Times</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">Ensure requests are processed promptly</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Requiring Login to Unsubscribe</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">Avoid requiring a login for unsubscribe</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Best Practices for Unsubscribe</h4>
                <p className="text-gray-900 font-semibold leading-relaxed">Follow best practices to maintain a healthy subscriber list</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mb-12">
          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">The Bottom Line</h3>
            <p className="text-lg text-gray-900 font-semibold leading-relaxed">
              By avoiding these four common mistakes, you can maintain a healthy, engaged subscriber list that drives real business results. Remember: it's not about how many subscribers you have—it's about how engaged they are.
            </p>
          </div>
        </section>
      </div>
    </BlogLayout>
  );
}