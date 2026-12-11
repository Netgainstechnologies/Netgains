import { motion } from 'motion/react';
import { 
  Briefcase, 
  Users, 
  Database, 
  Shield, 
  CheckCircle, 
  ArrowRight, 
  Lock,
  Eye,
  Edit,
  Trash2,
  Plus,
  Globe,
  Server,
  Settings
} from 'lucide-react';

export function JobPostingsSystemInfographic() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Job Postings System Architecture
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A complete, isolated module for managing job postings with dynamic integration 
              to the Career Page, fully isolated from existing Admin Panel features.
            </p>
          </motion.div>
        </div>

        {/* Main Flow Diagram */}
        <div className="space-y-8">
          {/* Step 1: HR User */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 border-4 border-blue-500 max-w-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">HR Admin User</h2>
                  <p className="text-gray-600">Manages job postings</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Create new job postings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Edit existing jobs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Disable/enable jobs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Delete jobs permanently</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Arrow Down */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-8 h-8 text-blue-600 transform rotate-90" />
            </motion.div>
          </div>

          {/* Step 2: Admin Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-2xl p-8 text-white max-w-4xl w-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 p-4 rounded-full">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Admin Panel</h2>
                  <p className="text-blue-100">Job Postings Module (Isolated)</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Left Column */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 space-y-3">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Create & Manage
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>• Job Title & Description</div>
                    <div>• Department Selection</div>
                    <div>• Location & Experience</div>
                    <div>• Active/Inactive Status</div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 space-y-3">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    View & Actions
                  </h3>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Lock className="w-4 h-4" />
                      <span>Disable</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-white/20">
                    <div>🔍 Search & Filter</div>
                    <div>📊 Statistics Dashboard</div>
                  </div>
                </div>
              </div>

              {/* Isolation Notice */}
              <div className="mt-6 bg-yellow-400/20 border-2 border-yellow-300 rounded-lg p-3">
                <p className="text-sm font-medium text-yellow-100">
                  ✅ <strong>Fully Isolated:</strong> Does not affect Partners, Contacts, Career Applications, 
                  or Blog Comments modules
                </p>
              </div>
            </div>
          </motion.div>

          {/* Arrow Down */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            >
              <ArrowRight className="w-8 h-8 text-purple-600 transform rotate-90" />
            </motion.div>
          </div>

          {/* Step 3: Supabase Backend */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-2xl p-8 text-white max-w-4xl w-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 p-4 rounded-full">
                  <Server className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Supabase Backend</h2>
                  <p className="text-green-100">Database + Authentication + APIs</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {/* Database */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-5 h-5" />
                    <h3 className="font-bold">Database</h3>
                  </div>
                  <div className="text-sm space-y-1">
                    <div>📋 job_listings table</div>
                    <div>🔑 UUID primary key</div>
                    <div>📅 Auto timestamps</div>
                    <div>✅ Status constraint</div>
                  </div>
                </div>

                {/* Security */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-5 h-5" />
                    <h3 className="font-bold">Security (RLS)</h3>
                  </div>
                  <div className="text-sm space-y-1">
                    <div>🌐 Public: View active</div>
                    <div>👤 Admin: Full access</div>
                    <div>🔒 Row Level Security</div>
                    <div>🔐 JWT Auth</div>
                  </div>
                </div>

                {/* API Endpoints */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Server className="w-5 h-5" />
                    <h3 className="font-bold">6 API Endpoints</h3>
                  </div>
                  <div className="text-xs space-y-1 font-mono">
                    <div>GET /job-listings</div>
                    <div>GET /job-listings/active</div>
                    <div>POST /job-listings</div>
                    <div>PUT /job-listings/:id</div>
                    <div>PUT /.../disable</div>
                    <div>DELETE /job-listings/:id</div>
                  </div>
                </div>
              </div>

              {/* Data Flow */}
              <div className="mt-6 bg-white/10 backdrop-blur rounded-lg p-4">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                  Data Flow
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong className="text-yellow-300">Admin Creates:</strong>
                    <div className="mt-1">Admin Panel → POST → INSERT → Database</div>
                  </div>
                  <div>
                    <strong className="text-yellow-300">Public Views:</strong>
                    <div className="mt-1">Career Page → GET /active → SELECT active jobs</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Arrow Down */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
            >
              <ArrowRight className="w-8 h-8 text-emerald-600 transform rotate-90" />
            </motion.div>
          </div>

          {/* Step 4: Career Page */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-2xl p-8 text-white max-w-4xl w-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 p-4 rounded-full">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Career Page (Public)</h2>
                  <p className="text-orange-100">Open Job Positions Section</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Features */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h3 className="font-bold mb-3 flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Dynamic Job Listings
                  </h3>
                  <div className="text-sm space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Real-time from database</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Only active jobs visible</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Responsive 2-column grid</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Smooth animations</span>
                    </div>
                  </div>
                </div>

                {/* Job Card Preview */}
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h3 className="font-bold mb-3">Job Card Display</h3>
                  <div className="bg-white/20 rounded-lg p-3 text-sm space-y-2">
                    <div className="font-bold text-lg">Senior Software Engineer</div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-orange-300 text-orange-900 px-2 py-0.5 rounded">Engineering</span>
                    </div>
                    <div className="text-xs opacity-90">📍 Mumbai, India / Remote</div>
                    <div className="text-xs opacity-90">⏱️ 5+ years experience</div>
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 bg-white/20 hover:bg-white/30 py-1 rounded text-xs">
                        View Details
                      </button>
                      <button className="flex-1 bg-white text-orange-600 py-1 rounded text-xs font-bold">
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* States */}
              <div className="mt-6 grid md:grid-cols-4 gap-2 text-sm">
                <div className="bg-white/10 backdrop-blur rounded p-2 text-center">
                  ⏳ Loading
                </div>
                <div className="bg-white/10 backdrop-blur rounded p-2 text-center">
                  ✅ With Jobs
                </div>
                <div className="bg-white/10 backdrop-blur rounded p-2 text-center">
                  📭 Empty State
                </div>
                <div className="bg-white/10 backdrop-blur rounded p-2 text-center">
                  ⚠️ Error State
                </div>
              </div>
            </div>
          </motion.div>

          {/* Arrow Down */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
            >
              <ArrowRight className="w-8 h-8 text-red-600 transform rotate-90" />
            </motion.div>
          </div>

          {/* Step 5: Job Seekers */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 border-4 border-purple-500 max-w-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-purple-100 p-4 rounded-full">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Job Seekers</h2>
                  <p className="text-gray-600">Public website visitors</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-purple-600" />
                  <span>Browse open positions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                  <span>View job details</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-purple-600" />
                  <span>Apply for roles</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fully Isolated</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Job Postings module operates independently without affecting existing Admin Panel 
              features like Partners, Contacts, Career Applications, or Blog Comments.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Production Ready</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Complete frontend implementation with modals, validation, error handling, 
              loading states, and responsive design. Backend setup takes ~10 minutes.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Secure by Design</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Row Level Security ensures public users only see active jobs while admins 
              have full control. All operations validated and logged.
            </p>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Technology Stack</h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">⚛️</div>
              <div className="font-bold">React 18</div>
              <div className="text-sm text-gray-400">Frontend Framework</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🔷</div>
              <div className="font-bold">TypeScript</div>
              <div className="text-sm text-gray-400">Type Safety</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🎨</div>
              <div className="font-bold">Tailwind CSS</div>
              <div className="text-sm text-gray-400">Styling</div>
            </div>
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-bold">Supabase</div>
              <div className="text-sm text-gray-400">Backend & Database</div>
            </div>
          </div>
        </motion.div>

        {/* Setup CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Deploy?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Complete backend setup in just 10 minutes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/SUPABASE_JOB_LISTINGS_SCHEMA.md"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-bold"
            >
              <Database className="w-5 h-5" />
              View Database Schema
            </a>
            <a
              href="/JOB_POSTINGS_IMPLEMENTATION_SUMMARY.md"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 text-white border-2 border-white rounded-lg hover:bg-white/30 transition-colors font-bold"
            >
              <Eye className="w-5 h-5" />
              View Documentation
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
