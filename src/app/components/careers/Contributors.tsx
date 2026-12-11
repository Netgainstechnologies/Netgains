import { ExternalLink } from "lucide-react";
import { Card } from "../ui/card";
import linkedinLogo from "@/assets/fb49fa851470cc63a0ae7d79bee76154f1fc4fbe.png";

export function Contributors() {
  const contributors = [
    { name: "Amit Kumar", linkedin: "https://www.linkedin.com/in/amit-kumar-itprofile/" },
    { name: "Gajanan Gawde", linkedin: "https://www.linkedin.com/in/gajanan-gawade-00a0028/" },
    { name: "Mitesh Patel", linkedin: "https://www.linkedin.com/in/mitesh11/" },
    { name: "Mihir Shroff", linkedin: "https://www.linkedin.com/in/mihir-shroff-571b8576/" },
    { name: "Dhananjai Mishra", linkedin: "https://www.linkedin.com/in/dhananjaimishra/" },
    { name: "Mayur Parmar", linkedin: "https://www.linkedin.com/in/mayurparmar777/" },
    { name: "Abhijit Sargar", linkedin: "https://www.linkedin.com/in/abhijeet-sargar-4132381a/" },
    { name: "Prasad Poojari", linkedin: "https://www.linkedin.com/in/prasad-poojari-421b9a28/" },
    { name: "Pratik Amburle", linkedin: "https://www.linkedin.com/in/pratik-amburle/" },
    { name: "Jaikumar Vala", linkedin: "https://www.linkedin.com/in/jaykumar-vala-5b4aa74b/" },
    { name: "Jitendra Ingle", linkedin: "https://www.linkedin.com/in/jitendra-ingale/" },
    { name: "Santosh Nadar", linkedin: "https://www.linkedin.com/in/santosh-nadar-05b3ab17/" },
    { name: "Mukesh Murugan", linkedin: "https://www.linkedin.com/in/mukesh-murugan-a597ba121/" },
    { name: "Sanjay Vishkarma", linkedin: "https://www.linkedin.com/in/sanjayvishwakarma22/" },
    { name: "Santosh Shere", linkedin: "https://www.linkedin.com/in/santosh-shere/" },
    { name: "Shailendra Tripathi", linkedin: "https://www.linkedin.com/in/shailendrat/" },
    { name: "Divya Shrivastav", linkedin: "https://www.linkedin.com/in/divya-shrivastav-3267141b5/" },
    { name: "Pratiksha Nikam", linkedin: "https://www.linkedin.com/in/pratiksha-nikamhr/" },
    { name: "Amin Ansari", linkedin: "https://www.linkedin.com/in/amin-ansari-18808063/" },
    { name: "Dileep Pattammadathil", linkedin: "https://www.linkedin.com/in/dileep-pattammadathil-0b192052/" },
    { name: "Shruti Bagule", linkedin: "https://www.linkedin.com/in/shruti-bagule-93713422/" },
    { name: "Akshay Chavan", linkedin: "https://www.linkedin.com/in/akshaychavan180194/" },
    { name: "Shailesh Mishra", linkedin: "https://www.linkedin.com/in/shaileshlive/" },
    { name: "Lal Bihari Tiwari", linkedin: "https://www.linkedin.com/in/lalbiharitiwari/" },
    { name: "Anup Menon", linkedin: "https://www.linkedin.com/in/anup-menon/" },
  ];

  return (
    <section id="contributors" className="py-8 bg-white" data-contributors>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-4">
              <span className="text-orange-600">🌐</span> Contributors & Their LinkedIn Profiles
            </h2>
            <p className="text-xl text-gray-600">
              Living proof of what steady effort, continuous learning, and ownership achieve
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contributors.map((contributor, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-gray-200 hover:border-orange-300">
                <a 
                  href={contributor.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded">
                      <img src={linkedinLogo} alt="LinkedIn" className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-gray-900 group-hover:text-orange-600 transition-colors">
                        {contributor.name}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-orange-600 transition-colors" />
                </a>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-orange-50 border border-orange-300 rounded-xl p-8">
            <p className="text-center text-gray-700 text-lg">
              These individuals are living proof that with hard work, self-learning, consistency, discipline, 
              ownership, and commitment to quality — you can build a remarkable career at NetGains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}