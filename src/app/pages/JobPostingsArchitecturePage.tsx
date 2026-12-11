import { JobPostingsSystemInfographic } from '../components/infographics/JobPostingsSystemInfographic';
import { Link } from '../components/shared/Link';
import { ArrowLeft, FileText, Database, Code } from 'lucide-react';

export function JobPostingsArchitecturePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/admin" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Admin</span>
            </Link>
            
            <h1 className="text-xl font-bold text-gray-900">
              Job Postings System Architecture
            </h1>
            
            <div className="flex items-center gap-3">
              <a
                href="/JOB_POSTINGS_COMPLETE_GUIDE.md"
                target="_blank"
                className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Documentation</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Infographic */}
      <JobPostingsSystemInfographic />

      {/* Documentation Links Section */}
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Technical Documentation
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Database Schema */}
            <a
              href="/SUPABASE_JOB_LISTINGS_SCHEMA.md"
              target="_blank"
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Database className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Database Schema</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Complete SQL scripts for creating the job_listings table, RLS policies, 
                indexes, and triggers. Includes sample data and common queries.
              </p>
              <div className="text-blue-600 font-medium text-sm flex items-center gap-2">
                View Schema →
              </div>
            </a>

            {/* API Documentation */}
            <a
              href="/SUPABASE_JOB_LISTINGS_API.md"
              target="_blank"
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-green-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Code className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">API Documentation</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Edge Function implementation with 6 RESTful endpoints. 
                Includes request/response examples and testing commands.
              </p>
              <div className="text-green-600 font-medium text-sm flex items-center gap-2">
                View API Docs →
              </div>
            </a>

            {/* Implementation Guide */}
            <a
              href="/JOB_POSTINGS_COMPLETE_GUIDE.md"
              target="_blank"
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-purple-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Complete Guide</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Comprehensive guide covering setup, features, security, testing, 
                and troubleshooting. Everything you need in one place.
              </p>
              <div className="text-purple-600 font-medium text-sm flex items-center gap-2">
                View Guide →
              </div>
            </a>
          </div>

          {/* Quick Links */}
          <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Quick Reference
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Setup & Deployment</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="/SUPABASE_JOB_LISTINGS_SCHEMA.md" target="_blank" className="hover:text-blue-600">
                      → Database Setup (SQL scripts)
                    </a>
                  </li>
                  <li>
                    <a href="/SUPABASE_JOB_LISTINGS_API.md" target="_blank" className="hover:text-blue-600">
                      → API Setup (Edge Functions)
                    </a>
                  </li>
                  <li>
                    <a href="/JOB_POSTINGS_COMPLETE_GUIDE.md#quick-start" target="_blank" className="hover:text-blue-600">
                      → 10-Minute Setup Guide
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3">Support & Troubleshooting</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="/JOB_POSTINGS_COMPLETE_GUIDE.md#troubleshooting" target="_blank" className="hover:text-blue-600">
                      → Troubleshooting Guide
                    </a>
                  </li>
                  <li>
                    <a href="/JOB_POSTINGS_IMPLEMENTATION_SUMMARY.md" target="_blank" className="hover:text-blue-600">
                      → Implementation Summary
                    </a>
                  </li>
                  <li>
                    <a href="/JOB_POSTINGS_ARCHITECTURE_DIAGRAM.md" target="_blank" className="hover:text-blue-600">
                      → Architecture Diagram (ASCII)
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            Job Postings System v1.0 • Production Ready • NetGains Technologies
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Last Updated: February 24, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
