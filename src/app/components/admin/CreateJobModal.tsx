import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { adminFetch } from '../../utils/adminApi';
import { projectId } from '../../../../utils/supabase/info';

interface JobPostingFormData {
  job_title: string;
  department: string;
  location: string;
  experience: string;
  job_description: string;
  status: 'active' | 'inactive';
}

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateJobModal({ isOpen, onClose, onSuccess }: CreateJobModalProps) {
  const [formData, setFormData] = useState<JobPostingFormData>({
    job_title: '',
    department: '',
    location: '',
    experience: '',
    job_description: '',
    status: 'active'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Debug logging
  console.log('CreateJobModal rendered, isOpen:', isOpen);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error when user types
  };

  const validateForm = (): boolean => {
    if (!formData.job_title.trim()) {
      setError('Job title is required');
      return false;
    }
    if (formData.job_title.length < 3) {
      setError('Job title must be at least 3 characters');
      return false;
    }
    if (!formData.department.trim()) {
      setError('Department is required');
      return false;
    }
    if (!formData.location.trim()) {
      setError('Location is required');
      return false;
    }
    if (!formData.experience.trim()) {
      setError('Experience requirement is required');
      return false;
    }
    if (!formData.job_description.trim()) {
      setError('Job description is required');
      return false;
    }
    if (formData.job_description.length < 50) {
      setError('Job description must be at least 50 characters');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submitted with data:', formData);
    
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    console.log('Form validation passed, submitting to backend...');
    setIsSubmitting(true);
    setError('');

    try {
      
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings`;
      console.log('Submitting to URL:', url);
      console.log('Request body:', JSON.stringify(formData));
      
      const response = await adminFetch(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response data:', result);

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create job posting');
      }

      console.log('Job created successfully!');
      
      // Reset form
      setFormData({
        job_title: '',
        department: '',
        location: '',
        experience: '',
        job_description: '',
        status: 'active'
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error creating job:', err);
      setError(err instanceof Error ? err.message : 'Failed to create job posting');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        job_title: '',
        department: '',
        location: '',
        experience: '',
        job_description: '',
        status: 'active'
      });
      setError('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Create New Job Posting</h2>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Job Title */}
          <div>
            <Label htmlFor="job_title" className="text-sm font-medium text-gray-700 mb-2">
              Job Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="job_title"
              name="job_title"
              type="text"
              value={formData.job_title}
              onChange={handleInputChange}
              placeholder="e.g., Senior Software Engineer"
              disabled={isSubmitting}
              className="w-full"
              required
            />
          </div>

          {/* Department */}
          <div>
            <Label htmlFor="department" className="text-sm font-medium text-gray-700 mb-2">
              Department <span className="text-red-500">*</span>
            </Label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Product">Product</option>
              <option value="Design">Design</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="Customer Success">Customer Success</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location" className="text-sm font-medium text-gray-700 mb-2">
              Location <span className="text-red-500">*</span>
            </Label>
            <Input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="e.g., Mumbai, India / Remote"
              disabled={isSubmitting}
              className="w-full"
              required
            />
          </div>

          {/* Experience */}
          <div>
            <Label htmlFor="experience" className="text-sm font-medium text-gray-700 mb-2">
              Experience Required <span className="text-red-500">*</span>
            </Label>
            <Input
              id="experience"
              name="experience"
              type="text"
              value={formData.experience}
              onChange={handleInputChange}
              placeholder="e.g., 5+ years, 3-5 years, Entry Level"
              disabled={isSubmitting}
              className="w-full"
              required
            />
          </div>

          {/* Job Description */}
          <div>
            <Label htmlFor="job_description" className="text-sm font-medium text-gray-700 mb-2">
              Job Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="job_description"
              name="job_description"
              value={formData.job_description}
              onChange={handleInputChange}
              placeholder="Provide detailed job description, responsibilities, requirements, and qualifications..."
              disabled={isSubmitting}
              className="w-full min-h-[150px]"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.job_description.length} characters (minimum 50 required)
            </p>
          </div>

          {/* Status */}
          <div>
            <Label htmlFor="status" className="text-sm font-medium text-gray-700 mb-2">
              Status <span className="text-red-500">*</span>
            </Label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="active">Active (Visible on Career Page)</option>
              <option value="inactive">Inactive (Hidden from Career Page)</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Job Posting'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
