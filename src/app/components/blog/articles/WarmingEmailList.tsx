import { BlogLayout } from '../BlogLayout';
import { TrendingUp, Clock, Target, Users, Shield, CheckCircle, AlertTriangle, Gift, Sparkles, Heart } from 'lucide-react';

interface WarmingEmailListProps {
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

export function WarmingEmailList({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: WarmingEmailListProps) {
  return (
    <BlogLayout
      title="How to Warm Up Your Email List for Better Deliverability"
      description="Learn the essential steps and best practices for warming up your email list to maintain strong sender reputation and inbox placement rates."
      author="NetGains Team"
      date="November 28, 2023"
      readTime="9 min"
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap');

        /* Article body typography */
        #warming-email-list-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 1rem !important;
        }

        /* Article lists */
        #warming-email-list-content ul {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #warming-email-list-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
        }

        #warming-email-list-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Clear heading hierarchy */
        #warming-email-list-content h1 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.2 !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
        }

        #warming-email-list-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
        }

        #warming-email-list-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.75rem !important;
        }

        #warming-email-list-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.125rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.5rem !important;
          margin-bottom: 0.75rem !important;
        }

        /* Strong emphasis */
        #warming-email-list-content strong {
          font-weight: 700 !important;
        }

        /* Italic text */
        #warming-email-list-content em {
          font-style: italic !important;
          color: #374151 !important;
        }

        /* Keep inline text consistent */
        #warming-email-list-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl) {
          font-family: 'Manrope', sans-serif !important;
        }

        /* Drop cap */
        #warming-email-list-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* Responsive heading sizes */
        @media (max-width: 640px) {
          #warming-email-list-content h1 {
            font-size: 1.875rem !important;
          }

          #warming-email-list-content h2 {
            font-size: 1.375rem !important;
          }

          #warming-email-list-content h3 {
            font-size: 1.125rem !important;
          }

          #warming-email-list-content h4 {
            font-size: 1rem !important;
          }
        }
      `}</style>

      <div id="warming-email-list-content">

        {/* Introduction Scenario */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              The Common Scenario
            </h3>

            <ul className="space-y-2 text-gray-900 leading-relaxed pl-5 list-disc">
              <li>…You created a new product.</li>
              <li>…You gave it a great name.</li>
              <li>…You went all-out in search of publicity.</li>
              <li>…You offered cool opt-ins and attracted fantastic new subscribers.</li>
              <li>…You waited two weeks for the excitement to die down and to get yourself in order, and now you're ready to email your list for the first time.</li>
            </ul>
          </div>

          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              This is a common scenario…usually followed by a BIG mistake.
            </h3>

            <p className="text-gray-900 leading-relaxed">
              What do most people do in your situation? They jump right into an email funnel with their brand-new opt-ins. Makes sense, right? After all, they gave you their email address. They want to hear from you.
            </p>
          </div>

          <p className="text-lg text-gray-900 leading-relaxed mb-6">
            <strong>Not so fast, though.</strong> These people gave you their email address one week, two weeks, maybe even three or four weeks ago. Do they even remember signing up? Probably not. If you start sending subscribers sales emails after a few weeks of radio silence, they won't even remember who you are.
          </p>

          <div className="pl-4 border-l-2 border-gray-300 p-6">
            <p className="text-lg text-gray-900 leading-relaxed mb-0">
              <strong>You won't get sales — all you'll get is a pile of unsubscribes.</strong>
            </p>
          </div>

        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Table of Contents
          </h2>

          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a
                href="#what-is-warming"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('what-is-warming')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                What Is Email List Warming?
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a
                href="#why-important"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('why-important')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Why Is Warming Important?
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a
                href="#warming-schedule"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('warming-schedule')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Recommended Warming Schedule
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a
                href="#best-practices"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('best-practices')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Best Practices for Warming
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a
                href="#common-mistakes"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('common-mistakes')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Common Mistakes to Avoid
              </a>
            </li>
          </ol>
        </div>

        {/* What Is Email List Warming */}
        <section className="mb-12" id="what-is-warming">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            What Is Email List Warming?
          </h2>

          <p className="text-gray-900 leading-relaxed mb-6">
            Warming your email list means reconnecting with your subscribers after a period of inactivity. If you've had a break from sending emails, whether it's two weeks or six months, you need to go through a warming process before you can get back into the swing of normal communication.
          </p>

          <p className="text-gray-900 leading-relaxed">
            After all, you wouldn't jump into the middle of a conversation at a cocktail party and say "Hey, buy my product!" You'd get nothing but blank stares, and people would stop inviting you to parties altogether.
          </p>

        </section>

        {/* Why Is Warming Important */}
        <section className="mb-12" id="why-important">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Why Is Warming Important?
          </h2>

          <p className="text-gray-900 leading-relaxed mb-6">
            <strong>Warming your list is crucial because it helps maintain a strong relationship with your subscribers.</strong> When you're silent for a while, your subscribers might forget who you are or why they signed up. Reconnecting with them through a warming process ensures that they're ready and excited to hear from you again.
          </p>

          <p className="text-gray-900 leading-relaxed">
            By warming your list, you're not only rebuilding trust but also increasing the likelihood of successful sales and engagement.
          </p>

        </section>

        {/* Recommended Warming Schedule */}
        <section className="mb-12" id="warming-schedule">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Recommended Warming Schedule
          </h2>

          <p className="text-gray-900 leading-relaxed mb-8">
            Start thinking tropical islands, sunny summer days, and hot coffee…because it's time to get warm.
          </p>

          {/* Step 1 */}
          <div className="mb-10">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              1. Reintroduction Email
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <p className="text-gray-900 leading-relaxed mb-4">
                First, you're going to send an email to your list to introduce yourself.
              </p>

              <p className="text-gray-900 leading-relaxed mb-6">
                You might think your subscribers know who you are — after all, didn't they recently opt in to hear from you? — but you can't make that assumption. Chances are, they don't remember you.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  The Awkward Party Analogy
                </h4>

                <p className="text-gray-900 leading-relaxed">
                  Have you ever met up with a group of people, only to realize there's someone in the group you've only met once? For the life of you, you can't remember their name. Everyone assumes you know each other, and you feel too awkward to introduce yourself and risk looking silly. So you carry on like you remember them, all the while feeling self-conscious.
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed mb-4">
                What a sense of relief you'd feel if that person walked up to you right when you arrived and said, <em>"Hi, I'm Sameer. I think we met once before, but I wanted to re-introduce myself."</em>
              </p>

              <p className="text-gray-900 leading-relaxed mb-4">
                <strong>Problem solved!</strong>
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">

                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  Example Reintroduction Email
                </h4>

                <p className="text-gray-900 leading-relaxed italic">
                  "Hi, I'm Rishi, the founder of NetGains. You're receiving this email because you recently signed up to find out more about growing the email list of your own. Over the next few weeks, I'll be sending you some helpful information about email lists: how to grow them, how to groom them, and some fun facts about email lists throughout history. I look forward to getting to know you!"
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed">
                <strong>Don't worry about apologizing for neglecting your list.</strong> Just jump in and act like everything's fine.
              </p>

            </div>
          </div>

          {/* Step 2 */}
          <div className="mb-10">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              2. Provide Value
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <p className="text-gray-900 leading-relaxed mb-6">
                Did you notice that the paragraph above didn't involve any selling? That's because you need to re-establish your relationship before you start asking your list to buy things.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <p className="text-gray-900 leading-relaxed mb-2">
                  Would you buy a liter of milk from a guy on the street who walked up to you and said "Hey, buy this milk!"?
                </p>

                <p className="text-gray-900 leading-relaxed">
                  Or would you rather buy milk from your neighborhood grocery store, where the employees greet you by name, you have a store loyalty card, and you've happily shopped without incident for the last few years?
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed mb-6">
                <strong>No one feels comfortable buying something from a total stranger.</strong> Who knows what you might get?
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                What to Give Away
              </h4>

              <p className="text-gray-900 leading-relaxed mb-4">
                Think PDFs, helpful tips, insightful advice — whatever you have to offer that your subscribers will find relevant and interesting. As long as you're not asking your list to DO anything in return, pretty much any applicable content is okay.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <p className="text-gray-900 leading-relaxed">
                  <strong>But don't sell.</strong> At this stage, you shouldn't even ask them to visit your blog. That's asking your list to do something for you, and you haven't built a strong enough relationship to make that request that yet.
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed mb-4">
                Instead of sending readers to your blog, copy the content of a blog post right into the body of your email. Make it as easy as possible for your readers to receive your value.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4">

                <p className="text-gray-900 leading-relaxed">
                  <strong>Keep it brief:</strong> Your content should fill up a single computer screen, or a screen and a half. Don't ask your readers to scroll down forever. 2,000 words of content in an email isn't helpful, it's annoying.
                </p>

              </div>

            </div>
          </div>

          {/* Step 3 */}
          <div className="mb-10">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              3. Get Excited
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <p className="text-gray-900 leading-relaxed mb-6">
                <strong>It's important for your list to feel your passion throughout your warming emails.</strong> They'll get excited if you're excited!
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                A few ways to do this:
              </h4>

              <ul className="space-y-4 mb-6 text-gray-900 leading-relaxed pl-5 list-disc">

                <li>
                  <strong>Explain why you started this project.</strong> What problems were you seeing around you, or experiencing yourself, that made you come up with the idea for your product? Why is this your personal mission?
                </li>

                <li>
                  <strong>Share personal anecdotes</strong> that are relevant to your readers and show that you feel their pain. This shows that you're not just a robot sending them emails. It humanizes you and fosters a deeper connection. Your subscribers will think: "Hey, this guy gets me."
                </li>

                <li>
                  <strong>Tell your readers what you've been up to.</strong> If you're speaking at a conference, or you just had a phone call with a customer who told you a really cool story about their experience using your product, go ahead and share it.
                </li>

                <li>
                  <strong>Express genuine emotion.</strong> If you're thrilled to share some great advice, or if you're enthusiastic about a news story that relates to your product topic, let your readers know. Adding your own emotional reaction on top of the content you send will make it have a stronger impact.
                </li>

              </ul>

              <div className="pl-4 border-l-2 border-gray-300 p-4">

                <p className="text-gray-900 leading-relaxed">
                  <strong>Warning:</strong> Be careful about letting your emotion sweep you away into promising things you can't deliver. It's easy to get charged up and say "stay tuned tomorrow for 1,000 great tips about growing your goatee!" But if you can't deliver, don't make the promise.
                </p>

              </div>

            </div>
          </div>

          {/* Step 4 */}
          <div className="mb-10">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              4. Heat Things Up
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <p className="text-gray-900 leading-relaxed mb-6">
                Continue the warming process with a few more emails that follow the first three steps:
              </p>

              <div className="grid md:grid-cols-3 gap-4 mb-6">

                <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
                  <p className="text-gray-900 font-semibold mb-0">
                    Reintroduce Yourself
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
                  <p className="text-gray-900 font-semibold mb-0">
                    Provide Value
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
                  <p className="text-gray-900 font-semibold mb-0">
                    Get Excited
                  </p>
                </div>

              </div>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  Frequency Guidelines
                </h4>

                <p className="text-gray-900 leading-relaxed">
                  You'll send approximately <strong>2 emails a week over the course of two weeks</strong>. By the time your list is fully heated, you'll have sent a grand total of 4-5 emails.
                </p>

              </div>

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <p className="text-gray-900 leading-relaxed">
                  <strong>Don't overcompensate!</strong> You might feel the need to bombard your list with communication to make up for your period of silence. Don't do it! Over-emailing can lead to a whole separate issue called Subscriber Burnout, or List Fatigue.
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed mb-4">
                During these two weeks, you may notice some unsubscribes. <strong>Do not be alarmed!</strong> This is perfectly normal. The percentage of unsubscribes that you'll get during a warming process is FAR lower than the percentage of unsubscribes you'll get if you start selling to your list while they're still cold.
              </p>

              <p className="text-gray-900 leading-relaxed italic">
                It's like a freezing cold pool on a hot day. Most people will want to ease into the water slowly instead of being thrown right into the deep end.
              </p>

            </div>
          </div>

          {/* Step 5 */}
          <div className="mb-10">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              5. Business as Usual
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

                <p className="text-lg text-gray-900 leading-relaxed mb-0">
                  <strong>Congrats.</strong> Now your list is back to normal, at the same place it was when your subscribers first signed up a few weeks (or months) ago.
                </p>

              </div>

              <p className="text-gray-900 leading-relaxed mb-4">
                Once you reach Step 5 and your list is warm, you can begin your educational or marketing campaign.
              </p>

              <div className="pl-4 border-l-2 border-gray-300 p-4">

                <p className="text-gray-900 leading-relaxed mb-0">
                  <strong>And don't let your list go cold again!</strong>
                </p>

              </div>

            </div>
          </div>

        </section>

        {/* Best Practices for Warming */}
        <section className="mb-12" id="best-practices">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Best Practices for Warming
          </h2>

          <p className="text-gray-900 leading-relaxed mb-6">
            Here are some best practices to ensure your warming process is effective and engaging:
          </p>

          <ul className="space-y-4 mb-6 text-gray-900 leading-relaxed pl-5 list-disc">

            <li>
              <strong>Be Consistent:</strong> Send emails at regular intervals to keep your subscribers engaged without overwhelming them.
            </li>

            <li>
              <strong>Provide Value:</strong> Always include something of value in your emails, whether it's a tip, a resource, or an interesting fact.
            </li>

            <li>
              <strong>Be Personal:</strong> Use personalization to make your emails feel more genuine and relevant to each subscriber.
            </li>

            <li>
              <strong>Stay Positive:</strong> Maintain a positive and enthusiastic tone throughout your emails to keep your subscribers excited.
            </li>

            <li>
              <strong>Ask for Feedback:</strong> Encourage your subscribers to share their thoughts and feedback to build a two-way communication channel.
            </li>

          </ul>

        </section>

        {/* Common Mistakes to Avoid */}
        <section className="mb-12" id="common-mistakes">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Common Mistakes to Avoid
          </h2>

          <p className="text-gray-900 leading-relaxed mb-6">
            Here are some common mistakes to avoid during the warming process:
          </p>

          <ul className="space-y-4 mb-6 text-gray-900 leading-relaxed pl-5 list-disc">

            <li>
              <strong>Over-Emailing:</strong> Sending too many emails too quickly can lead to subscriber burnout and increased unsubscribe rates.
            </li>

            <li>
              <strong>Ignoring Feedback:</strong> Not responding to subscriber feedback can damage trust and reduce engagement.
            </li>

            <li>
              <strong>Being Too Salesy:</strong> Focusing too much on selling during the warming process can turn off subscribers and lead to unsubscribes.
            </li>

            <li>
              <strong>Lack of Personalization:</strong> Sending generic emails without personalization can make your subscribers feel unimportant and disengaged.
            </li>

            <li>
              <strong>Not Providing Value:</strong> Failing to provide value in your emails can lead to disinterest and increased unsubscribe rates.
            </li>

          </ul>

        </section>

        {/* Conclusion */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              The Big Picture
            </h2>

            <p className="text-lg text-gray-900 leading-relaxed mb-4">
              Success in email marketing isn't about the size of your list. <strong>It's about the ENGAGEMENT of your list.</strong>
            </p>

            <p className="text-lg text-gray-900 leading-relaxed">
              What's the use of having 1 million subscribers if they've all gone cold? Better to have 500 subscribers who are on fire with passion for your product.
            </p>

          </div>

        </section>

        {/* Call to Action */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Let's Put This Into Perspective
            </h3>

            <p className="text-gray-900 leading-relaxed text-lg mb-4">
              Do you plan to launch a product in 2015?
            </p>

            <p className="text-gray-900 leading-relaxed">
              <strong>If the answer's yes, you should start planning to warm your list right now.</strong> Reinvigorate their enthusiasm and get them ready — now — for your latest and greatest product offering. It takes time and patience to rebuild a trusting relationship with your subscribers, and if you want a successful launch, you'll need them on your side well before it's time to sell.
            </p>

          </div>

        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { TrendingUp, Clock, Target, Users, Shield, CheckCircle, AlertTriangle, Gift, Sparkles, Heart } from 'lucide-react';

// interface WarmingEmailListProps {
//   onBack: () => void;
//   onNext?: () => void;
//   onPrevious?: () => void;
//   hasNext?: boolean;
//   hasPrevious?: boolean;
//   nextTitle?: string;
//   previousTitle?: string;
//   nextExcerpt?: string;
//   previousExcerpt?: string;
// }

// export function WarmingEmailList({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: WarmingEmailListProps) {
//   return (
//     <BlogLayout
//       title="How to Warm Up Your Email List for Better Deliverability"
//       description="Learn the essential steps and best practices for warming up your email list to maintain strong sender reputation and inbox placement rates."
//       author="NetGains Team"
//       date="November 28, 2023"
//       readTime="9 min"
//       category="Email Deliverability"
//       onBack={onBack}
//       onNext={onNext}
//       onPrevious={onPrevious}
//       hasNext={hasNext}
//       hasPrevious={hasPrevious}
//       nextTitle={nextTitle}
//       previousTitle={previousTitle}
//       nextExcerpt={nextExcerpt}
//       previousExcerpt={previousExcerpt}
//     >
//       <style>{`
//         /* Manrope font import */
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
//         /* Apply ONLY to this blog's all text content */
//         #warming-email-list-content p,
//         #warming-email-list-content li,
//         #warming-email-list-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #warming-email-list-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #warming-email-list-content h1,
//         #warming-email-list-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #warming-email-list-content h3,
//         #warming-email-list-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #warming-email-list-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="warming-email-list-content">
//         {/* Introduction Scenario */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">The Common Scenario</h3>
//             <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>…You created a new product.</li>
//               <li>…You gave it a great name.</li>
//               <li>…You went all-out in search of publicity.</li>
//               <li>…You offered cool opt-ins and attracted fantastic new subscribers.</li>
//               <li>…You waited two weeks for the excitement to die down and to get yourself in order, and now you're ready to email your list for the first time.</li>
//             </ul>
//           </div>

//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">
//               This is a common scenario…usually followed by a BIG mistake.
//             </h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               What do most people do in your situation? They jump right into an email funnel with their brand-new opt-ins. Makes sense, right? After all, they gave you their email address. They want to hear from you.
//             </p>
//           </div>

//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             Not so fast, though. These people gave you their email address one week, two weeks, maybe even three or four weeks ago. Do they even remember signing up? Probably not. If you start sending subscribers sales emails after a few weeks of radio silence, they won't even remember who you are.
//           </p>

//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//               <strong>You won't get sales — all you'll get is a pile of unsubscribes.</strong>
//             </p>
//           </div>
//         </section>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#what-is-warming" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('what-is-warming')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 What Is Email List Warming?
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#why-important" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('why-important')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Why Is Warming Important?
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#warming-schedule" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('warming-schedule')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Recommended Warming Schedule
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">4.</span>
//               <a 
//                 href="#best-practices" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('best-practices')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Best Practices for Warming
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">5.</span>
//               <a 
//                 href="#common-mistakes" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('common-mistakes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Common Mistakes to Avoid
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* What Is Email List Warming */}
//         <section className="mb-12" id="what-is-warming">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">What Is Email List Warming?</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             Warming your email list means reconnecting with your subscribers after a period of inactivity. If you've had a break from sending emails, whether it's two weeks or six months, you need to go through a warming process before you can get back into the swing of normal communication.
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             After all, you wouldn't jump into the middle of a conversation at a cocktail party and say "Hey, buy my product!" You'd get nothing but blank stares, and people would stop inviting you to parties altogether.
//           </p>
//         </section>

//         {/* Why Is Warming Important */}
//         <section className="mb-12" id="why-important">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Is Warming Important?</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             Warming your list is crucial because it helps maintain a strong relationship with your subscribers. When you're silent for a while, your subscribers might forget who you are or why they signed up. Reconnecting with them through a warming process ensures that they're ready and excited to hear from you again.
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             By warming your list, you're not only rebuilding trust but also increasing the likelihood of successful sales and engagement.
//           </p>
//         </section>

//         {/* Recommended Warming Schedule */}
//         <section className="mb-12" id="warming-schedule">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recommended Warming Schedule</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-8">
//             Start thinking tropical islands, sunny summer days, and hot coffee…because it's time to get warm.
//           </p>

//           {/* Step 1 */}
//           <div className="mb-10">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Reintroduction Email</h3>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 First, you're going to send an email to your list to introduce yourself.
//               </p>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//                 You might think your subscribers know who you are — after all, didn't they recently opt in to hear from you? — but you can't make that assumption. Chances are, they don't remember you.
//               </p>
              
//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <h4 className="text-lg font-semibold text-gray-900 mb-3">The Awkward Party Analogy</h4>
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   Have you ever met up with a group of people, only to realize there's someone in the group you've only met once? For the life of you, you can't remember their name. Everyone assumes you know each other, and you feel too awkward to introduce yourself and risk looking silly. So you carry on like you remember them, all the while feeling self-conscious.
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 What a sense of relief you'd feel if that person walked up to you right when you arrived and said, <em>"Hi, I'm Sameer. I think we met once before, but I wanted to re-introduce myself."</em>
//               </p>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 <strong>Problem solved!</strong>
//               </p>

//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
//                 <h4 className="text-lg font-semibold text-gray-900 mb-3">Example Reintroduction Email</h4>
//                 <p className="text-gray-900 font-semibold leading-relaxed italic">
//                   "Hi, I'm Rishi, the founder of NetGains. You're receiving this email because you recently signed up to find out more about growing the email list of your own. Over the next few weeks, I'll be sending you some helpful information about email lists: how to grow them, how to groom them, and some fun facts about email lists throughout history. I look forward to getting to know you!"
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Don't worry about apologizing for neglecting your list. Just jump in and act like everything's fine.
//               </p>
//             </div>
//           </div>

//           {/* Step 2 */}
//           <div className="mb-10">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Provide Value</h3>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//                 Did you notice that the paragraph above didn't involve any selling? That's because you need to re-establish your relationship before you start asking your list to buy things.
//               </p>

//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <p className="text-gray-900 font-semibold leading-relaxed mb-2">
//                   Would you buy a liter of milk from a guy on the street who walked up to you and said "Hey, buy this milk!"?
//                 </p>
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   Or would you rather buy milk from your neighborhood grocery store, where the employees greet you by name, you have a store loyalty card, and you've happily shopped without incident for the last few years?
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//                 No one feels comfortable buying something from a total stranger. Who knows what you might get?
//               </p>

//               <h4 className="text-lg font-semibold text-gray-900 mb-3">What to Give Away</h4>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 Think PDFs, helpful tips, insightful advice — whatever you have to offer that your subscribers will find relevant and interesting. As long as you're not asking your list to DO anything in return, pretty much any applicable content is okay.
//               </p>

//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   <strong>But don't sell.</strong> At this stage, you shouldn't even ask them to visit your blog. That's asking your list to do something for you, and you haven't built a strong enough relationship to make that request that yet.
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 Instead of sending readers to your blog, copy the content of a blog post right into the body of your email. Make it as easy as possible for your readers to receive your value.
//               </p>

//               <div className="pl-4 border-l-2 border-gray-300 p-4">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   <strong>Keep it brief:</strong> Your content should fill up a single computer screen, or a screen and a half. Don't ask your readers to scroll down forever. 2,000 words of content in an email isn't helpful, it's annoying.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Step 3 */}
//           <div className="mb-10">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Get Excited</h3>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//                 It's important for your list to feel your passion throughout your warming emails. They'll get excited if you're excited!
//               </p>

//               <h4 className="text-lg font-semibold text-gray-900 mb-3">A few ways to do this:</h4>
//               <ul className="space-y-4 mb-6 text-gray-900 font-semibold leading-relaxed pl-5">
//                 <li>
//                   <strong>Explain why you started this project.</strong> What problems were you seeing around you, or experiencing yourself, that made you come up with the idea for your product? Why is this your personal mission?
//                 </li>
//                 <li>
//                   <strong>Share personal anecdotes</strong> that are relevant to your readers and show that you feel their pain. This shows that you're not just a robot sending them emails. It humanizes you and fosters a deeper connection. Your subscribers will think: "Hey, this guy gets me."
//                 </li>
//                 <li>
//                   <strong>Tell your readers what you've been up to.</strong> If you're speaking at a conference, or you just had a phone call with a customer who told you a really cool story about their experience using your product, go ahead and share it.
//                 </li>
//                 <li>
//                   <strong>Express genuine emotion.</strong> If you're thrilled to share some great advice, or if you're enthusiastic about a news story that relates to your product topic, let your readers know. Adding your own emotional reaction on top of the content you send will make it have a stronger impact.
//                 </li>
//               </ul>

//               <div className="pl-4 border-l-2 border-gray-300 p-4">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   <strong>Warning:</strong> Be careful about letting your emotion sweep you away into promising things you can't deliver. It's easy to get charged up and say "stay tuned tomorrow for 1,000 great tips about growing your goatee!" But if you can't deliver, don't make the promise.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Step 4 */}
//           <div className="mb-10">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">4. Heat Things Up</h3>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//                 Continue the warming process with a few more emails that follow the first three steps:
//               </p>

//               <div className="grid md:grid-cols-3 gap-4 mb-6">
//                 <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
//                   <p className="text-gray-900 font-semibold">Reintroduce Yourself</p>
//                 </div>
//                 <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
//                   <p className="text-gray-900 font-semibold">Provide Value</p>
//                 </div>
//                 <div className="pl-4 border-l-2 border-gray-300 p-4 text-center">
//                   <p className="text-gray-900 font-semibold">Get Excited</p>
//                 </div>
//               </div>

//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <h4 className="text-lg font-semibold text-gray-900 mb-3">Frequency Guidelines</h4>
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   You'll send approximately <strong>2 emails a week over the course of two weeks</strong>. By the time your list is fully heated, you'll have sent a grand total of 4-5 emails.
//                 </p>
//               </div>

//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   <strong>Don't overcompensate!</strong> You might feel the need to bombard your list with communication to make up for your period of silence. Don't do it! Over-emailing can lead to a whole separate issue called Subscriber Burnout, or List Fatigue.
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 During these two weeks, you may notice some unsubscribes. Do not be alarmed! This is perfectly normal. The percentage of unsubscribes that you'll get during a warming process is FAR lower than the percentage of unsubscribes you'll get if you start selling to your list while they're still cold.
//               </p>

//               <p className="text-gray-900 font-semibold leading-relaxed italic">
//                 It's like a freezing cold pool on a hot day. Most people will want to ease into the water slowly instead of being thrown right into the deep end.
//               </p>
//             </div>
//           </div>

//           {/* Step 5 */}
//           <div className="mb-10">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">5. Business as Usual</h3>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//                 <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//                   <strong>Congrats.</strong> Now your list is back to normal, at the same place it was when your subscribers first signed up a few weeks (or months) ago.
//                 </p>
//               </div>

//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 Once you reach Step 5 and your list is warm, you can begin your educational or marketing campaign.
//               </p>

//               <div className="pl-4 border-l-2 border-gray-300 p-4">
//                 <p className="text-gray-900 font-semibold leading-relaxed text-lg">
//                   <strong>And don't let your list go cold again!</strong>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Best Practices for Warming */}
//         <section className="mb-12" id="best-practices">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Best Practices for Warming</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             Here are some best practices to ensure your warming process is effective and engaging:
//           </p>

//           <ul className="space-y-4 mb-6 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>
//               <strong>Be Consistent:</strong> Send emails at regular intervals to keep your subscribers engaged without overwhelming them.
//             </li>
//             <li>
//               <strong>Provide Value:</strong> Always include something of value in your emails, whether it's a tip, a resource, or an interesting fact.
//             </li>
//             <li>
//               <strong>Be Personal:</strong> Use personalization to make your emails feel more genuine and relevant to each subscriber.
//             </li>
//             <li>
//               <strong>Stay Positive:</strong> Maintain a positive and enthusiastic tone throughout your emails to keep your subscribers excited.
//             </li>
//             <li>
//               <strong>Ask for Feedback:</strong> Encourage your subscribers to share their thoughts and feedback to build a two-way communication channel.
//             </li>
//           </ul>
//         </section>

//         {/* Common Mistakes to Avoid */}
//         <section className="mb-12" id="common-mistakes">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Common Mistakes to Avoid</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             Here are some common mistakes to avoid during the warming process:
//           </p>

//           <ul className="space-y-4 mb-6 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>
//               <strong>Over-Emailing:</strong> Sending too many emails too quickly can lead to subscriber burnout and increased unsubscribe rates.
//             </li>
//             <li>
//               <strong>Ignoring Feedback:</strong> Not responding to subscriber feedback can damage trust and reduce engagement.
//             </li>
//             <li>
//               <strong>Being Too Salesy:</strong> Focusing too much on selling during the warming process can turn off subscribers and lead to unsubscribes.
//             </li>
//             <li>
//               <strong>Lack of Personalization:</strong> Sending generic emails without personalization can make your subscribers feel unimportant and disengaged.
//             </li>
//             <li>
//               <strong>Not Providing Value:</strong> Failing to provide value in your emails can lead to disinterest and increased unsubscribe rates.
//             </li>
//           </ul>
//         </section>

//         {/* Conclusion */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h2 className="text-2xl font-semibold text-gray-900 mb-4">The Big Picture</h2>
//             <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-4">
//               Success in email marketing isn't about the size of your list. It's about the ENGAGEMENT of your list.
//             </p>
//             <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//               What's the use of having 1 million subscribers if they've all gone cold? Better to have 500 subscribers who are on fire with passion for your product.
//             </p>
//           </div>
//         </section>

//         {/* Call to Action */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">Let's Put This Into Perspective</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed text-lg mb-4">
//               Do you plan to launch a product in 2015?
//             </p>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               If the answer's yes, you should start planning to warm your list right now. Reinvigorate their enthusiasm and get them ready — now — for your latest and greatest product offering. It takes time and patience to rebuild a trusting relationship with your subscribers, and if you want a successful launch, you'll need them on your side well before it's time to sell.
//             </p>
//           </div>
//         </section>
//       </div>
//     </BlogLayout>
//   );
// }