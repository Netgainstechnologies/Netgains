import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { adminFetch } from '../../utils/adminApi';
import { projectId } from '../../../../utils/supabase/info';

interface JobListing {
  id: string;
  job_title: string;
  department: string;
  location: string;
  experience: string;
  job_description: string;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

interface EditJobModalProps {
  isOpen: boolean;
  job: JobListing | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function EditJobModal({ isOpen, job, onClose, onSuccess }: EditJobModalProps) {
  const [formData, setFormData] = useState<Omit<JobListing, 'id' | 'created_at' | 'updated_at'>>({
    job_title: '',
    department: '',
    location: '',
    experience: '',
    job_description: '',
    status: 'active'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Update form data when job changes
  useEffect(() => {
    if (job) {
      setFormData({
        job_title: job.job_title,
        department: job.department,
        location: job.location,
        experience: job.experience,
        job_description: job.job_description,
        status: job.status
      });
    }
  }, [job]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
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
    
    if (!job || !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/${job.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to update job posting');
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error updating job:', err);
      setError(err instanceof Error ? err.message : 'Failed to update job posting');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setError('');
      onClose();
    }
  };

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Edit Job Posting</h2>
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
            <Label htmlFor="edit_job_title" className="text-sm font-medium text-gray-700 mb-2">
              Job Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="edit_job_title"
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
            <Label htmlFor="edit_department" className="text-sm font-medium text-gray-700 mb-2">
              Department <span className="text-red-500">*</span>
            </Label>
            <select
              id="edit_department"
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
            <Label htmlFor="edit_location" className="text-sm font-medium text-gray-700 mb-2">
              Location <span className="text-red-500">*</span>
            </Label>
            <Input
              id="edit_location"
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
            <Label htmlFor="edit_experience" className="text-sm font-medium text-gray-700 mb-2">
              Experience Required <span className="text-red-500">*</span>
            </Label>
            <Input
              id="edit_experience"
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
            <Label htmlFor="edit_job_description" className="text-sm font-medium text-gray-700 mb-2">
              Job Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="edit_job_description"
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
            <Label htmlFor="edit_status" className="text-sm font-medium text-gray-700 mb-2">
              Status <span className="text-red-500">*</span>
            </Label>
            <select
              id="edit_status"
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

          {/* Metadata */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Created:</span> {new Date(job.created_at).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Last Updated:</span> {new Date(job.updated_at).toLocaleString()}
            </p>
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
                  Updating...
                </>
              ) : (
                'Update Job Posting'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
