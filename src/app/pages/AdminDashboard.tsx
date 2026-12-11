import { useState, useEffect } from 'react';
import { 
  Users, 
  User,
  Mail, 
  Search, 
  Filter, 
  Download, 
  Eye,
  X,
  CheckCircle,
  Clock,
  XCircle,
  Building2,
  Phone,
  Globe,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Trash2,
  ArrowUpDown,
  Lock,
  AlertCircle,
  FileText,
  Plus,
  Briefcase,
  Star,
  Edit,
  Power,
  PowerOff,
  LogOut
} from 'lucide-react';
import { CreateJobModal } from '../components/admin/CreateJobModal';
import { EditJobModal } from '../components/admin/EditJobModal';
import { adminFetch } from '../utils/adminApi';
import { supabase } from '../utils/supabaseClient';
import { projectId } from '../../../utils/supabase/info';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

interface Partner {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  partnerType?: string;
  region?: string;
  country?: string;
  submittedAt?: string;
  registrationDate?: Date;
  status: 'pending' | 'approved' | 'rejected';
  remarks?: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  submittedDate: Date;
  status: 'new' | 'contacted' | 'converted' | 'rejected';
  remarks?: string;
}

interface CareerApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  message: string;
  resumeFileName: string;
  resumeFileType: string;
  resumeFileSize: number;
  resumeStoragePath?: string;
  resumeDownloadUrl?: string;
  submittedDate: Date;
  submittedAt?: string;
  status: 'new' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  remarks?: string;
}

interface BlogComment {
  id: string;
  name: string;
  email: string;
  comment: string;
  articleSlug: string;
  articleTitle: string;
  submittedDate: Date;
  submittedAt?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminReply?: string;
}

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

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'partners' | 'contacts' | 'careers' | 'comments' | 'jobs'>('partners');
  const [partners, setPartners] = useState<Partner[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [careers, setCareers] = useState<CareerApplication[]>([]);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<Partner | ContactSubmission | CareerApplication | BlogComment | JobListing | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [sortField, setSortField] = useState<string>('registrationDate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [isLoadingPartners, setIsLoadingPartners] = useState(false);
  const [partnersError, setPartnersError] = useState('');
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [contactsError, setContactsError] = useState('');
  const [isLoadingCareers, setIsLoadingCareers] = useState(false);
  const [careersError, setCareersError] = useState('');
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [commentsError, setCommentsError] = useState('');
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [jobsError, setJobsError] = useState('');
  const [currentRemarks, setCurrentRemarks] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateJobModal, setShowCreateJobModal] = useState(false);
  const [showEditJobModal, setShowEditJobModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [createFormData, setCreateFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    partnerType: '',
    region: ''
  });
  const [createError, setCreateError] = useState('');

  // Fetch partner applications from backend
  const fetchPartnerApplications = async () => {
    setIsLoadingPartners(true);
    setPartnersError('');
    
    try {
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'GET',
          headers: {
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch partner applications');
      }

      console.log('Partner applications API response:', result);
      console.log('Applications array:', result.applications);

      // Transform backend data to match Partner interface
      const transformedPartners: Partner[] = result.applications.map((app: any) => ({
        id: app.id,
        companyName: app.companyName,
        contactName: app.contactName,
        email: app.email,
        phone: app.phone,
        website: app.website,
        partnerType: app.partnerType,
        region: app.region,
        country: app.region, // Use region as country for compatibility
        registrationDate: new Date(app.submittedAt),
        submittedAt: app.submittedAt,
        status: app.status || 'pending',
        remarks: app.remarks || ''
      }));

      // Combine with mock data if needed, or replace entirely
      setPartners(transformedPartners.length > 0 ? transformedPartners : []);
      
    } catch (error) {
      console.error('Error fetching partner applications:', error);
      setPartnersError(error instanceof Error ? error.message : 'Failed to load partner applications');
      // Keep using mock data on error
    } finally {
      setIsLoadingPartners(false);
    }
  };

  useEffect(() => {
    fetchPartnerApplications();
  }, []);

  // Fetch contact submissions from backend
  useEffect(() => {
    const fetchContactSubmissions = async () => {
      setIsLoadingContacts(true);
      setContactsError('');
      
      try {
          
        const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/contact-submissions`,
          {
            method: 'GET',
            headers: {
            }
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to fetch contact submissions');
        }

        // Transform backend data to match ContactSubmission interface
        const transformedContacts: ContactSubmission[] = result.submissions.map((sub: any) => ({
          id: sub.id,
          name: sub.name,
          email: sub.email,
          phone: sub.phone,
          company: sub.company,
          service: sub.service,
          message: sub.message,
          submittedDate: new Date(sub.submittedAt),
          status: sub.status || 'new',
          remarks: sub.remarks || ''
        }));

        // Combine with mock data if needed, or replace entirely
        setContacts(transformedContacts.length > 0 ? transformedContacts : []);
        
      } catch (error) {
        console.error('Error fetching contact submissions:', error);
        setContactsError(error instanceof Error ? error.message : 'Failed to load contact submissions');
        // Keep using mock data on error
      } finally {
        setIsLoadingContacts(false);
      }
    };

    fetchContactSubmissions();
  }, []);

  // Fetch career applications from backend
  useEffect(() => {
    const fetchCareerApplications = async () => {
      setIsLoadingCareers(true);
      setCareersError('');
      
      try {
          
        const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/career-applications`,
          {
            method: 'GET',
            headers: {
            }
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to fetch career applications');
        }

        // Transform backend data to match CareerApplication interface
        const transformedCareers: CareerApplication[] = result.applications.map((app: any) => ({
          id: app.id,
          fullName: app.fullName,
          email: app.email,
          phone: app.phone,
          position: app.position,
          message: app.message,
          resumeFileName: app.resumeFileName,
          resumeFileType: app.resumeFileType,
          resumeFileSize: app.resumeFileSize,
          resumeStoragePath: app.resumeStoragePath,
          resumeDownloadUrl: app.resumeDownloadUrl,
          submittedDate: new Date(app.submittedAt),
          submittedAt: app.submittedAt,
          status: app.status || 'new',
          remarks: app.remarks || ''
        }));

        setCareers(transformedCareers.length > 0 ? transformedCareers : []);
        
      } catch (error) {
        console.error('Error fetching career applications:', error);
        setCareersError(error instanceof Error ? error.message : 'Failed to load career applications');
      } finally {
        setIsLoadingCareers(false);
      }
    };

    fetchCareerApplications();
  }, []);

  // Fetch blog comments from backend
  useEffect(() => {
    const fetchBlogComments = async () => {
      setIsLoadingComments(true);
      setCommentsError('');
      
      try {
          
        const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/blog-comments`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch blog comments: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Blog comments response:', data);

        if (data.success && Array.isArray(data.comments)) {
          const transformedComments: BlogComment[] = data.comments.map((comment: any) => ({
            id: comment.id,
            name: comment.name,
            email: comment.email,
            comment: comment.comment,
            articleSlug: comment.articleSlug,
            articleTitle: comment.articleTitle,
            submittedDate: new Date(comment.submittedAt),
            submittedAt: comment.submittedAt,
            status: comment.status || 'pending',
            adminReply: comment.adminReply || ''
          }));

          setComments(transformedComments.length > 0 ? transformedComments : []);
        }
        
      } catch (error) {
        console.error('Error fetching blog comments:', error);
        setCommentsError(error instanceof Error ? error.message : 'Failed to load blog comments');
      } finally {
        setIsLoadingComments(false);
      }
    };

    fetchBlogComments();
  }, []);

  // Fetch job listings from backend
  useEffect(() => {
    const fetchJobListings = async () => {
      setIsLoadingJobs(true);
      setJobsError('');
      
      try {
          
        const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );

        if (!response.ok) {
          throw new Error('API endpoint not configured');
        }

        const data = await response.json();
        console.log('Job listings response:', data);

        if (data.success && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
          setJobsError(''); // Clear any previous errors
        } else {
          throw new Error('Invalid API response');
        }
        
      } catch (error) {
        console.warn('Job listings API not available:', error);
        // Set a user-friendly message instead of showing raw error
        setJobsError('setup-required');
        setJobs([]);
      } finally {
        setIsLoadingJobs(false);
      }
    };

    fetchJobListings();
  }, []);

  // Statistics
  const partnerStats = {
    total: partners.length,
    approved: partners.filter(p => p.status === 'approved').length,
    pending: partners.filter(p => p.status === 'pending').length,
    rejected: partners.filter(p => p.status === 'rejected').length
  };

  const contactStats = {
    total: contacts.length,
    new: contacts.filter(c => c.status === 'new').length,
    contacted: contacts.filter(c => c.status === 'contacted').length,
    converted: contacts.filter(c => c.status === 'converted').length,
    rejected: contacts.filter(c => c.status === 'rejected').length
  };

  const careerStats = {
    total: careers.length,
    new: careers.filter(c => c.status === 'new').length,
    reviewing: careers.filter(c => c.status === 'reviewing').length,
    shortlisted: careers.filter(c => c.status === 'shortlisted').length,
    hired: careers.filter(c => c.status === 'hired').length
  };

  const commentStats = {
    total: comments.length,
    pending: comments.filter(c => c.status === 'pending').length,
    approved: comments.filter(c => c.status === 'approved').length,
    rejected: comments.filter(c => c.status === 'rejected').length
  };

  const jobStats = {
    total: jobs.length,
    active: jobs.filter(j => j.status === 'active').length,
    inactive: jobs.filter(j => j.status === 'inactive').length
  };

  // Filter and search
  const filteredPartners = partners.filter(partner => {
    const matchesSearch = 
      partner.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || partner.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredCareers = careers.filter(career => {
    const matchesSearch = 
      career.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || career.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredComments = comments.filter(comment => {
    const matchesSearch = 
      comment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.articleTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.comment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || comment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.job_description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = async (item: Partner | ContactSubmission | CareerApplication | BlogComment) => {
    // For career applications, fetch the full details with signed download URL
    if ('fullName' in item && activeTab === 'careers') {
      try {
          
        const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/career-applications/${item.id}`,
          {
            method: 'GET',
            headers: {
            }
          }
        );

        const result = await response.json();

        if (response.ok && result.application) {
          const app = result.application;
          const fullItem: CareerApplication = {
            ...item,
            resumeDownloadUrl: app.resumeDownloadUrl
          };
          setSelectedItem(fullItem);
        } else {
          setSelectedItem(item);
        }
      } catch (error) {
        console.error('Error fetching career application details:', error);
        setSelectedItem(item);
      }
    } else {
      setSelectedItem(item);
    }
    
    // For comments, use adminReply instead of remarks
    if ('comment' in item && activeTab === 'comments') {
      setCurrentRemarks(item.adminReply || '');
    } else {
      setCurrentRemarks(item.remarks || '');
    }
    setShowDetailModal(true);
  };

  const handleStatusAndRemarksUpdate = async (id: string, newStatus: string, remarks: string) => {
    setIsSaving(true);
    
    try {
      const endpoint = activeTab === 'partners' ? 'partner-applications' : 
                       activeTab === 'contacts' ? 'contact-submissions' : 
                       activeTab === 'comments' ? 'blog-comments' :
                       'career-applications';
      
      console.log(`Updating ${endpoint} ${id} with status: ${newStatus}, remarks: ${remarks}`);
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/${endpoint}/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(
            activeTab === 'comments' 
              ? { status: newStatus, adminReply: remarks }
              : { status: newStatus, remarks }
          )
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to update');
      }

      console.log(`Successfully updated ${endpoint}:`, result);

      // Update local state
      if (activeTab === 'partners') {
        setPartners(prev => prev.map(p => 
          p.id === id ? { ...p, status: newStatus as Partner['status'], remarks } : p
        ));
      } else if (activeTab === 'contacts') {
        setContacts(prev => prev.map(c => 
          c.id === id ? { ...c, status: newStatus as ContactSubmission['status'], remarks } : c
        ));
      } else if (activeTab === 'comments') {
        setComments(prev => prev.map(c => 
          c.id === id ? { ...c, status: newStatus as BlogComment['status'], adminReply: remarks } : c
        ));
      } else {
        setCareers(prev => prev.map(c => 
          c.id === id ? { ...c, status: newStatus as CareerApplication['status'], remarks } : c
        ));
      }

      setShowDetailModal(false);
    } catch (error) {
      console.error('Error updating status and remarks:', error);
      alert(error instanceof Error ? error.message : 'Failed to update status and remarks');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    // This function is deprecated - use handleStatusAndRemarksUpdate instead
    if (activeTab === 'partners') {
      setPartners(prev => prev.map(p => 
        p.id === id ? { ...p, status: newStatus as Partner['status'] } : p
      ));
    } else {
      setContacts(prev => prev.map(c => 
        c.id === id ? { ...c, status: newStatus as ContactSubmission['status'] } : c
      ));
    }
  };

  const handleDelete = async (id: string) => {
    // Confirm deletion
    const itemType = activeTab === 'partners' ? 'partner registration' : 
                     activeTab === 'contacts' ? 'contact submission' : 
                     activeTab === 'comments' ? 'blog comment' :
                     'career application';
    if (!window.confirm(`Are you sure you want to delete this ${itemType}? This action cannot be undone.`)) {
      return;
    }

    try {
      const endpoint = activeTab === 'partners' ? 'partner-applications' : 
                       activeTab === 'contacts' ? 'contact-submissions' : 
                       activeTab === 'comments' ? 'blog-comments' :
                       'career-applications';
      
      console.log(`Deleting ${endpoint} ${id}`);
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/${endpoint}/${id}`,
        {
          method: 'DELETE',
          headers: {
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete');
      }

      console.log(`Successfully deleted ${endpoint}:`, result);

      // Update local state to remove the deleted item
      if (activeTab === 'partners') {
        setPartners(prev => prev.filter(p => p.id !== id));
      } else if (activeTab === 'contacts') {
        setContacts(prev => prev.filter(c => c.id !== id));
      } else if (activeTab === 'comments') {
        setComments(prev => prev.filter(c => c.id !== id));
      } else {
        setCareers(prev => prev.filter(c => c.id !== id));
      }

      // Close detail modal if it's open for this item
      if (selectedItem && selectedItem.id === id) {
        setShowDetailModal(false);
      }

    } catch (error) {
      console.error('Error deleting:', error);
      alert(error instanceof Error ? error.message : 'Failed to delete. Please try again.');
    }
  };

  const handleExportData = () => {
    const data = activeTab === 'partners' ? filteredPartners : 
                 activeTab === 'contacts' ? filteredContacts : 
                 filteredCareers;
    const csv = convertToCSV(data);
    downloadCSV(csv, `${activeTab}_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const convertToCSV = (data: any[]) => {
    if (data.length === 0) return '';
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => Object.values(item).join(',')).join('\n');
    return `${headers}\n${rows}`;
  };

  const downloadCSV = (csv: string, filename: string) => {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const getStatusBadge = (status: string) => {
    // Default to 'pending' if status is undefined or invalid
    const validStatus = status || 'pending';
    
    const styles = {
      approved: 'bg-green-100 text-green-700 border-green-200',
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      new: 'bg-blue-100 text-blue-700 border-blue-200',
      contacted: 'bg-purple-100 text-purple-700 border-purple-200',
      converted: 'bg-green-100 text-green-700 border-green-200',
      // Recruitment-specific statuses for Career Applications
      reviewing: 'bg-blue-100 text-blue-700 border-blue-200',
      shortlisted: 'bg-green-100 text-green-700 border-green-200',
      hired: 'bg-purple-100 text-purple-700 border-purple-200'
    };

    const icons = {
      approved: <CheckCircle className="w-3 h-3" />,
      pending: <Clock className="w-3 h-3" />,
      rejected: <XCircle className="w-3 h-3" />,
      new: <Mail className="w-3 h-3" />,
      contacted: <Phone className="w-3 h-3" />,
      converted: <CheckCircle className="w-3 h-3" />,
      // Recruitment-specific icons for Career Applications
      reviewing: <Eye className="w-3 h-3" />,
      shortlisted: <Star className="w-3 h-3" />,
      hired: <CheckCircle className="w-3 h-3" />
    };

    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[validStatus as keyof typeof styles] || styles.pending}`}>
        {icons[validStatus as keyof typeof icons] || icons.pending}
        {validStatus.charAt(0).toUpperCase() + validStatus.slice(1)}
      </span>
    );
  };

  const handleCreatePartner = async () => {
    setIsSaving(true);
    setCreateError('');
    
    try {
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(createFormData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create partner');
      }

      console.log('Successfully created partner:', result);

      // Refresh the partner list from database
      await fetchPartnerApplications();

      // Reset form and close modal
      setCreateFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        website: '',
        partnerType: '',
        region: ''
      });
      setShowCreateModal(false);
      
    } catch (error) {
      console.error('Error creating partner:', error);
      setCreateError(error instanceof Error ? error.message : 'Failed to create partner');
    } finally {
      setIsSaving(false);
    }
  };

  // Job Postings Handlers
  const handleCreateJobSuccess = () => {
    // Refresh job listings
    const fetchJobListings = async () => {
      try {
          const response = await adminFetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        if (response.ok) {
          const data = await response.json();
          if (data.success && Array.isArray(data.jobs)) {
            setJobs(data.jobs);
          }
        }
      } catch (error) {
        console.error('Error refreshing job listings:', error);
      }
    };
    fetchJobListings();
  };

  const handleEditJob = (job: JobListing) => {
    setSelectedJob(job);
    setShowEditJobModal(true);
  };

  const handleDisableJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to disable this job posting?')) {
      return;
    }

    try {
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/${jobId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status: 'inactive' })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to disable job posting');
      }

      handleCreateJobSuccess(); // Refresh list
    } catch (error) {
      console.error('Error disabling job:', error);
      alert('Failed to disable job posting');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to permanently delete this job posting? This action cannot be undone.')) {
      return;
    }

    try {
      
      const response = await adminFetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/job-listings/${jobId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete job posting');
      }

      handleCreateJobSuccess(); // Refresh list
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job posting');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-[0px]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Header */}
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">
                Manage partner registrations, contact submissions, career applications, blog comments, and job postings
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:ring-offset-2"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => {
                  setActiveTab('partners');
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'partners'
                    ? 'text-[#0060b4] border-b-2 border-[#0060b4] bg-blue-50/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="hidden sm:inline">Partner Registrations</span>
                  <span className="sm:hidden">Partners</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {partnerStats.total}
                  </span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('contacts');
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'contacts'
                    ? 'text-[#0060b4] border-b-2 border-[#0060b4] bg-blue-50/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="hidden sm:inline">Contact Submissions</span>
                  <span className="sm:hidden">Contacts</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {contactStats.total}
                  </span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('careers');
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'careers'
                    ? 'text-[#0060b4] border-b-2 border-[#0060b4] bg-blue-50/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="hidden sm:inline">Career Applications</span>
                  <span className="sm:hidden">Careers</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {careerStats.total}
                  </span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('comments');
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'comments'
                    ? 'text-[#0060b4] border-b-2 border-[#0060b4] bg-blue-50/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span className="hidden sm:inline">Blog Comments</span>
                  <span className="sm:hidden">Comments</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {commentStats.total}
                  </span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('jobs');
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === 'jobs'
                    ? 'text-[#0060b4] border-b-2 border-[#0060b4] bg-blue-50/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="hidden sm:inline">Job Postings</span>
                  <span className="sm:hidden">Jobs</span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                    {jobStats.total}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {activeTab === 'partners' ? (
              <>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Total Partners</p>
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{partnerStats.total}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Approved</p>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{partnerStats.approved}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Pending</p>
                    <Clock className="w-5 h-5 text-yellow-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-yellow-600">{partnerStats.pending}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Rejected</p>
                    <XCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-red-600">{partnerStats.rejected}</p>
                </div>
              </>
            ) : activeTab === 'contacts' ? (
              <>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Total Contacts</p>
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{contactStats.total}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">New</p>
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-blue-600">{contactStats.new}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Contacted</p>
                    <Phone className="w-5 h-5 text-purple-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-purple-600">{contactStats.contacted}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Converted</p>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{contactStats.converted}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Rejected</p>
                    <XCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-red-600">{contactStats.rejected}</p>
                </div>
              </>
            ) : activeTab === 'comments' ? (
              <>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Total Comments</p>
                    <FileText className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{commentStats.total}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Pending</p>
                    <Clock className="w-5 h-5 text-yellow-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-yellow-600">{commentStats.pending}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Approved</p>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{commentStats.approved}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Rejected</p>
                    <XCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-red-600">{commentStats.rejected}</p>
                </div>
              </>
            ) : activeTab === 'jobs' ? (
              <>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Total Jobs</p>
                    <Briefcase className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{jobStats.total}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Active</p>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{jobStats.active}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Inactive</p>
                    <PowerOff className="w-5 h-5 text-gray-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-600">{jobStats.inactive}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Public Visible</p>
                    <Eye className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-blue-600">{jobStats.active}</p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Total Applications</p>
                    <Briefcase className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{careerStats.total}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">New</p>
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-blue-600">{careerStats.new}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Shortlisted</p>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">{careerStats.shortlisted}</p>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Hired</p>
                    <CheckCircle className="w-5 h-5 text-purple-500" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-purple-600">{careerStats.hired}</p>
                </div>
              </>
            )}
          </div>

          {/* Filters and Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm"
                />
              </div>

              {/* Status Filter */}
              <div className="relative sm:w-48">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm appearance-none bg-white"
                >
                  <option value="all">All Status</option>
                  {activeTab === 'partners' ? (
                    <>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </>
                  ) : activeTab === 'contacts' ? (
                    <>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="rejected">Rejected</option>
                    </>
                  ) : activeTab === 'comments' ? (
                    <>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </>
                  ) : (
                    <>
                      <option value="new">New</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                      <option value="hired">Hired</option>
                    </>
                  )}
                </select>
              </div>

              {/* Export Button */}
              <button
                onClick={handleExportData}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0060b4] text-white rounded-lg hover:bg-[#004d94] transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export CSV</span>
                <span className="sm:hidden">Export</span>
              </button>

              {/* Create Partner Button */}
              {activeTab === 'partners' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0060b4] text-white rounded-lg hover:bg-[#004d94] transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create Partner</span>
                  <span className="sm:hidden">Create</span>
                </button>
              )}
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              {activeTab === 'partners' ? (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Company
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">
                        Contact Person
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden xl:table-cell">
                        Country
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredPartners.map((partner) => (
                      <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Building2 className="w-5 h-5 text-[#0060b4]" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 truncate">{partner.companyName}</p>
                              <p className="text-sm text-gray-500 md:hidden truncate">{partner.contactName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <p className="text-sm text-gray-900">{partner.contactName}</p>
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          <p className="text-sm text-gray-600">{partner.email}</p>
                        </td>
                        <td className="px-4 py-4 hidden xl:table-cell">
                          <p className="text-sm text-gray-600">{partner.country}</p>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(partner.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewDetails(partner)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#0060b4] hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                              <span className="hidden sm:inline">View</span>
                            </button>
                            <button
                              onClick={() => handleDelete(partner.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : activeTab === 'contacts' ? (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">
                        Company
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">
                        Service
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden xl:table-cell">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredContacts.map((contact) => (
                      <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900 truncate">{contact.name}</p>
                            <p className="text-sm text-gray-500 truncate">{contact.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <p className="text-sm text-gray-900">{contact.company}</p>
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          <p className="text-sm text-gray-600">{contact.service}</p>
                        </td>
                        <td className="px-4 py-4 hidden xl:table-cell">
                          <p className="text-sm text-gray-600">
                            {contact.submittedDate.toLocaleDateString()}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(contact.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewDetails(contact)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#0060b4] hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                              <span className="hidden sm:inline">View</span>
                            </button>
                            <button
                              onClick={() => handleDelete(contact.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : activeTab === 'careers' ? (
                <table className="w-full">
                  <thead className="bg-purple-50 border-b border-purple-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider">
                        Candidate
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider hidden md:table-cell">
                        Position
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider hidden lg:table-cell">
                        Contact
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider hidden xl:table-cell">
                        Resume
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider hidden xl:table-cell">
                        Applied Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-purple-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredCareers.map((career) => (
                      <tr key={career.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                              <span className="text-purple-700 font-semibold text-sm">
                                {career.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-gray-900 truncate">{career.fullName}</p>
                              <p className="text-sm text-gray-500 truncate">{career.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-purple-600" />
                            <p className="text-sm font-medium text-gray-900">{career.position}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          <p className="text-sm text-gray-600">{career.phone}</p>
                        </td>
                        <td className="px-4 py-4 hidden xl:table-cell">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={async () => {
                                try {
                                                              const response = await adminFetch(
                                    `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/career-applications/${career.id}`,
                                    {
                                      method: 'GET',
                                    }
                                  );
                                  const result = await response.json();
                                  if (result.application?.resumeDownloadUrl) {
                                    window.open(result.application.resumeDownloadUrl, '_blank');
                                  }
                                } catch (error) {
                                  console.error('Error opening resume:', error);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              View Resume
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden xl:table-cell">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {career.submittedDate.toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(career.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleViewDetails(career)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors shadow-sm"
                              title="Review Application"
                            >
                              <Briefcase className="w-4 h-4" />
                              <span className="hidden sm:inline">Review</span>
                            </button>
                            <button
                              onClick={async () => {
                                try {
                                                              const response = await adminFetch(
                                    `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/career-applications/${career.id}`,
                                    {
                                      method: 'GET',
                                    }
                                  );
                                  const result = await response.json();
                                  if (result.application?.resumeDownloadUrl) {
                                    window.open(result.application.resumeDownloadUrl, '_blank');
                                  }
                                } catch (error) {
                                  console.error('Error opening resume:', error);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-300 rounded-lg transition-colors"
                              title="Open Resume"
                            >
                              <FileText className="w-4 h-4" />
                              <span className="hidden lg:inline">Resume</span>
                            </button>
                            <button
                              onClick={() => handleDelete(career.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Application"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : activeTab === 'comments' ? (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Commenter
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">
                        Article
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">
                        Comment
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden xl:table-cell">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredComments.map((comment) => (
                      <tr key={comment.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-[#0060b4] font-semibold text-sm">
                                {comment.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 truncate">{comment.name}</p>
                              <p className="text-sm text-gray-500 truncate">{comment.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 hidden md:table-cell">
                          <p className="text-sm text-gray-900 truncate max-w-xs">{comment.articleTitle}</p>
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          <p className="text-sm text-gray-600 truncate max-w-md">{comment.comment}</p>
                        </td>
                        <td className="px-4 py-4 hidden xl:table-cell">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {comment.submittedDate.toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(comment.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewDetails(comment)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#0060b4] hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                              <span className="hidden sm:inline">View</span>
                            </button>
                            <button
                              onClick={() => handleDelete(comment.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </div>

            {/* Job Postings Tab Content */}
            {activeTab === 'jobs' && (
              <>
                {/* Action Bar */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex-1 w-full sm:w-auto">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Search job titles, departments, locations..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 w-full sm:w-auto">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          console.log('Create Job button clicked');
                          setShowCreateJobModal(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">Create Job</span>
                        <span className="sm:hidden">New</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Setup Required Notice */}
                {jobsError === 'setup-required' && (
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <AlertCircle className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-blue-900 mb-2">
                          Backend Setup Required
                        </h3>
                        <p className="text-blue-800 mb-4">
                          The Job Postings API endpoints are not configured yet. Follow these quick steps to activate this feature:
                        </p>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800 mb-4">
                          <li>Create the <code className="bg-blue-100 px-2 py-0.5 rounded">job_listings</code> table in Supabase</li>
                          <li>Add job listings handlers to your Edge Function</li>
                          <li>Deploy the updated function</li>
                        </ol>
                        <div className="flex items-center gap-3">
                          <a
                            href="/QUICK_SETUP_GUIDE.md"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                          >
                            <FileText className="w-4 h-4" />
                            View Setup Guide
                          </a>
                          <p className="text-xs text-blue-700">
                            ⏱️ Takes ~10 minutes
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Error State (other errors) */}
                {jobsError && jobsError !== 'setup-required' && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                    <p className="font-medium">Error loading job postings</p>
                    <p className="text-sm mt-1">{jobsError}</p>
                  </div>
                )}

                {/* Loading or Content */}
                {isLoadingJobs ? (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-4 text-gray-600">Loading job postings...</p>
                  </div>
                ) : filteredJobs.length === 0 && !jobsError ? (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                    <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {searchTerm || statusFilter !== 'all' ? 'No jobs found' : 'No job postings yet'}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {searchTerm || statusFilter !== 'all'
                        ? 'Try adjusting your search or filter criteria'
                        : 'Create your first job posting to start attracting talent'}
                    </p>
                    {!searchTerm && statusFilter === 'all' && (
                      <button
                        type="button"
                        onClick={() => {
                          console.log('Create First Job Posting button clicked');
                          setShowCreateJobModal(true);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                        Create First Job Posting
                      </button>
                    )}
                  </div>
                ) : filteredJobs.length === 0 ? (
                  null
                ) : (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Job Title
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Department
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                              Location
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                              Experience
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {filteredJobs.map((job) => (
                            <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4">
                                <div className="text-sm font-medium text-gray-900">{job.job_title}</div>
                                <div className="text-sm text-gray-500 mt-1 line-clamp-1">{job.job_description.substring(0, 60)}...</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  {job.department}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {job.location}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {job.experience}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                {job.status === 'active' ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                                    <CheckCircle className="w-3 h-3" />
                                    Active
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                                    <PowerOff className="w-3 h-3" />
                                    Inactive
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleEditJob(job)}
                                    className="text-blue-600 hover:text-blue-900 transition-colors p-1"
                                    title="Edit job"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  {job.status === 'active' ? (
                                    <button
                                      onClick={() => handleDisableJob(job.id)}
                                      className="text-gray-600 hover:text-gray-900 transition-colors p-1"
                                      title="Disable job"
                                    >
                                      <PowerOff className="w-4 h-4" />
                                    </button>
                                  ) : null}
                                  <button
                                    onClick={() => handleDeleteJob(job.id)}
                                    className="text-red-600 hover:text-red-900 transition-colors p-1"
                                    title="Delete job"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Table Footer */}
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-700">
                          Showing <span className="font-medium">{filteredJobs.length}</span> of{' '}
                          <span className="font-medium">{jobs.length}</span> job postings
                        </p>
                        <div className="text-sm text-gray-500">
                          {jobStats.active} active • {jobStats.inactive} inactive
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Empty State */}
            {((activeTab === 'partners' && filteredPartners.length === 0) || 
              (activeTab === 'contacts' && filteredContacts.length === 0) ||
              (activeTab === 'careers' && filteredCareers.length === 0) ||
              (activeTab === 'comments' && filteredComments.length === 0)) && (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {activeTab === 'partners' ? <Users className="w-8 h-8 text-gray-400" /> : 
                   activeTab === 'contacts' ? <Mail className="w-8 h-8 text-gray-400" /> :
                   activeTab === 'comments' ? <FileText className="w-8 h-8 text-gray-400" /> :
                   <Briefcase className="w-8 h-8 text-gray-400" />}
                </div>
                <p className="text-gray-600 font-medium mb-1">No {activeTab} found</p>
                <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}
          </div>

          {/* Detail Modal */}
          {showDetailModal && selectedItem && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className={`sticky top-0 ${activeTab === 'careers' ? 'bg-gradient-to-r from-purple-600 to-purple-700' : 'bg-white'} border-b ${activeTab === 'careers' ? 'border-purple-800' : 'border-gray-200'} px-6 py-4 flex items-center justify-between`}>
                  <h3 className={`text-xl font-bold ${activeTab === 'careers' ? 'text-white' : 'text-gray-900'}`}>
                    {activeTab === 'partners' ? 'Partner Details' : 
                     activeTab === 'contacts' ? 'Contact Details' : 
                     activeTab === 'comments' ? 'Blog Comment Details' :
                     'fullName' in selectedItem ? `🎯 ${selectedItem.fullName}` : '🎯 Candidate Application'}
                  </h3>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className={`w-8 h-8 flex items-center justify-center ${activeTab === 'careers' ? 'hover:bg-purple-800' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
                  >
                    <X className={`w-5 h-5 ${activeTab === 'careers' ? 'text-white' : 'text-gray-500'}`} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  {activeTab === 'partners' && 'companyName' in selectedItem ? (
                    <div className="space-y-6">
                      {/* Company Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Company Information
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Building2 className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Company Name</p>
                              <p className="font-medium text-gray-900">{selectedItem.companyName}</p>
                            </div>
                          </div>
                          {selectedItem.website && (
                            <div className="flex items-start gap-3">
                              <Globe className="w-5 h-5 text-gray-400 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-500">Website</p>
                                <a 
                                  href={selectedItem.website} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="font-medium text-[#0060b4] hover:underline"
                                >
                                  {selectedItem.website}
                                </a>
                              </div>
                            </div>
                          )}
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Country</p>
                              <p className="font-medium text-gray-900">{selectedItem.country}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Contact Person
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Name</p>
                              <p className="font-medium text-gray-900">{selectedItem.contactName}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <a 
                                href={`mailto:${selectedItem.email}`}
                                className="font-medium text-[#0060b4] hover:underline"
                              >
                                {selectedItem.email}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Phone</p>
                              <a 
                                href={`tel:${selectedItem.phone}`}
                                className="font-medium text-gray-900"
                              >
                                {selectedItem.phone}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Registration Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Registration Details
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Registration Date</p>
                              <p className="font-medium text-gray-900">
                                {selectedItem.registrationDate.toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                              {selectedItem.status === 'approved' && <CheckCircle className="w-5 h-5 text-green-500" />}
                              {selectedItem.status === 'pending' && <Clock className="w-5 h-5 text-yellow-500" />}
                              {selectedItem.status === 'rejected' && <XCircle className="w-5 h-5 text-red-500" />}
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Status</p>
                              <div className="mt-1">{getStatusBadge(selectedItem.status)}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Admin Remarks */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-4 h-4 text-gray-600" />
                          <p className="text-sm font-medium text-gray-700">Admin Remarks</p>
                        </div>
                        <textarea
                          value={currentRemarks}
                          onChange={(e) => setCurrentRemarks(e.target.value)}
                          placeholder="Add internal notes or remarks about this application..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm resize-none"
                          rows={3}
                          disabled={isSaving}
                        />
                        {selectedItem.remarks && (
                          <p className="text-xs text-gray-500 mt-1">
                            Last saved: {currentRemarks.trim() ? 'Modified' : 'Empty'}
                          </p>
                        )}
                      </div>

                      {/* Status Actions */}
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm font-medium text-gray-700 mb-3">Update Status</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'approved', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'pending', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Mark Pending
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'rejected', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Reject
                          </button>
                        </div>
                        {/* Delete Button */}
                        <button
                          onClick={() => handleDelete(selectedItem.id)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Partner Registration
                        </button>
                      </div>
                    </div>
                  ) : activeTab === 'contacts' && 'service' in selectedItem ? (
                    <div className="space-y-6">
                      {/* Contact Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Contact Information
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Name</p>
                              <p className="font-medium text-gray-900">{selectedItem.name}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Building2 className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Company</p>
                              <p className="font-medium text-gray-900">{selectedItem.company}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <a 
                                href={`mailto:${selectedItem.email}`}
                                className="font-medium text-[#0060b4] hover:underline"
                              >
                                {selectedItem.email}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Phone</p>
                              <a 
                                href={`tel:${selectedItem.phone}`}
                                className="font-medium text-gray-900"
                              >
                                {selectedItem.phone}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Inquiry Details */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Inquiry Details
                        </h4>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Service Interested In</p>
                            <p className="font-medium text-gray-900">{selectedItem.service}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Message</p>
                            <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedItem.message}</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Submitted Date</p>
                              <p className="font-medium text-gray-900">
                                {selectedItem.submittedDate.toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-2">Status</p>
                            {getStatusBadge(selectedItem.status)}
                          </div>
                        </div>
                      </div>

                      {/* Admin Remarks */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-4 h-4 text-gray-600" />
                          <p className="text-sm font-medium text-gray-700">Admin Remarks</p>
                        </div>
                        <textarea
                          value={currentRemarks}
                          onChange={(e) => setCurrentRemarks(e.target.value)}
                          placeholder="Add internal notes or remarks about this application..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm resize-none"
                          rows={3}
                          disabled={isSaving}
                        />
                        {selectedItem.remarks && (
                          <p className="text-xs text-gray-500 mt-1">
                            Last saved: {currentRemarks.trim() ? 'Modified' : 'Empty'}
                          </p>
                        )}
                      </div>

                      {/* Status Actions */}
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm font-medium text-gray-700 mb-3">Update Status</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'contacted', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Mark as Contacted
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'converted', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Mark as Converted
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'rejected', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Reject
                          </button>
                        </div>
                        {/* Delete Button */}
                        <button
                          onClick={() => handleDelete(selectedItem.id)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Contact Submission
                        </button>
                      </div>
                    </div>
                  ) : activeTab === 'comments' && 'comment' in selectedItem ? (
                    <div className="space-y-6">
                      {/* Commenter Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Commenter Information
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <User className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Name</p>
                              <p className="font-medium text-gray-900">{selectedItem.name}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <a 
                                href={`mailto:${selectedItem.email}`}
                                className="font-medium text-[#0060b4] hover:underline"
                              >
                                {selectedItem.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Article Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Blog Article
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Article Title</p>
                              <p className="font-medium text-gray-900">{selectedItem.articleTitle}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-500">Submitted Date</p>
                              <p className="font-medium text-gray-900">
                                {selectedItem.submittedDate.toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Comment Content */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Comment
                        </h4>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-gray-900 whitespace-pre-wrap">{selectedItem.comment}</p>
                        </div>
                      </div>

                      {/* Status */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Status
                        </h4>
                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                            {selectedItem.status === 'approved' && <CheckCircle className="w-5 h-5 text-green-500" />}
                            {selectedItem.status === 'pending' && <Clock className="w-5 h-5 text-yellow-500" />}
                            {selectedItem.status === 'rejected' && <XCircle className="w-5 h-5 text-red-500" />}
                          </div>
                          <div className="mt-1">{getStatusBadge(selectedItem.status)}</div>
                        </div>
                      </div>

                      {/* Admin Reply */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-5 h-5 text-gray-500" />
                          <label className="text-sm font-semibold text-gray-700">
                            Admin Reply
                          </label>
                        </div>
                        <textarea
                          value={currentRemarks}
                          onChange={(e) => setCurrentRemarks(e.target.value)}
                          placeholder="Add your reply or internal notes about this comment..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm resize-none"
                          rows={4}
                          disabled={isSaving}
                        />
                      </div>

                      {/* Status Actions */}
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm font-medium text-gray-700 mb-3">Update Status</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'approved', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'pending', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Set Pending
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'rejected', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Reject
                          </button>
                        </div>
                        <button
                          onClick={() => handleDelete(selectedItem.id)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium border border-red-200"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Comment
                        </button>
                      </div>
                    </div>
                  ) : 'fullName' in selectedItem ? (
                    <div className="space-y-6">
                      {/* Candidate Profile Header */}
                      <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-2xl">
                              {selectedItem.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">{selectedItem.fullName}</h3>
                            <p className="text-purple-700 font-medium flex items-center gap-2">
                              <Briefcase className="w-4 h-4" />
                              {selectedItem.position}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-purple-600" />
                            <a 
                              href={`mailto:${selectedItem.email}`}
                              className="text-sm text-purple-700 hover:underline truncate"
                            >
                              {selectedItem.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-purple-600" />
                            <a 
                              href={`tel:${selectedItem.phone}`}
                              className="text-sm text-purple-700 hover:underline"
                            >
                              {selectedItem.phone}
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Resume Section - Prominent */}
                      <div className="bg-purple-50 p-4 rounded-xl border-2 border-purple-300">
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-5 h-5 text-purple-700" />
                          <h4 className="text-sm font-bold text-purple-900 uppercase tracking-wider">
                            Resume / CV
                          </h4>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-purple-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900">{selectedItem.resumeFileName}</p>
                              <p className="text-xs text-gray-600">
                                {(selectedItem.resumeFileSize / 1024).toFixed(1)} KB • {selectedItem.resumeFileType}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <a
                              href={selectedItem.resumeDownloadUrl || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                              Open Resume
                            </a>
                            <a
                              href={selectedItem.resumeDownloadUrl || '#'}
                              download={selectedItem.resumeFileName}
                              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-purple-600 text-purple-700 text-sm font-semibold rounded-lg hover:bg-purple-50 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Application Details */}
                      <div>
                        <h4 className="text-sm font-semibold text-purple-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Application Information
                        </h4>
                        <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Applied on:</span>
                            <span className="font-semibold text-gray-900">
                              {selectedItem.submittedDate.toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Current Status:</span>
                            {getStatusBadge(selectedItem.status)}
                          </div>
                          {selectedItem.message && (
                            <div className="pt-3 border-t border-gray-200">
                              <p className="text-sm text-gray-600 mb-1 font-medium">Cover Message:</p>
                              <p className="text-sm text-gray-900 bg-white p-3 rounded border border-gray-200">{selectedItem.message}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Recruitment Actions */}
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                        <p className="text-sm font-bold text-purple-900 mb-3 uppercase tracking-wider">Recruitment Actions</p>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'reviewing', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                          >
                            📋 Review
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'shortlisted', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                          >
                            ⭐ Shortlist
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'hired', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                          >
                            ✅ Hire
                          </button>
                          <button
                            onClick={() => {
                              handleStatusAndRemarksUpdate(selectedItem.id, 'rejected', currentRemarks);
                              setShowDetailModal(false);
                            }}
                            disabled={isSaving}
                            className="px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                          >
                            ❌ Reject
                          </button>
                        </div>
                      </div>

                      {/* Remarks Section */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-4 h-4 text-purple-600" />
                          <p className="text-sm font-semibold text-gray-700">Internal Notes / Interview Remarks</p>
                        </div>
                        <textarea
                          value={currentRemarks}
                          onChange={(e) => setCurrentRemarks(e.target.value)}
                          placeholder="Add interview notes, feedback, salary expectations, availability, etc..."
                          className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm resize-none"
                          rows={4}
                          disabled={isSaving}
                        />
                        <button
                          onClick={() => handleStatusAndRemarksUpdate(selectedItem.id, selectedItem.status, currentRemarks)}
                          disabled={isSaving}
                          className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium disabled:opacity-50"
                        >
                          💾 Save Notes
                        </button>
                      </div>

                      {/* Delete Section */}
                      <div className="pt-4 border-t border-gray-200">
                        <button
                          onClick={() => handleDelete(selectedItem.id)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-700 border-2 border-red-200 rounded-lg hover:bg-red-100 transition-colors text-sm font-semibold"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Application
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {/* Create Partner Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    Create New Partner
                  </h3>
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      setCreateError('');
                    }}
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Modal Content */}
                <form onSubmit={(e) => { e.preventDefault(); handleCreatePartner(); }} className="p-6">
                  {/* Error Message */}
                  {createError && (
                    <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-red-900 mb-1">Error</h4>
                          <p className="text-sm text-red-700">{createError}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Company Information */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-4">Company Information</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={createFormData.companyName}
                            onChange={(e) => setCreateFormData({ ...createFormData, companyName: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                            placeholder="Acme Corporation"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Website *
                          </label>
                          <input
                            type="url"
                            required
                            value={createFormData.website}
                            onChange={(e) => setCreateFormData({ ...createFormData, website: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                            placeholder="https://www.example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Partner Type *
                          </label>
                          <select
                            required
                            value={createFormData.partnerType}
                            onChange={(e) => setCreateFormData({ ...createFormData, partnerType: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                          >
                            <option value="">Select type...</option>
                            <option value="Reseller">Reseller</option>
                            <option value="Technology Partner">Technology Partner</option>
                            <option value="Referral Partner">Referral Partner</option>
                            <option value="Consultant">Consultant</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Region *
                          </label>
                          <select
                            required
                            value={createFormData.region}
                            onChange={(e) => setCreateFormData({ ...createFormData, region: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                          >
                            <option value="">Select region...</option>
                            <option value="North America">North America</option>
                            <option value="Europe">Europe</option>
                            <option value="Asia Pacific">Asia Pacific</option>
                            <option value="Latin America">Latin America</option>
                            <option value="Middle East & Africa">Middle East & Africa</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Contact Person */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-4">Contact Person</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={createFormData.contactName}
                            onChange={(e) => setCreateFormData({ ...createFormData, contactName: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={createFormData.email}
                            onChange={(e) => setCreateFormData({ ...createFormData, email: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone *
                          </label>
                          <input
                            type="tel"
                            required
                            value={createFormData.phone}
                            onChange={(e) => setCreateFormData({ ...createFormData, phone: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form Actions */}
                  <div className="mt-8 flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCreateModal(false);
                        setCreateError('');
                      }}
                      className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                      disabled={isSaving}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-6 py-2 bg-[#0060b4] text-white rounded-lg hover:bg-[#004d94] transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {isSaving ? 'Creating...' : 'Create Partner'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Create Job Modal */}
          <CreateJobModal
            isOpen={showCreateJobModal}
            onClose={() => setShowCreateJobModal(false)}
            onSuccess={handleCreateJobSuccess}
          />

          {/* Edit Job Modal */}
          <EditJobModal
            isOpen={showEditJobModal}
            job={selectedJob}
            onClose={() => {
              setShowEditJobModal(false);
              setSelectedJob(null);
            }}
            onSuccess={handleCreateJobSuccess}
          />
        </div>
      </div>
  );
}
