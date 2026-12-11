import { useState, useEffect } from "react";
import { Briefcase, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { JobCard } from "./JobCard";

interface JobListing {
  id: string;
  job_title: string;
  department: string;
  location: string;
  experience: string;
  job_description: string;
  status: string;
}

interface OpenPositionsProps {
  onNavigateToApply?: () => void;
}

// Sample fallback data for when API is not available
const FALLBACK_JOBS: JobListing[] = [
  {
    id: "job-001",
    job_title: "Senior Software Engineer",
    department: "Engineering",
    location: "Mumbai, India / Remote",
    experience: "5+ years",
    job_description: "Lead development of scalable email infrastructure systems. Work with cutting-edge technologies and mentor junior developers in a collaborative environment.",
    status: "active"
  },
  {
    id: "job-002",
    job_title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Mumbai, India / Hybrid",
    experience: "3-5 years",
    job_description: "Build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure high availability of our enterprise SaaS platforms.",
    status: "active"
  },
  {
    id: "job-003",
    job_title: "Product Manager",
    department: "Product",
    location: "Mumbai, India",
    experience: "4+ years",
    job_description: "Drive product strategy and roadmap for our email deliverability solutions. Work closely with engineering and customers to deliver impactful features.",
    status: "active"
  },
  {
    id: "job-004",
    job_title: "UI/UX Designer",
    department: "Design",
    location: "Mumbai, India / Remote",
    experience: "3+ years",
    job_description: "Create intuitive and delightful user experiences for our B2B SaaS products. Collaborate with product and engineering teams to bring designs to life.",
    status: "active"
  }
];

export function OpenPositions({ onNavigateToApply }: OpenPositionsProps) {
  const [jobListings, setJobListings] = useState<JobListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);

  // Fetch active job listings from Supabase
  useEffect(() => {
    const fetchJobListings = async () => {
      try {
        const { projectId, publicAnonKey } = await import('/utils/supabase/info');
        
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/active`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (!response.ok) {
          throw new Error('API endpoint not configured');
        }

        const data = await response.json();
        
        if (data.success && Array.isArray(data.jobs)) {
          setJobListings(data.jobs);
          setUsingFallback(false);
        } else {
          // If API returns empty, use fallback
          throw new Error('No jobs returned from API');
        }
      } catch (err) {
        console.warn('Job listings API not available, using sample data:', err);
        // Use fallback data when API is not available
        setJobListings(FALLBACK_JOBS);
        setUsingFallback(true);
        setError(''); // Clear error since we're using fallback
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobListings();
  }, []);

  const hasOpenPositions = jobListings.length > 0;

  const scrollToApply = () => {
    const applySection = document.getElementById('apply-for-role');
    if (applySection) {
      const headerOffset = 80; // Account for fixed/sticky header height
      const elementPosition = applySection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    onNavigateToApply?.();
  };

  const handleViewDetails = (jobId: string) => {
    // Future implementation: Navigate to job detail page or open modal
    console.log('View details for job:', jobId);
    // For now, scroll to apply section
    scrollToApply();
  };

  const handleApplyNow = (jobId: string) => {
    // Future implementation: Pre-fill application form with job details
    console.log('Apply for job:', jobId);
    scrollToApply();
  };

  return (
    <section id="job-openings" className="py-8 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center md:text-center mb-8">
            <div className="flex justify-center md:justify-center mb-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Briefcase className="w-8 h-8 text-orange-600" aria-hidden="true" />
              </div>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Open Job Positions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore current opportunities and find a role where you can grow with NetGains.
            </p>
          </div>

          {/* Dev Notice (shown only when using fallback data) */}
          {usingFallback && (
            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mb-6">
              <p className="text-sm">
                <strong>Note:</strong> Job listings API not configured yet. Displaying sample data. 
                See <code className="bg-blue-100 px-2 py-0.5 rounded">/SUPABASE_JOB_LISTINGS_API.md</code> for setup instructions.
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-4" aria-hidden="true" />
              <p className="text-lg text-gray-600">Loading available positions...</p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 md:p-12 text-center">
              <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" aria-hidden="true" />
              <h3 className="text-2xl mb-3 text-gray-900">
                Unable to Load Positions
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {error}. Please try again later or submit your resume below.
              </p>
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white"
                onClick={scrollToApply}
                aria-label="Submit your resume"
              >
                Submit Resume
              </Button>
            </div>
          ) : hasOpenPositions ? (
            /* Job Listings Grid */
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {jobListings.map((job) => (
                  <JobCard
                    key={job.id}
                    title={job.job_title}
                    department={job.department}
                    location={job.location}
                    experience={job.experience}
                    description={job.job_description}
                    onViewDetails={() => handleViewDetails(job.id)}
                    onApplyNow={() => handleApplyNow(job.id)}
                  />
                ))}
              </div>

              {/* Section Footer CTA */}
              <div className="text-center pt-4">
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8"
                  onClick={scrollToApply}
                  aria-label="View all job openings and apply"
                >
                  View All Openings
                  <Briefcase className="w-5 h-5 ml-2" aria-hidden="true" />
                </Button>
              </div>
            </>
          ) : (
            /* Empty State - No active positions */
            <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-8 md:p-12 text-center">
              <div className="flex justify-center mb-4">
                <AlertCircle className="w-12 h-12 text-orange-600" aria-hidden="true" />
              </div>
              <h3 className="text-2xl mb-3 text-gray-900">
                No Open Positions Right Now
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                We don't have any open positions at the moment, but we're always looking for exceptional talent. 
                Submit your resume using the form below and we'll keep you in mind for future opportunities.
              </p>
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white"
                onClick={scrollToApply}
                aria-label="Submit your resume for future opportunities"
              >
                Submit Resume
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
