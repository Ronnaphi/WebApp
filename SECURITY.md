# Security Checklist & Mitigations

This document outlines the security measures implemented in the Poomrapee Security Guard website to protect against common web vulnerabilities.

## 1. Authentication
*   **Framework:** Authentication is managed by `NextAuth.js`, a mature and widely-used library for handling sessions and authentication in Next.js applications.
*   **Password Hashing:** User passwords are not stored in plaintext. They are hashed using `Argon2id`, a strong, memory-hard hashing algorithm that is highly resistant to brute-force and rainbow table attacks. This is implemented in the `authorize` function of the `CredentialsProvider`.
*   **Session Management:** Sessions are managed using JSON Web Tokens (JWT). The JWT is stored in a secure, HTTP-only cookie, which helps mitigate Cross-Site Scripting (XSS) attacks by preventing client-side JavaScript from accessing the session token.
*   **Account Lockout / Brute-Force Prevention:** While a full account lockout policy is not implemented, the login endpoint should be protected by the same rate-limiting mechanism as other sensitive endpoints to prevent rapid, repeated login attempts.

## 2. Authorization
*   **Role-Based Access Control (RBAC):** The system implements a simple RBAC model with `ADMIN`, `EDITOR`, and `VIEWER` roles defined in the `User` model of `prisma/schema.prisma`.
*   **Enforcement:** Authorization is enforced on both the client-side (for UI rendering) and, more importantly, on the server-side. The `app/(admin)/layout.tsx` file checks the user's session and role on every request to a protected route, redirecting them if they lack the necessary permissions. This server-side check is crucial to prevent unauthorized access to the admin API and pages.

## 3. Form & API Security
*   **Rate Limiting:** All sensitive API endpoints (e.g., `/api/contact`, `/api/auth/*`) are protected by a custom rate limiter (`lib/rate-limiter.ts`). This middleware tracks requests by IP address and blocks further requests after a certain threshold is reached within a time interval, mitigating denial-of-service (DoS) and brute-force attacks.
*   **CAPTCHA:** The public contact form is protected by `hCaptcha`. Before the form submission is processed by the server, the CAPTCHA token sent from the client is verified server-side using the `lib/captcha-verify.ts` utility. This ensures that the submission is from a human, preventing automated spam.
*   **Input Validation:** All incoming data from client-side forms is rigorously validated on the server using `Zod`. The API route for the contact form (`app/api/contact/route.ts`) defines a strict schema, and any request that does not conform to this schema is rejected with a `400 Bad Request` error. This prevents invalid or malicious data from being processed or saved to the database.

## 4. Environment and Configuration Security
*   **Environment Variables:** All secrets, such as database connection strings, API keys, and `NEXTAUTH_SECRET`, are managed through environment variables.
*   **Secret Management:** The `.env` file, which contains these secrets, is explicitly ignored by Git via the `.gitignore` file. This is a critical security measure to prevent secrets from being accidentally committed to the version control repository.
*   **Example File:** A `.env.example` file is provided in the repository to document the required environment variables for developers without exposing any sensitive values.

## 5. General Web Security
*   **Cross-Site Request Forgery (CSRF):** NextAuth.js has built-in CSRF protection. It uses a double-submit cookie pattern by default, which is a standard mitigation for CSRF attacks. A hash of the session token is used as the CSRF token.
*   **Secure Headers:** Next.js automatically adds several important security headers to outgoing responses, such as `X-Content-Type-Options: nosniff`, which helps to prevent MIME-type sniffing attacks. For production, further hardening can be achieved with a library like `next-helmet`.
*   **Cross-Site Scripting (XSS):** React and Next.js inherently protect against XSS by automatically escaping data rendered in JSX. By default, anything rendered is treated as a string, preventing malicious scripts from being injected and executed. The only exception is the deliberate use of `dangerouslySetInnerHTML` for the blog content, which assumes the source content is trusted (e.g., from a headless CMS or sanitized markdown).