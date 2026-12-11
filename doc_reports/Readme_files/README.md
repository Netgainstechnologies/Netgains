
  # Netgains Corporate Website Deployed  Main

  This is a code bundle for Netgains Corporate Website Deployed  Main. The original project is available at https://www.figma.com/design/gCO42b34pudHE77UjdkFEc/Netgains-Corporate-Website-Deployed--Main.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  # NetGains Technologies - B2B SaaS Website

A modular, enterprise-grade B2B SaaS website built with React, TypeScript, Tailwind CSS, and Supabase backend integration. Features comprehensive partner applications, contact forms, blog comment system, job postings management, and professional email notifications.

## 🚀 Features

- **29 Responsive Pages** with mobile-first architecture
- **Supabase Backend Integration** for forms, blog comments, and job postings
- **Node.js Email Server** with SMTP for reliable email notifications
- **Admin Dashboard** for managing blog comments and job postings
- **SEO Optimized** with sitemap.xml, robots.txt, and structured data
- **Legacy URL Mapping** covering 38 old URLs with proper redirects
- **Google Analytics** integration with gtag.js
- **Docker Support** for easy deployment
- **Zoho-inspired Design** with enterprise-grade interactions

## 📋 Prerequisites

Before setting up the project locally, ensure you have the following installed:

### Required Software

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **pnpm** (v8.x or higher) - Package manager
- **Git** - Version control
- **Docker** (Optional, for containerized deployment) - [Download](https://www.docker.com/)

### Required Accounts & Services

- **Supabase Account** - [Sign up](https://supabase.com/)
- **SMTP Email Provider** - Gmail, SendGrid, Mailgun, or similar
- **Google Analytics Account** (Optional) - For analytics tracking

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd netgains
```

### 2. Install pnpm (if not already installed)

```bash
# Using npm
npm install -g pnpm

# Or using Homebrew (macOS)
brew install pnpm

# Or using Corepack (Node.js 16.13+)
corepack enable
corepack prepare pnpm@latest --activate
```

### 3. Install Frontend Dependencies

```bash
pnpm install
```

### 4. Install Email Server Dependencies

```bash
cd nodejs-email-server
npm install
cd ..
```

## ⚙️ Configuration

### 1. Supabase Setup

#### Create a New Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click "New Project"
3. Fill in project details and wait for setup to complete
4. Note your **Project URL** and **anon/public key**

#### Database Schema Setup

Run the following SQL in your Supabase SQL Editor:

```sql
-- Partner Applications Table
CREATE TABLE partner_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  partner_type TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact Form Submissions Table
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  message TEXT NOT NULL,
  email_sent BOOLEAN DEFAULT FALSE,
  email_sent_at TIMESTAMP WITH TIME ZONE,
  email_error TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog Comments Table
CREATE TABLE blog_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  comment_text TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Job Postings Table
CREATE TABLE job_postings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  responsibilities TEXT[],
  qualifications TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE partner_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;

-- Public read/insert policies for forms
CREATE POLICY "Allow public insert" ON partner_applications FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow public insert" ON contact_submissions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow public insert" ON blog_comments FOR INSERT TO anon WITH CHECK (true);

-- Public read for approved comments and active jobs
CREATE POLICY "Allow public read approved" ON blog_comments FOR SELECT TO anon USING (is_approved = true);
CREATE POLICY "Allow public read active" ON job_postings FOR SELECT TO anon USING (is_active = true);

-- Service role full access (for email server and admin functions)
CREATE POLICY "Service role full access" ON partner_applications FOR ALL TO service_role USING (true);
CREATE POLICY "Service role full access" ON contact_submissions FOR ALL TO service_role USING (true);
CREATE POLICY "Service role full access" ON blog_comments FOR ALL TO service_role USING (true);
CREATE POLICY "Service role full access" ON job_postings FOR ALL TO service_role USING (true);
```

### 2. Environment Variables Setup

#### Frontend Environment Variables

Create `.env.local` in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Analytics (Optional)
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**How to get Supabase credentials:**
1. Go to your Supabase project dashboard
2. Click on "Settings" → "API"
3. Copy the "Project URL" → Use as `VITE_SUPABASE_URL`
4. Copy the "anon/public" key → Use as `VITE_SUPABASE_ANON_KEY`

#### Email Server Environment Variables

Create `.env` in the `nodejs-email-server` directory:

```env
# Supabase Configuration (Service Role - has elevated permissions)
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password

# Email Settings
EMAIL_FROM=noreply@netgainstechnologies.com
EMAIL_TO=contact@netgainstechnologies.com

# Server Settings
POLL_INTERVAL=30000
PORT=3001
NODE_ENV=production
```

**How to get Supabase Service Role Key:**
1. Go to your Supabase project dashboard
2. Click on "Settings" → "API"
3. Copy the "service_role" key (⚠️ Keep this secret!)

**SMTP Setup Options:**

<details>
<summary><b>Option 1: Gmail (Recommended for testing)</b></summary>

1. Enable 2-factor authentication on your Google account
2. Generate an App Password:
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification"
   - Scroll down to "App passwords"
   - Generate a new app password for "Mail"
3. Use these settings:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   ```
</details>

<details>
<summary><b>Option 2: SendGrid</b></summary>

1. Sign up at https://sendgrid.com/
2. Create an API key in Settings → API Keys
3. Use these settings:
   ```env
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=apikey
   SMTP_PASS=your-sendgrid-api-key
   ```
</details>

<details>
<summary><b>Option 3: Mailgun</b></summary>

1. Sign up at https://www.mailgun.com/
2. Get your SMTP credentials from Sending → Domain Settings
3. Use these settings:
   ```env
   SMTP_HOST=smtp.mailgun.org
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-mailgun-smtp-username
   SMTP_PASS=your-mailgun-smtp-password
   ```
</details>

## 🚀 Running the Project Locally

### Option 1: Run Frontend and Email Server Separately (Recommended for Development)

#### Terminal 1 - Frontend Development Server

```bash
# From project root
pnpm dev
```

The frontend will be available at: **http://localhost:5173**

#### Terminal 2 - Email Server

```bash
# Navigate to email server directory
cd nodejs-email-server

# Start the email server
npm start
```

The email server will run on port **3001** and start polling for new submissions.

### Option 2: Run with Docker

#### Build and Run with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Run Email Server Only with Docker

```bash
cd nodejs-email-server

# Build the image
docker build -t netgains-email-server .

# Run the container
docker run -d \
  --name netgains-email \
  --env-file .env \
  -p 3001:3001 \
  netgains-email-server

# View logs
docker logs -f netgains-email

# Stop container
docker stop netgains-email
```

## 📁 Project Structure

```
netgains/
├── public/                      # Static assets
│   ├── sitemap.xml             # SEO sitemap
│   └── robots.txt              # Search engine directives
├── src/
│   ├── app/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── routes.ts           # React Router configuration
│   │   └── App.tsx             # Main app component
│   ├── styles/
│   │   ├── theme.css           # Design tokens
│   │   └── fonts.css           # Font imports
│   └── imports/                # Figma imported assets
├── supabase/
│   └── functions/
│       └── server/             # Supabase Edge Function endpoints
│           └── index.tsx       # API routes for job postings, comments, etc.
├── nodejs-email-server/        # Email notification service
│   ├── server.js               # Main email server
│   ├── test-email.js           # Email testing utility
│   ├── check-queue.js          # Queue diagnostic tool
│   ├── package.json            # Node dependencies
│   ├── Dockerfile              # Docker configuration
│   └── .env                    # Email server environment variables
├── .env.local                  # Frontend environment variables
├── package.json                # Frontend dependencies
├── docker-compose.yml          # Multi-container orchestration
└── README.md                   # This file
```

## 🧪 Testing

### Test Contact Form Email Delivery

1. Ensure both frontend and email server are running
2. Submit a contact form on the website
3. Check the email server logs:

```bash
cd nodejs-email-server
npm start
# Look for: "✅ Email sent successfully"
```

### Manual Email Test

```bash
cd nodejs-email-server
node test-email.js
```

### Check Email Queue

```bash
cd nodejs-email-server
node check-queue.js
```

## 🔧 Common Commands

### Frontend

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint

# Install a new package
pnpm add <package-name>
```

### Email Server

```bash
cd nodejs-email-server

# Start email server
npm start

# Test email configuration
node test-email.js

# Check pending email queue
node check-queue.js

# View logs with PM2 (if using PM2)
pm2 logs netgains-email
```

## 🐛 Troubleshooting

### Frontend Issues

**Issue: `Cannot find module` errors**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Issue: Environment variables not loading**
- Ensure `.env.local` is in the root directory
- Restart the dev server after changing env vars
- Variables must be prefixed with `VITE_`

### Email Server Issues

**Issue: Emails not sending**
1. Check SMTP credentials in `.env`
2. Verify firewall isn't blocking port 587
3. Check email server logs for errors
4. Test SMTP connection:
   ```bash
   node test-email.js
   ```

**Issue: "Authentication failed"**
- Gmail: Ensure you're using an App Password, not your regular password
- Verify SMTP_USER and SMTP_PASS are correct
- Check if 2FA is enabled (required for Gmail)

**Issue: Email server not polling database**
- Verify SUPABASE_SERVICE_ROLE_KEY is correct (not anon key)
- Check database connection in logs
- Verify RLS policies allow service role access

### Supabase Issues

**Issue: "Row Level Security policy violation"**
- Check RLS policies are created correctly
- Ensure anon key is used for frontend
- Ensure service role key is used for email server

**Issue: Edge Functions not working**
- Note: Contact form emails now use Node.js server, not Edge Functions
- Job postings API still uses Edge Functions - verify deployment

## 📊 Database Management

### View Submissions

Access your Supabase dashboard → Table Editor to view:
- Contact submissions
- Partner applications
- Blog comments
- Job postings

### Manual Database Queries

Use Supabase SQL Editor:

```sql
-- View pending contact emails
SELECT * FROM contact_submissions 
WHERE email_sent = false 
ORDER BY created_at DESC;

-- Mark email as sent manually
UPDATE contact_submissions 
SET email_sent = true, email_sent_at = NOW() 
WHERE id = 'your-uuid-here';

-- View approved blog comments
SELECT * FROM blog_comments 
WHERE is_approved = true 
ORDER BY created_at DESC;

-- List active job postings
SELECT * FROM job_postings 
WHERE is_active = true 
ORDER BY created_at DESC;
```

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Connect your Git repository
2. Set build command: `pnpm build`
3. Set output directory: `dist`
4. Add environment variables from `.env.local`
5. Deploy

### Email Server Deployment

#### Option 1: VPS/Cloud Server (DigitalOcean, AWS, etc.)

```bash
# SSH into your server
ssh user@your-server-ip

# Clone repository
git clone <your-repo-url>
cd netgains/nodejs-email-server

# Install dependencies
npm install

# Create .env file with production values
nano .env

# Install PM2 for process management
npm install -g pm2

# Start server with PM2
pm2 start server.js --name netgains-email

# Enable startup on boot
pm2 startup
pm2 save

# Monitor logs
pm2 logs netgains-email
```

#### Option 2: Docker Container

```bash
# Build and push to registry
docker build -t your-registry/netgains-email:latest .
docker push your-registry/netgains-email:latest

# Deploy on server
docker run -d \
  --name netgains-email \
  --env-file .env \
  --restart unless-stopped \
  -p 3001:3001 \
  your-registry/netgains-email:latest
```

## 📝 Environment Variables Reference

### Frontend (.env.local)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Yes | Supabase project URL | `https://xyz.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key | `eyJhbGc...` |
| `VITE_GA_MEASUREMENT_ID` | No | Google Analytics ID | `G-XXXXXXXXXX` |

### Email Server (nodejs-email-server/.env)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `SUPABASE_URL` | Yes | Supabase project URL | `https://xyz.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key | `eyJhbGc...` |
| `SMTP_HOST` | Yes | SMTP server hostname | `smtp.gmail.com` |
| `SMTP_PORT` | Yes | SMTP port | `587` |
| `SMTP_SECURE` | Yes | Use SSL/TLS | `false` |
| `SMTP_USER` | Yes | SMTP username/email | `you@gmail.com` |
| `SMTP_PASS` | Yes | SMTP password/API key | `app-password` |
| `EMAIL_FROM` | Yes | Sender email address | `noreply@netgains.com` |
| `EMAIL_TO` | Yes | Recipient email address | `contact@netgains.com` |
| `POLL_INTERVAL` | No | Polling interval (ms) | `30000` |
| `PORT` | No | Server port | `3001` |
| `NODE_ENV` | No | Environment | `production` |

## 🔐 Security Notes

⚠️ **Important Security Considerations:**

1. **Never commit `.env` or `.env.local` files** - They contain sensitive credentials
2. **Service Role Key** - Keep this secret! It has elevated database permissions
3. **SMTP Credentials** - Use app-specific passwords, not main account passwords
4. **Production Deployment** - Use environment variable management (Vercel, Railway, etc.)
5. **Database RLS** - Ensure Row Level Security policies are properly configured

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Nodemailer Documentation](https://nodemailer.com/)
- [pnpm Documentation](https://pnpm.io/)

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review email server logs in `nodejs-email-server/`
3. Check Supabase dashboard for database issues
4. Review browser console for frontend errors

## 📄 License

[Your License Here]

---

**Last Updated:** March 6, 2026

Built with ❤️ by NetGains Technologies

  