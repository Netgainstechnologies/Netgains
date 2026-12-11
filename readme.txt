NETGAINS TECHNOLOGIES
Corporate Website – System Documentation & Setup Guide

Version: 1.0
Last Updated: March 2026

PROJECT OVERVIEW

The NetGains Corporate Website is an enterprise-grade B2B SaaS website built using modern web technologies.

The platform provides:

• Corporate product website
• Lead generation via contact forms
• Partner application submissions
• Career application management
• Blog comment system
• Job postings management
• Automated email notifications
• SEO optimization and analytics

The architecture separates frontend, backend database, and email processing for scalability and reliability.

SYSTEM ARCHITECTURE

High Level Architecture

User Browser
↓
React Frontend (Vite)
↓
Supabase Database & APIs
↓
Node.js Email Server (Polling Queue)
↓
SMTP Server
↓
Recipient Mailbox (Sales / HR)

Components:

Frontend Application
React + TypeScript + Tailwind

Backend Database
Supabase PostgreSQL

Email Processing
Node.js + Nodemailer

Infrastructure
Docker / VPS / Cloud Server

PROJECT FEATURES

Core Features

• 29 fully responsive website pages
• Contact lead generation system
• Partner application submission
• Career application submission with resume upload
• Blog comment moderation system
• Job postings management dashboard
• Professional email notifications
• SEO optimization (Sitemap + Robots)

Marketing Features

• Google Analytics integration
• Legacy URL redirects for SEO continuity
• Structured metadata for search engines

Infrastructure Features

• Docker deployment support
• Modular backend services
• Secure database access with Row Level Security

TECHNOLOGY STACK

Frontend

React
TypeScript
Tailwind CSS
React Router
Vite

Backend

Supabase PostgreSQL
Supabase Edge Functions

Email System

Node.js
Nodemailer
SMTP Server

Infrastructure

Docker
VPS / Cloud server

Package Manager

pnpm

PROJECT STRUCTURE

Root Project Directory

netgains/

public/
Contains static assets

sitemap.xml
robots.txt

src/
Frontend React application

src/app/components/
Reusable UI components

src/app/pages/
All website pages

src/styles/
Theme configuration

supabase/functions/
Supabase API functions

nodejs-email-server/
Dedicated email processing service

server.js
Email server logic

test-email.js
SMTP configuration testing

check-queue.js
Email queue diagnostics

Dockerfile
Container configuration

docker-compose.yml
Full system container orchestration

README.txt
Project documentation

SYSTEM WORKFLOW

Contact Form Workflow

User submits contact form
↓
Frontend sends data to Supabase
↓
Data stored in contact_submissions table
↓
Email server polls database queue
↓
Node.js server sends email via SMTP
↓
Sales team receives notification email

Career Application Workflow

User uploads resume and submits application
↓
Data stored in Supabase database
↓
Email server processes submission
↓
Email sent to HR with resume attachment

PREREQUISITES

Before installing the project ensure the following software is installed.

Required

Node.js version 18 or higher
pnpm package manager
Git

Optional

Docker
Supabase account
SMTP email provider

PROJECT INSTALLATION

Clone Repository

git clone <repository-url>
cd netgains

Install pnpm

npm install -g pnpm

Install Frontend Dependencies

pnpm install

Install Email Server Dependencies

cd nodejs-email-server
npm install
cd ..

ENVIRONMENT VARIABLES

Frontend Configuration

Create .env.local in root directory

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX

Email Server Configuration

Create nodejs-email-server/.env

SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com

SMTP_PASS=your-app-password

EMAIL_FROM=noreply@netgainstechnologies.com

EMAIL_TO=saleslead@netgainstechnologies.com

POLL_INTERVAL=30000
PORT=3001

SUPABASE DATABASE SETUP

Create the following tables:

partner_applications
contact_submissions
blog_comments
job_postings

Enable Row Level Security on all tables.

Example:

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

RUNNING THE PROJECT LOCALLY

Start Frontend

pnpm dev

Website will run on:

http://localhost:5173

Start Email Server

cd nodejs-email-server
npm start

Email server runs on:

http://localhost:3001

The email service polls the database every 30 seconds to process pending emails.

EMAIL SYSTEM DESIGN

The email server uses a polling mechanism.

Steps:

Check Supabase database for new submissions

Identify records where email_sent = false

Send email via SMTP server

Update record status in database

Log success or error

Advantages:

• Reliable delivery
• Retry capability
• Queue based email system

TESTING EMAIL SYSTEM

Test SMTP configuration

cd nodejs-email-server
node test-email.js

Check pending email queue

node check-queue.js

DOCKER DEPLOYMENT

Run full system

docker-compose up --build

Run in background

docker-compose up -d

Stop containers

docker-compose down

PRODUCTION DEPLOYMENT

Frontend

Recommended platforms

Vercel
Netlify

Build command

pnpm build

Output directory

dist

Email Server

Deploy on VPS or cloud server.

Example using PM2

Install PM2

npm install -g pm2

Run email server

pm2 start server.js --name netgains-email

View logs

pm2 logs netgains-email

SECURITY BEST PRACTICES

Never commit sensitive files:

.env
.env.local

Sensitive data includes:

SMTP credentials
Supabase service role keys
API tokens

Use environment variables in production servers.

DATABASE MANAGEMENT

View pending emails

SELECT * FROM contact_submissions
WHERE email_sent = false;

View blog comments

SELECT * FROM blog_comments
WHERE is_approved = true;

View job postings

SELECT * FROM job_postings
WHERE is_active = true;

TROUBLESHOOTING

Email not sending

Check SMTP credentials
Verify firewall access to SMTP port
Check email server logs

Supabase errors

Verify service role key
Check Row Level Security policies

Frontend errors

Check browser developer console
Verify environment variables

COMPANY INFORMATION

NetGains Technologies Pvt. Ltd.
507 Grand Edifice
Akurli Road
Kandivali East
Mumbai – 400101
India

Website
https://www.netgainstechnologies.com

SUPPORT

For technical issues contact the development team or review logs in the email server service.