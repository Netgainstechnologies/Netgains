import { MapPin, Briefcase, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { motion } from "motion/react";

interface JobCardProps {
  title: string;
  department: string;
  location: string;
  experience: string;
  description: string;
  onViewDetails: () => void;
  onApplyNow: () => void;
}

export function JobCard({
  title,
  department,
  location,
  experience,
  description,
  onViewDetails,
  onApplyNow,
}: JobCardProps) {
  return (
    <motion.div
      className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-orange-400 hover:shadow-lg transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-2xl text-gray-900 pr-2">
            {title}
          </h3>
          <span className="bg-orange-100 text-orange-700 text-sm px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            {department}
          </span>
        </div>
      </div>

      {/* Job Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2 text-orange-600 flex-shrink-0" aria-hidden="true" />
          <span>{location}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2 text-orange-600 flex-shrink-0" aria-hidden="true" />
          <span>{experience} experience</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-6 line-clamp-3">
        {description}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          className="flex-1 border-2 border-orange-600 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
          onClick={onViewDetails}
          aria-label={`View details for ${title} position`}
        >
          View Details
        </Button>
        <Button
          className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
          onClick={onApplyNow}
          aria-label={`Apply now for ${title} position`}
        >
          <Briefcase className="w-4 h-4 mr-2" aria-hidden="true" />
          Apply Now
        </Button>
      </div>
    </motion.div>
  );
}
