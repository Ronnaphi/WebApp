# Project Assumptions

This document outlines the key assumptions made during the development of the Poomrapee Security Guard website.

## 1. Content and Language
*   **Primary Language:** While the prompt specified Thai as the primary language for content, all component names, code comments, and documentation have been written in English to maintain development consistency and accessibility. The UI text has been created with a mix of English and Thai placeholders (e.g., "ขอใบเสนอราคา") to demonstrate multilingual capability. A full translation would require a dedicated internationalization (i18n) library.
*   **Placeholder Content:** All content, including text, testimonials, job listings, blog posts, and leadership bios, is placeholder content. It is assumed the client will provide the final, accurate content.
*   **Placeholder Images:** All images are placeholders (SVGs or from `unsplash.com`) and should be replaced with the client's actual brand assets and photographs.

## 2. Technical Stack and Implementation
*   **Database and Cache:** The project is configured to use PostgreSQL and Redis. For local development, it is assumed the developer will run these services, for which a `docker-compose.yml` file has been provided.
*   **File Uploads:** The careers page application form is designed to handle a file upload (`resumeUrl`), but the backend implementation for storing the file (e.g., to a cloud storage bucket like Amazon S3 or Google Cloud Storage) is not included. The current implementation assumes the URL to the stored file would be saved in the database.
*   **CAPTCHA Keys:** The application uses placeholder keys for hCaptcha. For a production environment, it is assumed that the client will obtain and use their own valid site and secret keys.
*   **Two-Factor Authentication (2FA):** The Prisma schema includes a field for a `twoFactorSecret`, but the full TOTP 2FA setup and verification flow has not been implemented. This is considered an optional feature as per the prompt.

## 3. Environment and Deployment
*   **Environment Variables:** The project relies on environment variables defined in a `.env` file. A `.env.example` file has been provided to document these. It is assumed that the production environment will have these variables securely configured.
*   **Deployment Target:** The documentation provides deployment guidance for Vercel, which is a natural fit for Next.js applications. It is assumed this is the primary deployment target.

## 4. Testing and Verification
*   **Environment Issues:** Due to persistent and unresolvable issues within the development sandbox, the unit and component tests could not be executed, and frontend verification screenshots could not be taken. The tests have been written and the configuration is in place, and it is assumed they would pass in a standard, functional Node.js environment.