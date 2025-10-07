# System Architecture & Folder Structure

This document provides a high-level overview of the system architecture and the project's folder structure.

## 1. Architecture Diagram (ASCII)

The architecture is a standard modern web application stack built on Next.js, leveraging serverless functions for the backend API and a managed PostgreSQL database.

```
+-----------------+      +----------------------+      +--------------------+
|      User       |----->|  Next.js Frontend    |<---->|   NextAuth.js      |
| (Web Browser)   |      | (React Components,   |      | (Session Mgmt)     |
+-----------------+      |  App Router)         |      +--------------------+
                         +----------------------+
                                  |
                                  | (API Calls)
                                  v
+--------------------------------------------------------------------------+
|                               Next.js API Routes                         |
|    (Serverless Functions on Vercel or Node.js server)                    |
|                                                                          |
| +-----------------+  +-----------------+  +-----------------+  +----------+
| |  Contact Form   |  |   Auth API      |  |   Admin API     |  |   etc.   |
| |  (rate-limit,   |  |  (rate-limit,   |  |   (RBAC)        |  |          |
| |   captcha)      |  |   argon2)       |  |                 |  |          |
| +-----------------+  +-----------------+  +-----------------+  +----------+
+--------------------------------------------------------------------------+
       |                  |                  |                  |
       | (DB Queries)     | (DB Queries)     | (DB Queries)     |
       v                  v                  v                  v
+-----------------+      +----------------------+      +--------------------+
|   PostgreSQL    |      |      Redis           |      |   External         |
|   (Prisma ORM)  |      |  (Rate Limiting,     |      |   Services         |
|                 |      |   Session Store)     |      |   (hCaptcha)       |
+-----------------+      +----------------------+      +--------------------+

```

## 2. Folder Structure

The project follows a structure conventional for Next.js applications using the App Router, with clear separation of concerns.

```
/
├── app/                      # Next.js App Router directory
│   ├── (admin)/              # Route group for protected admin pages
│   │   ├── dashboard/        # Admin dashboard page
│   │   ├── layout.tsx        # Layout for the admin section (with sidebar)
│   │   └── login/            # Admin login page
│   ├── (main)/               # Route group for public-facing pages
│   │   ├── about/
│   │   ├── blog/
│   │   ├── careers/
│   │   ├── contact/
│   │   ├── legal/
│   │   ├── services/
│   │   ├── layout.tsx        # Layout for the main site (header/footer)
│   │   └── page.tsx          # Home page
│   └── api/                  # API routes (server-side logic)
│       ├── auth/             # NextAuth.js dynamic route
│       └── contact/          # Contact form submission API
├── components/               # Shared React components
│   ├── forms/                # Form components (e.g., ContactForm)
│   ├── layout/               # Layout components (Header, Footer, Sidebar)
│   ├── sections/             # Components for specific page sections (Hero, etc.)
│   └── ui/                   # Reusable UI elements (Button, Card, etc. from shadcn/ui)
├── config/                   # Configuration files (e.g., SEO, sitemaps)
├── lib/                      # Libraries, helpers, and utility functions
│   ├── auth.ts               # Authentication-related helpers
│   ├── captcha-verify.ts     # Server-side CAPTCHA verification
│   ├── prisma.ts             # Prisma client instance
│   ├── rate-limiter.ts       # API rate limiting logic
│   └── utils.ts              # General utility functions (e.g., cn for Tailwind)
├── prisma/                   # Prisma ORM files
│   ├── migrations/           # Database migration history
│   └── schema.prisma         # The single source of truth for the database schema
├── public/                   # Static assets (images, fonts, robots.txt)
├── scripts/                  # Standalone scripts
│   └── create-admin.ts       # Script to create an initial admin user
├── styles/                   # Global styles and Tailwind CSS definitions
│   └── globals.css           # Base styles and theme variables
├── .env                      # Environment variables (DO NOT COMMIT)
├── .env.example              # Example environment variables for developers
├── .gitignore                # Files and folders to ignore in version control
├── next.config.mjs           # Next.js configuration
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── vitest.config.ts          # Vitest testing configuration
```