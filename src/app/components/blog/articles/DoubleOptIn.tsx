import { BlogLayout } from '../BlogLayout';
import {
  Info,
  Shield,
  CheckCircle,
  AlertCircle,
  Mail,
  TrendingUp,
  Users,
  Settings,
  Target,
  Lock,
  UserCheck,
  MailCheck,
  ListChecks,
  Zap
} from 'lucide-react';

interface DoubleOptInProps {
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

export function DoubleOptIn({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: DoubleOptInProps) {
  return (
    <BlogLayout
      title="Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in"
      description="Effective promotional email, bulk email, and transactional email delivery best practices. The perfect starting point for email marketing newbies."
      author="NetGains Team"
      date="May 15,2024"
      readTime="18 min"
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

        /* Editorial typography — scoped to this blog only */
        #double-opt-in-content {
          font-family: 'Manrope', sans-serif;
          color: #111827;
        }

        #double-opt-in-content p,
        #double-opt-in-content li,
        #double-opt-in-content span {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #374151 !important;
          line-height: 1.75 !important;
        }

        #double-opt-in-content h1,
        #double-opt-in-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          letter-spacing: -0.015em !important;
        }

        #double-opt-in-content h2 {
          font-size: 1.6rem !important;
        }

        #double-opt-in-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.2rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
        }

        #double-opt-in-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-weight: 700 !important;
          color: #111827 !important;
        }

        #double-opt-in-content strong {
          font-weight: 700 !important;
          color: #111827 !important;
        }

        #double-opt-in-content .text-lg {
          font-size: 1.125rem !important;
          line-height: 1.8 !important;
        }

        #double-opt-in-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>

      <div id="double-opt-in-content">

        {/* Introduction */}
        <section className="mb-12">
          <p className="text-lg text-gray-700 leading-relaxed mb-6 first-paragraph">
            If you've been using single opt-ins for a while, the idea of double opt-ins may seem a little daunting (or even unnecessary). You're effectively doubling the number of steps a user takes before they are added to your email lists.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            And this can be a little scary for most email marketers whose KPIs are growth driven. There's no room for thinking about some of the technical aspects behind email marketing like deliverability and sender reputation.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            That's why today, we're explaining how cultivating quality over quantity can save you more time and energy in the long run. We believe adding that extra step and having a healthy list of engaged subscribers trumps unvalidated emails every time.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mt-6">
            So, without further ado, let's double down on the practice of double opt-in.
          </p>
        </section>

        {/* Table of Contents */}
        <div className="border-y border-gray-200 py-6 mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Table of Contents
          </h2>

          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a
                href="#what-is-double-opt-in"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('what-is-double-opt-in')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                What is Double Opt-in?
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a
                href="#double-opt-in-process"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('double-opt-in-process')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                The Double Opt-in Process
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a
                href="#single-vs-double"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('single-vs-double')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Single vs Double Opt-in
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a
                href="#advantages"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('advantages')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                The Advantages of Double Opt-in
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a
                href="#how-to-setup"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('how-to-setup')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                How to Set Up Double Opt-in
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">6.</span>
              <a
                href="#email-examples"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('email-examples')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Double Opt-in Email Examples
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">7.</span>
              <a
                href="#netgains-mailwizz"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('netgains-mailwizz')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Create Double Opt-in Forms with NetGains MailWizz
              </a>
            </li>
          </ol>
        </div>

        {/* What is Double Opt-in */}
        <section className="mb-12" id="what-is-double-opt-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            What is Double Opt-in?
          </h2>

          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Definition
            </h3>

            <p className="text-gray-700 leading-relaxed">
              <strong>Double opt-in</strong> is the process of obtaining explicit consent from a user to receive emails. An automated confirmation email is immediately sent after someone signs up to an email list. This confirmation message typically includes a verification link or code that the user must click on or enter to confirm their email subscription. This ensures the user is real and has willingly agreed to receive communication from the sender.
            </p>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            But how does this differ from other methods? When users subscribe to your email marketing program via a registration form, you have a choice:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Single Opt-in
              </h4>

              <p className="text-gray-700 leading-relaxed">
                You can welcome them and start sending them newsletters right away.
              </p>
            </div>

            <div className="pl-4 border-l-2 border-gray-300 p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">
                Double Opt-in
              </h4>

              <p className="text-gray-700 leading-relaxed">
                You can ask your contacts to confirm they want to receive your email communications by sending them an email with a confirmation link.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            It is this latter possibility that we call the double opt-in. It's <strong>double</strong> because there is a first authorization at the time of registration and a second one with the confirmation email.
          </p>

          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
            <h4 className="text-lg font-bold text-gray-900 mb-4">
              Double opt-in allows you to be sure:
            </h4>

            <ul className="space-y-3 text-gray-700 leading-relaxed pl-5">
              <li>
                That the email address is <strong>valid with no typos</strong>
              </li>

              <li>
                That the owner of the email address is <strong>really the person who subscribed</strong> to your mailing list
              </li>

              <li>
                Your new contact is <strong>really interested in receiving your communications</strong> and is more likely to engage with your content and less likely to unsubscribe
              </li>
            </ul>
          </div>

          <div className="border-y border-gray-200 py-7 mb-8">
            <h4 className="mb-4 text-gray-900 flex items-center gap-2 font-bold">
              <Target className="w-6 h-6 text-purple-600" />
              Real-World Example: Skyscanner
            </h4>

            <p className="text-gray-700 mb-4">
              Below is a perfect example of a double opt-in registration in action. Once you've filled in the form, Skyscanner follows up with a confirmation email, asking you to click on a link to confirm that you want to receive their price alerts. In this email, they clearly specify what you can expect from their email communications and how to opt out.
            </p>

            <div className="border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 italic">
                Skyscanner's Price Alert form allows you to check a box to subscribe to their email communications. Then, Skyscanner sends a confirmation email to weed out bots and incorrect emails.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-700">
            In summary, the double opt-in process allows you to obtain a more qualitative and proactive list of subscribers who are really looking forward to your content. Who could ask for more?
          </p>
        </section>

        {/* The Double Opt-in Process */}
        <section className="mb-12" id="double-opt-in-process">
          <h2 className="mb-6">
            The Double Opt-in Process
          </h2>

          <p className="text-lg text-gray-700 mb-8">
            Unlike a single opt-in process which requires only one or two steps, the double sign-up process contains double the number of steps to complete for the user.
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                1
              </div>

              <div className="flex-1">
                <h4 className="mb-2 text-gray-900">
                  Signup Form
                </h4>

                <p className="text-gray-700">
                  User fills out a form with their personal information, such as name and email address, on a company's website or landing page.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                2
              </div>

              <div className="flex-1">
                <h4 className="mb-2 text-gray-900">
                  Thank You Page <span className="text-sm text-gray-500">(Optional)</span>
                </h4>

                <p className="text-gray-700">
                  Thanking the user for handing over their information and telling them to check their inbox for a confirmation link.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                3
              </div>

              <div className="flex-1">
                <h4 className="mb-2 text-gray-900">
                  Confirmation Email
                </h4>

                <p className="text-gray-700">
                  A short email from the company that includes a link to confirm their subscription.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                4
              </div>

              <div className="flex-1">
                <h4 className="mb-2 text-gray-900">
                  Confirmation Page
                </h4>

                <p className="text-gray-700">
                  The page users land on should inform the user that they have successfully been added to the list after clicking the confirmation email link.
                </p>
              </div>
            </div>
          </div>

          <p className="text-lg text-gray-700">
            As you can see there are several moving parts to this signup process which can be off-putting for some marketers. However, we'll try to convince you it's all worthwhile by covering the advantages of the double opt-in.
          </p>
        </section>

        {/* Single vs Double Opt-in */}
        <section className="mb-12" id="single-vs-double">
          <h2 className="mb-6">
            Single vs Double Opt-in
          </h2>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />

              <div>
                <h4 className="mb-2 text-gray-900">
                  Tread Carefully
                </h4>

                <p className="text-gray-700 leading-relaxed">
                  Choosing between single and double opt-in has significant repercussions for your email program. But there's no right and wrong here. However, you need to determine which is right for the current state of your organization and the customers you're dealing with.
                </p>
              </div>
            </div>
          </div>

          <p className="text-lg text-gray-700 mb-8">
            While weighing up the pros and cons of each signup process, think about how each choice will affect the user experience, your relationship with inbox providers, and overall engagement metrics.
          </p>

          {/* Single Opt-in Comparison */}
          <div className="mb-8">
            <h3 className="text-2xl mb-6 text-gray-900 flex items-center gap-2">
              <Zap className="w-6 h-6 text-orange-600" />
              Pros and Cons of Single Opt-in
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Pros */}
              <div className="border-t-2 border-gray-300 pt-5">
                <h4 className="mb-4 text-gray-900 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Pros
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Quick and easy for users to complete, especially for ecommerce brands
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Results in a higher number of subscribers
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Reduces friction in the user experience
                    </span>
                  </li>
                </ul>
              </div>

              {/* Cons */}
              <div className="border-t-2 border-gray-300 pt-5">
                <h4 className="mb-4 text-gray-900 font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Cons
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Higher number of invalid or fraudulent email addresses leads to lower deliverability rates
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Email lists will need to be cleaned frequently to avoid damage to sender reputation
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Increases the risk of bots or malicious actors abusing the system
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Double Opt-in Comparison */}
          <div className="mb-8">
            <h3 className="text-2xl mb-6 text-gray-900 flex items-center gap-2">
              <UserCheck className="w-6 h-6 text-blue-600" />
              Pros and Cons of Double Opt-in
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Pros */}
              <div className="border-t-2 border-gray-300 pt-5">
                <h4 className="mb-4 text-gray-900 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Pros
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Ensures that only valid email addresses are provided
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Helps to foster a more engaged audience
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Less list cleaning required
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Utilize opt-in engagement to onboard customers and higher quality leads from email campaigns
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Extra consent safeguards against changing data policies
                    </span>
                  </li>
                </ul>
              </div>

              {/* Cons */}
              <div className="border-t-2 border-gray-300 pt-5">
                <h4 className="mb-4 text-gray-900 font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Cons
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Users may find the process more cumbersome or time-consuming, leading to lower conversion rates
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Results in a lower number of subscribers as some users may not confirm their subscription
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Adds friction to the user experience
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Slower list growth
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-y border-gray-200 py-7">
            <p className="text-gray-700 leading-relaxed mb-4">
              Hopefully by now the strengths and weaknesses of both strategies are clear so you can make a conceited decision. If you go for the double opt-in, we have some great examples of companies that have pulled it off successfully.
            </p>

            <p className="text-gray-700 leading-relaxed font-semibold">
              By implementing double opt-in and following up with a welcome email or sequence, you can establish trust, build credibility, and set clear expectations with your subscribers, ultimately leading to higher open rates, click-through rates, and conversions.
            </p>
          </div>
        </section>

        {/* The Advantages */}
        <section className="mb-12" id="advantages">
          <h2 className="mb-6">
            The Advantages of Double Opt-in
          </h2>

          <p className="text-lg text-gray-700 mb-8">
            Yes, we know there's more work involved, but the payoff for using double opt-in is equally attractive. Let's go through the many advantages.
          </p>

          {/* Create Self-Cleaning Lists */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <ListChecks className="w-6 h-6 text-teal-600" />
              </div>
              Create Self-Cleaning Lists
            </h3>

            <p className="text-gray-700 leading-relaxed">
              Your lists are constantly getting dirtied by incorrectly typed addresses, changing job roles, or just plain trickery. This is why list cleaning is one of the most fundamental best practices of email marketing. It ensures your stats are accurate and keeps you in the good books of mailbox providers like Gmail and Outlook.
            </p>

            <p className="text-gray-700 leading-relaxed mt-4">
              Using double opt-in means you avoid sending your newsletter to an incorrectly typed email address and prevents you from having to clean up quite as often. Although, we still recommend cleaning your list every few months to keep engagement as high as possible.
            </p>
          </div>

          {/* Drive Higher Engagement */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              Drive Higher Engagement
            </h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              By asking users to verify their email, you have already generated the first interaction with your subscriber. This is a positive signal to the mailbox providers and a great start for your sender reputation.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Plus, when they agree to receive your newsletter, they have agreed to it <strong>twice</strong>. Thus, the subscriber is less likely to classify your emails as spam further down the road.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <p className="text-gray-700 leading-relaxed">
                <strong>Quality over Quantity:</strong> So, on the surface, you may appear to have fewer total subscribers in your database, but your engagement levels will be higher and more accurate without an unengaged portion. This makes your reporting dashboard and decision making more accurate.
              </p>
            </div>
          </div>

          {/* Bolster Deliverability */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              Bolster Deliverability and IP Reputation
            </h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              Double opt-in significantly improves your sender reputation with email service providers. When you only send to engaged, confirmed subscribers, you naturally achieve:
            </p>

            <ul className="space-y-3 ml-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  Higher open rates and click-through rates
                </span>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  Lower bounce rates and spam complaints
                </span>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  Better inbox placement rates
                </span>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  Improved sender score and domain reputation
                </span>
              </li>
            </ul>
          </div>

          {/* Generate Marketing Qualified Leads */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-orange-600" />
              </div>
              Generate Marketing Qualified Leads
            </h3>

            <p className="text-gray-700 leading-relaxed">
              Subscribers who complete the double opt-in process demonstrate genuine interest in your content and offerings. This extra step of confirmation acts as a natural filter, helping you identify prospects who are more likely to convert into customers. These engaged subscribers are your marketing qualified leads (MQLs) - the ones most likely to respond to your campaigns, make purchases, and become loyal customers.
            </p>
          </div>

          {/* Future Proof */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Lock className="w-6 h-6 text-indigo-600" />
              </div>
              Future Proof from Data Policy Changes
            </h3>

            <p className="text-gray-700 leading-relaxed">
              With privacy regulations like GDPR, CCPA, and other data protection laws constantly evolving, double opt-in provides an extra layer of compliance protection. The confirmed consent trail creates clear documentation that subscribers explicitly requested your communications, protecting your organization from potential legal issues and helping you maintain trust with your audience.
            </p>
          </div>

          {/* Start Onboarding */}
          <div className="mb-8">
            <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-pink-600" />
              </div>
              Start the Onboarding Experience
            </h3>

            <p className="text-gray-700 leading-relaxed">
              The confirmation email isn't just a verification step—it's your first opportunity to engage with new subscribers. Use this touchpoint to set expectations, introduce your brand personality, and provide immediate value. This initial positive interaction sets the tone for your entire relationship and can significantly improve long-term engagement.
            </p>
          </div>
        </section>

        {/* How to Set Up */}
        <section className="mb-12" id="how-to-setup">
          <h2 className="mb-6">
            How to Set Up Double Opt-in
          </h2>

          <p className="text-lg text-gray-700 mb-8">
            Setting up a double opt-in process requires careful planning and execution. Here's a step-by-step guide to implementing it effectively:
          </p>

          <div className="space-y-6">
            <div className="border-t border-gray-300 pt-5 pb-2">
              <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-600" />
                Step 1: Enable Double Opt-in
              </h3>

              <p className="text-gray-700">
                Configure your email marketing platform to require confirmation before adding subscribers to your list. Most modern email service providers have built-in double opt-in functionality that you can enable with a simple toggle or checkbox.
              </p>
            </div>

            <div className="border-t border-gray-300 pt-5 pb-2">
              <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
                <Mail className="w-6 h-6 text-purple-600" />
                Step 2: Write the Confirmation Email
              </h3>

              <p className="text-gray-700 mb-3">
                Craft a clear, compelling confirmation email that:
              </p>

              <ul className="space-y-2 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span className="text-gray-700">
                    Explains why they're receiving this email
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span className="text-gray-700">
                    Contains a prominent, easy-to-find confirmation button/link
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span className="text-gray-700">
                    Sets expectations about email frequency and content
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span className="text-gray-700">
                    Reflects your brand voice and personality
                  </span>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-300 pt-5 pb-2">
              <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                Step 3: Set Up the Confirmation Process
              </h3>

              <p className="text-gray-700">
                Create a dedicated confirmation landing page that thanks subscribers for confirming and reinforces what they can expect from your emails. This page can also include social media links, popular content, or special offers to keep engagement high.
              </p>
            </div>
          </div>
        </section>

        {/* Email Examples */}
        <section className="mb-12" id="email-examples">
          <h2 className="mb-6">
            Double Opt-in Email Examples
          </h2>

          <p className="text-lg text-gray-700 mb-8">
            Great confirmation emails come in many styles. Here are some effective approaches:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-t border-gray-300 pt-5">
              <h3 className="text-xl mb-3 text-gray-900">
                The Arty One
              </h3>

              <p className="text-gray-700 text-sm">
                Uses creative design and illustrations to make the confirmation process feel less transactional and more like the start of an experience.
              </p>
            </div>

            <div className="border-t border-gray-300 pt-5">
              <h3 className="text-xl mb-3 text-gray-900">
                The Illustrated One
              </h3>

              <p className="text-gray-700 text-sm">
                Incorporates custom illustrations or graphics that align with brand identity while clearly highlighting the confirmation CTA.
              </p>
            </div>

            <div className="border-t border-gray-300 pt-5">
              <h3 className="text-xl mb-3 text-gray-900">
                The Welcome Message
              </h3>

              <p className="text-gray-700 text-sm">
                Combines confirmation with a warm welcome, introducing the brand and providing immediate value or a special offer.
              </p>
            </div>
          </div>
        </section>

        {/* NetGains MailWizz CTA */}
        <section className="mb-12" id="netgains-mailwizz">
          <div className="border-y border-gray-200 py-8">
            <h2 className="mb-4 text-gray-900">
              Create Double Opt-in Forms with NetGains MailWizz
            </h2>

            <p className="text-gray-700 mb-6 text-lg">
              NetGains MailWizz makes it easy to implement double opt-in for your email marketing campaigns. Our platform provides intuitive tools to create professional confirmation emails, manage subscriber lists, and track engagement metrics—all while ensuring compliance with global data protection regulations.
            </p>

            <div className="flex flex-wrap gap-4 text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Easy setup and configuration</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Customizable confirmation emails</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Advanced analytics and reporting</span>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-12">
          <div className="border-y border-gray-200 py-8">
            <h2 className="text-2xl mb-4 text-gray-900">
              Ready to Implement Double Opt-in?
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              While double opt-in may require an extra step in your signup process, the benefits far outweigh the initial friction. You'll build a more engaged audience, improve your sender reputation, achieve better deliverability rates, and create a solid foundation for long-term email marketing success.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Whether you're using Microsoft 365, Google Workspace, or OfficeConnect, NetGains can help you implement best-in-class email deliverability practices including double opt-in verification, sender authentication, and list management strategies.
            </p>
          </div>
        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { Info, Shield, CheckCircle, AlertCircle, Mail, TrendingUp, Users, Settings, Target, Lock, UserCheck, MailCheck, ListChecks, Zap } from 'lucide-react';

// interface DoubleOptInProps {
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

// export function DoubleOptIn({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: DoubleOptInProps) {
//   return (
//     <BlogLayout
//       title="Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in"
//       description="Effective promotional email, bulk email, and transactional email delivery best practices. The perfect starting point for email marketing newbies."
//       author="NetGains Team"
//       date="May 15,2024"
//       readTime="18 min"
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
//         #double-opt-in-content p,
//         #double-opt-in-content li,
//         #double-opt-in-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #double-opt-in-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #double-opt-in-content h1,
//         #double-opt-in-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #double-opt-in-content h3,
//         #double-opt-in-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #double-opt-in-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="double-opt-in-content">
//         {/* Introduction */}
//         <section className="mb-12">
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6 first-paragraph">
//             If you've been using single opt-ins for a while, the idea of double opt-ins may seem a little daunting (or even unnecessary). You're effectively doubling the number of steps a user takes before they are added to your email lists.
//           </p>
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             And this can be a little scary for most email marketers whose KPIs are growth driven. There's no room for thinking about some of the technical aspects behind email marketing like deliverability and sender reputation.
//           </p>
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//             That's why today, we're explaining how cultivating quality over quantity can save you more time and energy in the long run. We believe adding that extra step and having a healthy list of engaged subscribers trumps unvalidated emails every time.
//           </p>
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mt-6">
//             So, without further ado, let's double down on the practice of double opt-in.
//           </p>
//         </section>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#what-is-double-opt-in" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('what-is-double-opt-in')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 What is Double Opt-in?
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#double-opt-in-process" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('double-opt-in-process')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 The Double Opt-in Process
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#single-vs-double" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('single-vs-double')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Single vs Double Opt-in
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">4.</span>
//               <a 
//                 href="#advantages" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('advantages')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 The Advantages of Double Opt-in
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">5.</span>
//               <a 
//                 href="#how-to-setup" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('how-to-setup')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 How to Set Up Double Opt-in
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">6.</span>
//               <a 
//                 href="#email-examples" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('email-examples')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Double Opt-in Email Examples
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">7.</span>
//               <a 
//                 href="#netgains-mailwizz" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('netgains-mailwizz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Create Double Opt-in Forms with NetGains MailWizz
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* What is Double Opt-in */}
//         <section className="mb-12" id="what-is-double-opt-in">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">What is Double Opt-in?</h2>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Definition</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               <strong>Double opt-in</strong> is the process of obtaining explicit consent from a user to receive emails. An automated confirmation email is immediately sent after someone signs up to an email list. This confirmation message typically includes a verification link or code that the user must click on or enter to confirm their email subscription. This ensures the user is real and has willingly agreed to receive communication from the sender.
//             </p>
//           </div>

//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             But how does this differ from other methods? When users subscribe to your email marketing program via a registration form, you have a choice:
//           </p>

//           <div className="grid md:grid-cols-2 gap-6 mb-8">
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <h4 className="text-lg font-semibold text-gray-900 mb-3">
//                 Single Opt-in
//               </h4>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 You can welcome them and start sending them newsletters right away.
//               </p>
//             </div>

//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <h4 className="text-lg font-semibold text-gray-900 mb-3">
//                 Double Opt-in
//               </h4>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 You can ask your contacts to confirm they want to receive your email communications by sending them an email with a confirmation link.
//               </p>
//             </div>
//           </div>

//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             It is this latter possibility that we call the double opt-in. It's <strong>double</strong> because there is a first authorization at the time of registration and a second one with the confirmation email.
//           </p>

//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <h4 className="text-lg font-semibold text-gray-900 mb-4">Double opt-in allows you to be sure:</h4>
//             <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>That the email address is <strong>valid with no typos</strong></li>
//               <li>That the owner of the email address is <strong>really the person who subscribed</strong> to your mailing list</li>
//               <li>Your new contact is <strong>really interested in receiving your communications</strong> and is more likely to engage with your content and less likely to unsubscribe</li>
//             </ul>
//           </div>

//           <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-8 mb-8">
//             <h4 className="mb-4 text-gray-900 flex items-center gap-2">
//               <Target className="w-6 h-6 text-purple-600" />
//               Real-World Example: Skyscanner
//             </h4>
//             <p className="text-gray-700 mb-4">
//               Below is a perfect example of a double opt-in registration in action. Once you've filled in the form, Skyscanner follows up with a confirmation email, asking you to click on a link to confirm that you want to receive their price alerts. In this email, they clearly specify what you can expect from their email communications and how to opt out.
//             </p>
//             <div className="bg-white rounded-lg p-4 border border-purple-200">
//               <p className="text-sm text-gray-600 italic">
//                 Skyscanner's Price Alert form allows you to check a box to subscribe to their email communications. Then, Skyscanner sends a confirmation email to weed out bots and incorrect emails.
//               </p>
//             </div>
//           </div>

//           <p className="text-lg text-gray-700 font-semibold">
//             In summary, the double opt-in process allows you to obtain a more qualitative and proactive list of subscribers who are really looking forward to your content. Who could ask for more?
//           </p>
//         </section>

//         {/* The Double Opt-in Process */}
//         <section className="mb-12" id="double-opt-in-process">
//           <h2 className="mb-6">The Double Opt-in Process</h2>
          
//           <p className="text-lg text-gray-700 mb-8">
//             Unlike a single opt-in process which requires only one or two steps, the double sign-up process contains double the number of steps to complete for the user.
//           </p>

//           <div className="space-y-6 mb-8">
//             <div className="flex gap-4">
//               <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
//                 1
//               </div>
//               <div className="flex-1">
//                 <h4 className="mb-2 text-gray-900">Signup Form</h4>
//                 <p className="text-gray-700">
//                   User fills out a form with their personal information, such as name and email address, on a company's website or landing page.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-4">
//               <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
//                 2
//               </div>
//               <div className="flex-1">
//                 <h4 className="mb-2 text-gray-900">Thank You Page <span className="text-sm text-gray-500">(Optional)</span></h4>
//                 <p className="text-gray-700">
//                   Thanking the user for handing over their information and telling them to check their inbox for a confirmation link.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-4">
//               <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
//                 3
//               </div>
//               <div className="flex-1">
//                 <h4 className="mb-2 text-gray-900">Confirmation Email</h4>
//                 <p className="text-gray-700">
//                   A short email from the company that includes a link to confirm their subscription.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-4">
//               <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
//                 4
//               </div>
//               <div className="flex-1">
//                 <h4 className="mb-2 text-gray-900">Confirmation Page</h4>
//                 <p className="text-gray-700">
//                   The page users land on should inform the user that they have successfully been added to the list after clicking the confirmation email link.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <p className="text-lg text-gray-700">
//             As you can see there are several moving parts to this signup process which can be off-putting for some marketers. However, we'll try to convince you it's all worthwhile by covering the advantages of the double opt-in.
//           </p>
//         </section>

//         {/* Single vs Double Opt-in */}
//         <section className="mb-12" id="single-vs-double">
//           <h2 className="mb-6">Single vs Double Opt-in</h2>
          
//           <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mb-8">
//             <div className="flex items-start gap-3">
//               <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
//               <div>
//                 <h4 className="mb-2 text-gray-900">Tread Carefully</h4>
//                 <p className="text-gray-700 leading-relaxed">
//                   Choosing between single and double opt-in has significant repercussions for your email program. But there's no right and wrong here. However, you need to determine which is right for the current state of your organization and the customers you're dealing with.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <p className="text-lg text-gray-700 mb-8">
//             While weighing up the pros and cons of each signup process, think about how each choice will affect the user experience, your relationship with inbox providers, and overall engagement metrics.
//           </p>

//           {/* Single Opt-in Comparison */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-6 text-gray-900 flex items-center gap-2">
//               <Zap className="w-6 h-6 text-orange-600" />
//               Pros and Cons of Single Opt-in
//             </h3>
            
//             <div className="grid md:grid-cols-2 gap-6">
//               {/* Pros */}
//               <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
//                 <h4 className="mb-4 text-green-900 font-semibold flex items-center gap-2">
//                   <CheckCircle className="w-5 h-5" />
//                   Pros
//                 </h4>
//                 <ul className="space-y-3">
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Quick and easy for users to complete, especially for ecommerce brands</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Results in a higher number of subscribers</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Reduces friction in the user experience</span>
//                   </li>
//                 </ul>
//               </div>

//               {/* Cons */}
//               <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
//                 <h4 className="mb-4 text-red-900 font-semibold flex items-center gap-2">
//                   <AlertCircle className="w-5 h-5" />
//                   Cons
//                 </h4>
//                 <ul className="space-y-3">
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Higher number of invalid or fraudulent email addresses leads to lower deliverability rates</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Email lists will need to be cleaned frequently to avoid damage to sender reputation</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Increases the risk of bots or malicious actors abusing the system</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Double Opt-in Comparison */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-6 text-gray-900 flex items-center gap-2">
//               <UserCheck className="w-6 h-6 text-blue-600" />
//               Pros and Cons of Double Opt-in
//             </h3>
            
//             <div className="grid md:grid-cols-2 gap-6">
//               {/* Pros */}
//               <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
//                 <h4 className="mb-4 text-green-900 font-semibold flex items-center gap-2">
//                   <CheckCircle className="w-5 h-5" />
//                   Pros
//                 </h4>
//                 <ul className="space-y-3">
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Ensures that only valid email addresses are provided</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Helps to foster a more engaged audience</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Less list cleaning required</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Utilize opt-in engagement to onboard customers and higher quality leads from email campaigns</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-green-600 mt-1">•</span>
//                     <span className="text-gray-700">Extra consent safeguards against changing data policies</span>
//                   </li>
//                 </ul>
//               </div>

//               {/* Cons */}
//               <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
//                 <h4 className="mb-4 text-red-900 font-semibold flex items-center gap-2">
//                   <AlertCircle className="w-5 h-5" />
//                   Cons
//                 </h4>
//                 <ul className="space-y-3">
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Users may find the process more cumbersome or time-consuming, leading to lower conversion rates</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Results in a lower number of subscribers as some users may not confirm their subscription</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Adds friction to the user experience</span>
//                   </li>
//                   <li className="flex items-start gap-2">
//                     <span className="text-red-600 mt-1">•</span>
//                     <span className="text-gray-700">Slower list growth</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
//             <p className="text-gray-700 leading-relaxed mb-4">
//               Hopefully by now the strengths and weaknesses of both strategies are clear so you can make a conceited decision. If you go for the double opt-in, we have some great examples of companies that have pulled it off successfully.
//             </p>
//             <p className="text-gray-700 leading-relaxed font-semibold">
//               By implementing double opt-in and following up with a welcome email or sequence, you can establish trust, build credibility, and set clear expectations with your subscribers, ultimately leading to higher open rates, click-through rates, and conversions.
//             </p>
//           </div>
//         </section>

//         {/* The Advantages */}
//         <section className="mb-12" id="advantages">
//           <h2 className="mb-6">The Advantages of Double Opt-in</h2>
          
//           <p className="text-lg text-gray-700 mb-8">
//             Yes, we know there's more work involved, but the payoff for using double opt-in is equally attractive. Let's go through the many advantages.
//           </p>

//           {/* Create Self-Cleaning Lists */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
//                 <ListChecks className="w-6 h-6 text-teal-600" />
//               </div>
//               Create Self-Cleaning Lists
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               Your lists are constantly getting dirtied by incorrectly typed addresses, changing job roles, or just plain trickery. This is why list cleaning is one of the most fundamental best practices of email marketing. It ensures your stats are accurate and keeps you in the good books of mailbox providers like Gmail and Outlook.
//             </p>
//             <p className="text-gray-700 leading-relaxed mt-4">
//               Using double opt-in means you avoid sending your newsletter to an incorrectly typed email address and prevents you from having to clean up quite as often. Although, we still recommend cleaning your list every few months to keep engagement as high as possible.
//             </p>
//           </div>

//           {/* Drive Higher Engagement */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-blue-600" />
//               </div>
//               Drive Higher Engagement
//             </h3>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               By asking users to verify their email, you have already generated the first interaction with your subscriber. This is a positive signal to the mailbox providers and a great start for your sender reputation.
//             </p>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               Plus, when they agree to receive your newsletter, they have agreed to it <strong>twice</strong>. Thus, the subscriber is less likely to classify your emails as spam further down the road.
//             </p>
//             <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
//               <p className="text-gray-700 leading-relaxed">
//                 <strong>Quality over Quantity:</strong> So, on the surface, you may appear to have fewer total subscribers in your database, but your engagement levels will be higher and more accurate without an unengaged portion. This makes your reporting dashboard and decision making more accurate.
//               </p>
//             </div>
//           </div>

//           {/* Bolster Deliverability */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <Shield className="w-6 h-6 text-purple-600" />
//               </div>
//               Bolster Deliverability and IP Reputation
//             </h3>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               Double opt-in significantly improves your sender reputation with email service providers. When you only send to engaged, confirmed subscribers, you naturally achieve:
//             </p>
//             <ul className="space-y-3 ml-4">
//               <li className="flex items-start gap-3">
//                 <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
//                 <span className="text-gray-700">Higher open rates and click-through rates</span>
//               </li>
//               <li className="flex items-start gap-3">
//                 <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
//                 <span className="text-gray-700">Lower bounce rates and spam complaints</span>
//               </li>
//               <li className="flex items-start gap-3">
//                 <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
//                 <span className="text-gray-700">Better inbox placement rates</span>
//               </li>
//               <li className="flex items-start gap-3">
//                 <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
//                 <span className="text-gray-700">Improved sender score and domain reputation</span>
//               </li>
//             </ul>
//           </div>

//           {/* Generate Marketing Qualified Leads */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
//                 <Target className="w-6 h-6 text-orange-600" />
//               </div>
//               Generate Marketing Qualified Leads
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               Subscribers who complete the double opt-in process demonstrate genuine interest in your content and offerings. This extra step of confirmation acts as a natural filter, helping you identify prospects who are more likely to convert into customers. These engaged subscribers are your marketing qualified leads (MQLs) - the ones most likely to respond to your campaigns, make purchases, and become loyal customers.
//             </p>
//           </div>

//           {/* Future Proof */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
//                 <Lock className="w-6 h-6 text-indigo-600" />
//               </div>
//               Future Proof from Data Policy Changes
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               With privacy regulations like GDPR, CCPA, and other data protection laws constantly evolving, double opt-in provides an extra layer of compliance protection. The confirmed consent trail creates clear documentation that subscribers explicitly requested your communications, protecting your organization from potential legal issues and helping you maintain trust with your audience.
//             </p>
//           </div>

//           {/* Start Onboarding */}
//           <div className="mb-8">
//             <h3 className="text-2xl mb-4 text-gray-900 flex items-center gap-3">
//               <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
//                 <Users className="w-6 h-6 text-pink-600" />
//               </div>
//               Start the Onboarding Experience
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               The confirmation email isn't just a verification step—it's your first opportunity to engage with new subscribers. Use this touchpoint to set expectations, introduce your brand personality, and provide immediate value. This initial positive interaction sets the tone for your entire relationship and can significantly improve long-term engagement.
//             </p>
//           </div>
//         </section>

//         {/* How to Set Up */}
//         <section className="mb-12" id="how-to-setup">
//           <h2 className="mb-6">How to Set Up Double Opt-in</h2>
          
//           <p className="text-lg text-gray-700 mb-8">
//             Setting up a double opt-in process requires careful planning and execution. Here's a step-by-step guide to implementing it effectively:
//           </p>

//           <div className="space-y-6">
//             <div className="bg-white border-2 border-blue-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
//                 <Settings className="w-6 h-6 text-blue-600" />
//                 Step 1: Enable Double Opt-in
//               </h3>
//               <p className="text-gray-700">
//                 Configure your email marketing platform to require confirmation before adding subscribers to your list. Most modern email service providers have built-in double opt-in functionality that you can enable with a simple toggle or checkbox.
//               </p>
//             </div>

//             <div className="bg-white border-2 border-purple-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
//                 <Mail className="w-6 h-6 text-purple-600" />
//                 Step 2: Write the Confirmation Email
//               </h3>
//               <p className="text-gray-700 mb-3">
//                 Craft a clear, compelling confirmation email that:
//               </p>
//               <ul className="space-y-2 ml-4">
//                 <li className="flex items-start gap-2">
//                   <span className="text-purple-600 mt-1">•</span>
//                   <span className="text-gray-700">Explains why they're receiving this email</span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="text-purple-600 mt-1">•</span>
//                   <span className="text-gray-700">Contains a prominent, easy-to-find confirmation button/link</span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="text-purple-600 mt-1">•</span>
//                   <span className="text-gray-700">Sets expectations about email frequency and content</span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="text-purple-600 mt-1">•</span>
//                   <span className="text-gray-700">Reflects your brand voice and personality</span>
//                 </li>
//               </ul>
//             </div>

//             <div className="bg-white border-2 border-green-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
//                 <CheckCircle className="w-6 h-6 text-green-600" />
//                 Step 3: Set Up the Confirmation Process
//               </h3>
//               <p className="text-gray-700">
//                 Create a dedicated confirmation landing page that thanks subscribers for confirming and reinforces what they can expect from your emails. This page can also include social media links, popular content, or special offers to keep engagement high.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Email Examples */}
//         <section className="mb-12" id="email-examples">
//           <h2 className="mb-6">Double Opt-in Email Examples</h2>
          
//           <p className="text-lg text-gray-700 mb-8">
//             Great confirmation emails come in many styles. Here are some effective approaches:
//           </p>

//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900">The Arty One</h3>
//               <p className="text-gray-700 text-sm">
//                 Uses creative design and illustrations to make the confirmation process feel less transactional and more like the start of an experience.
//               </p>
//             </div>

//             <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900">The Illustrated One</h3>
//               <p className="text-gray-700 text-sm">
//                 Incorporates custom illustrations or graphics that align with brand identity while clearly highlighting the confirmation CTA.
//               </p>
//             </div>

//             <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
//               <h3 className="text-xl mb-3 text-gray-900">The Welcome Message</h3>
//               <p className="text-gray-700 text-sm">
//                 Combines confirmation with a warm welcome, introducing the brand and providing immediate value or a special offer.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* NetGains MailWizz CTA */}
//         <section className="mb-12" id="netgains-mailwizz">
//           <div className="rounded-2xl p-8 text-white" style={{ backgroundColor: '#0060b4' }}>
//             <h2 className="mb-4 text-white">Create Double Opt-in Forms with NetGains MailWizz</h2>
//             <p className="text-blue-100 mb-6 text-lg">
//               NetGains MailWizz makes it easy to implement double opt-in for your email marketing campaigns. Our platform provides intuitive tools to create professional confirmation emails, manage subscriber lists, and track engagement metrics—all while ensuring compliance with global data protection regulations.
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <div className="flex items-center gap-2">
//                 <CheckCircle className="w-5 h-5" />
//                 <span>Easy setup and configuration</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <CheckCircle className="w-5 h-5" />
//                 <span>Customizable confirmation emails</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <CheckCircle className="w-5 h-5" />
//                 <span>Advanced analytics and reporting</span>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Conclusion */}
//         <section className="mb-12">
//           <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-lg">
//             <h2 className="text-2xl mb-4 text-gray-900">Ready to Implement Double Opt-in?</h2>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               While double opt-in may require an extra step in your signup process, the benefits far outweigh the initial friction. You'll build a more engaged audience, improve your sender reputation, achieve better deliverability rates, and create a solid foundation for long-term email marketing success.
//             </p>
//             <p className="text-gray-700 leading-relaxed">
//               Whether you're using Microsoft 365, Google Workspace, or OfficeConnect, NetGains can help you implement best-in-class email deliverability practices including double opt-in verification, sender authentication, and list management strategies.
//             </p>
//           </div>
//         </section>
//       </div>
//     </BlogLayout>
//   );
// }