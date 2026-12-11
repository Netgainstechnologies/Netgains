import { useState } from 'react';
import { Button } from '../ui/button';
import { projectId, publicAnonKey } from '/utils/supabase/info';

interface CommentFormProps {
  articleSlug?: string;
  articleTitle?: string;
}

export function CommentForm({ articleSlug, articleTitle }: CommentFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/blog-comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            name,
            email,
            comment,
            articleSlug: articleSlug || 'unknown',
            articleTitle: articleTitle || 'Unknown Article',
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit comment');
      }

      console.log('Comment submitted successfully:', data);
      setSubmitStatus('success');
      
      // Reset form
      setName('');
      setEmail('');
      setComment('');

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);

    } catch (error) {
      console.error('Error submitting comment:', error);
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-black">
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
        Leave a Reply
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Field */}
        <div>
          <label htmlFor="comment-name" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="comment-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-gray-900 font-semibold"
            placeholder="John Doe"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="comment-email" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Email <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            id="comment-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white text-gray-900 font-semibold"
            placeholder="john@example.com"
          />
        </div>

        {/* Comment Field */}
        <div>
          <label htmlFor="comment-text" className="block text-sm font-semibold text-gray-700 mb-2">
            Comment <span className="text-red-600">*</span>
          </label>
          <textarea
            id="comment-text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none bg-white text-gray-900 font-semibold"
            placeholder="Share your thoughts..."
          />
        </div>

        {/* Required Notice */}
        <p className="text-xs text-gray-600 font-semibold">
          <span className="text-red-600">*</span> Required fields
        </p>

        {/* Privacy Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-xs text-gray-700 font-semibold leading-relaxed">
            By submitting this form, you agree to our{' '}
            <a href="#" className="text-blue-600 hover:underline font-semibold">
              Privacy Policy
            </a>
            . Your email address will not be published. We respect your privacy and will never share your information.
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button 
            type="submit"
            className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-2.5 h-auto font-medium"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Post Comment'}
          </Button>
        </div>

        {/* Submit Status */}
        {submitStatus === 'success' && (
          <div className="mt-3 text-sm text-green-600 font-semibold">
            Comment submitted successfully!
          </div>
        )}
        {submitStatus === 'error' && (
          <div className="mt-3 text-sm text-red-600 font-semibold">
            {errorMessage}
          </div>
        )}
      </form>
    </div>
  );
}