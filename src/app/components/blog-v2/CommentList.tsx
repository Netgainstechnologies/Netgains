import { useState, useEffect } from 'react';
import { MessageCircle, User } from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

interface Comment {
  id: string;
  name: string;
  comment: string;
  submittedAt: string;
  adminReply: string | null;
}

interface CommentListProps {
  articleSlug?: string;
}

export function CommentList({ articleSlug }: CommentListProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!articleSlug) {
      setIsLoading(false);
      return;
    }

    const fetchComments = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/blog-comments/article/${articleSlug}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch comments');
        }

        console.log('Fetched published comments:', data);
        setComments(data.comments || []);

      } catch (error) {
        console.error('Error fetching comments:', error);
        setError(error instanceof Error ? error.message : 'Failed to load comments');
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [articleSlug]);

  // Format date to readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200">
        <div className="flex items-center gap-2 mb-6">
          <MessageCircle className="w-6 h-6 text-gray-700" />
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
            Comments
          </h3>
        </div>
        <p className="text-gray-600 font-semibold">Loading comments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200">
        <div className="flex items-center gap-2 mb-6">
          <MessageCircle className="w-6 h-6 text-gray-700" />
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
            Comments
          </h3>
        </div>
        <p className="text-red-600 font-semibold">{error}</p>
      </div>
    );
  }

  if (comments.length === 0) {
    return null; // Don't show anything if there are no comments
  }

  return (
    <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle className="w-6 h-6 text-gray-700" />
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-white rounded-lg p-5 border border-gray-200">
            {/* Comment Header */}
            <div className="flex items-start gap-3 mb-3">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Name and Date */}
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-bold text-gray-900">
                  {comment.name}
                </h4>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">
                  {formatDate(comment.submittedAt)}
                </p>
              </div>
            </div>

            {/* Comment Text */}
            <div className="ml-13 pl-0">
              <p className="text-gray-700 font-semibold leading-relaxed whitespace-pre-wrap">
                {comment.comment}
              </p>

              {/* Admin Reply */}
              {comment.adminReply && (
                <div className="mt-4 pl-4 border-l-3 border-blue-600 bg-blue-50 p-4 rounded-r-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="w-3 h-3 text-white" />
                    </div>
                    <p className="text-sm font-bold text-blue-900">
                      NetGains Team
                    </p>
                  </div>
                  <p className="text-sm text-gray-700 font-semibold leading-relaxed whitespace-pre-wrap">
                    {comment.adminReply}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
