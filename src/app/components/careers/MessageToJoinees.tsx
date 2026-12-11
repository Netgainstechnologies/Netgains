import { Lightbulb, TrendingUp, Target } from "lucide-react";
import { Card } from "../ui/card";

export function MessageToJoinees() {
  const principles = [
    { icon: TrendingUp, label: "Hard work" },
    { icon: Lightbulb, label: "Self-learning" },
    { icon: Target, label: "Consistency" },
    { icon: TrendingUp, label: "Discipline" },
    { icon: Target, label: "Ownership" },
    { icon: Lightbulb, label: "Commitment to quality" },
  ];

  return (
    <section id="message" className="py-12 sm:py-16 md:py-20 bg-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl mb-4">
              <span className="text-orange-600">💬</span> Message to New Joinees
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Your journey begins today — and these individuals are living proof of what you can achieve
            </p>
          </div>

          {/* NEW: Expanded welcome message */}
          <div className="bg-white rounded-xl p-6 sm:p-8 mb-8 border border-orange-200 shadow-sm">
            <h3 className="text-2xl sm:text-3xl text-gray-900 mb-4">
              Welcome to Your Career Transformation
            </h3>
            <div className="space-y-4 text-base text-gray-700 leading-relaxed">
              <p>
                Joining NetGains means stepping into an environment where your potential is recognized, your growth is prioritized, and your contributions directly impact the success of enterprises across India. We've built our company on the principle that when talented individuals are given the right opportunities, support, and challenges, extraordinary things happen.
              </p>
              <p>
                The contributors featured on this page started their journeys just like you are today. Some joined fresh from college, others brought industry experience, but all shared one thing in common: a willingness to learn, adapt, and push beyond their comfort zones. Their success stories are testament to NetGains' commitment to nurturing talent and creating pathways for professional advancement.
              </p>
              <p>
                At NetGains, we don't believe in shortcuts or overnight success. We believe in building careers through meaningful work on real-world projects that serve hundreds of enterprise customers. You'll work with cutting-edge cloud technologies, collaborate with experienced engineers, and have the opportunity to take ownership of products that drive business value. Your growth trajectory is in your hands, supported by mentorship, training, and a culture that celebrates both individual achievement and team success.
              </p>
            </div>
          </div>

          <Card className="p-8 md:p-12 mb-12 bg-white border-orange-200 shadow-md">
            <div className="text-center mb-8">
              <h3 className="text-3xl mb-4">There is No Shortcut to Success</h3>
              <p className="text-xl text-gray-600 mb-4">Success is built on:</p>
              <p className="text-base text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
                These aren't just corporate values printed on posters — they are the lived principles that have enabled our team members to grow from junior engineers to technical leads, from support specialists to customer success managers, and from individual contributors to team builders. Every promotion, every pay raise, and every new responsibility has been earned through demonstrable excellence in these core areas.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="bg-orange-100 p-4 rounded-full mb-3">
                      <Icon className="w-8 h-8 text-orange-600" />
                    </div>
                    <span className="text-gray-900 font-medium">{principle.label}</span>
                  </div>
                );
              })}
            </div>

            {/* NEW: Detailed explanation of principles */}
            <div className="bg-orange-50 rounded-lg p-6 space-y-4 text-sm text-gray-700">
              <p className="leading-relaxed">
                <strong className="text-orange-600">Hard work</strong> means going beyond job descriptions to deliver exceptional results. It's staying late to resolve a customer issue, volunteering for challenging projects, and continuously improving your craft.
              </p>
              <p className="leading-relaxed">
                <strong className="text-orange-600">Self-learning</strong> is non-negotiable in technology. The tools and frameworks that are cutting-edge today will evolve tomorrow. Your ability to independently learn new technologies, debug complex issues, and stay current with industry trends will define your career trajectory.
              </p>
              <p className="leading-relaxed">
                <strong className="text-orange-600">Consistency</strong> builds trust. Managers, teammates, and customers rely on you. Showing up with the same level of dedication every day, meeting deadlines, and maintaining quality standards creates the foundation for greater responsibilities.
              </p>
              <p className="leading-relaxed">
                <strong className="text-orange-600">Discipline</strong> in following processes, writing clean code, documenting your work, and adhering to security protocols might seem tedious, but it's what separates amateur work from professional excellence.
              </p>
              <p className="leading-relaxed">
                <strong className="text-orange-600">Ownership</strong> means treating projects like they're your own business. When you take true ownership, you don't wait to be told what to do — you proactively identify problems, propose solutions, and drive outcomes.
              </p>
              <p className="leading-relaxed">
                <strong className="text-orange-600">Commitment to quality</strong> ensures everything you build lasts. Code that's properly tested, documentation that's thorough, customer communications that are clear — quality work compounds over time and builds your professional reputation.
              </p>
            </div>
          </Card>

          <div className="bg-orange-600 rounded-2xl p-8 md:p-12 text-white shadow-lg">
            <div className="text-center">
              <h3 className="text-3xl mb-6">Your Path to Success at NetGains</h3>
              <p className="text-xl mb-6 text-orange-50 leading-relaxed">
                When you work hard, learn continuously, take ownership, and deliver quality, you build your career 
                — and you help NetGains grow. This is a mutual partnership where your success directly contributes to our collective success.
              </p>
              <p className="text-lg text-orange-50 mb-6 leading-relaxed">
                The names you see on this page are proof that consistent effort pays off. They represent promotions earned, skills mastered, customers delighted, and challenges overcome. Each one started where you are now and built their success story through dedication and continuous improvement.
              </p>
              <p className="text-2xl text-white font-medium">
                Aim to make your journey the next inspiration for someone who joins after you.
              </p>
              <p className="text-base text-orange-100 mt-6 leading-relaxed max-w-3xl mx-auto">
                We invest in your growth through training programs, mentorship, conference sponsorships, and certification support. In return, we ask for your commitment to excellence, collaboration with teammates, and dedication to serving our customers. Together, we're building India's most trusted enterprise cloud platform — and you're now part of that mission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}