# Application Runbook

This document provides instructions for developers on how to set up, run, and maintain the Poomrapee Security Guard website.

## 1. Local Development Setup

### Prerequisites
*   Node.js (v18 or later)
*   npm (or yarn/pnpm)
*   Docker and Docker Compose

### Step-by-Step Instructions

1.  **Clone the Repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Set Up Environment Variables:**
    Copy the example environment file to create your own local configuration:
    ```bash
    cp .env.example .env
    ```
    Review the `.env` file and fill in the values. For local development, the default database and Redis URLs will work with the provided Docker Compose setup. You will need to generate a `NEXTAUTH_SECRET` (you can use `openssl rand -hex 32` to generate one).

3.  **Start Backend Services (PostgreSQL & Redis):**
    A `docker-compose.yml` file is provided to easily spin up the required database and caching services.
    ```bash
    docker-compose up -d
    ```
    This will start PostgreSQL on port `5432` and Redis on port `6379` in the background.

4.  **Install Dependencies:**
    ```bash
    npm install
    ```

5.  **Run Database Migrations:**
    Apply the database schema to your local PostgreSQL instance.
    ```bash
    npx prisma migrate dev
    ```

6.  **Seed the Database (Create Admin User):**
    Create the initial admin user using the credentials specified in your `.env` file.
    ```bash
    npm run create-admin
    ```

7.  **Start the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

## 2. Building for Production

To create a production-optimized build of the application, run:
```bash
npm run build
```
This command will compile the application, and the `postbuild` script will automatically generate the `sitemap.xml` file in the `public` directory.

To run the production server locally, use:
```bash
npm run start
```

## 3. Running Tests

To execute the test suite (unit and component tests), run:
```bash
npm test
```
*Note: Due to sandbox environment issues during development, the test runner may require troubleshooting. The scripts are configured to use `npx vitest`.*

## 4. Deployment

### Recommended: Vercel
Vercel is the recommended hosting platform as it is built by the creators of Next.js and offers seamless integration.

1.  Push your code to a GitHub/GitLab/Bitbucket repository.
2.  Import the project into Vercel.
3.  Configure the Environment Variables in the Vercel project settings.
4.  Vercel will automatically detect it's a Next.js project, run the build command (`npm run build`), and deploy the application.

### Alternative: Docker / Cloud Run
A `Dockerfile` is provided for containerizing the application.

1.  **Build the Docker Image:**
    ```bash
    docker build -t poomrapee-security-website .
    ```
2.  **Run the Docker Container:**
    ```bash
    docker run -p 3000:3000 -e DATABASE_URL="..." -e NEXTAUTH_SECRET="..." [other envs] poomrapee-security-website
    ```
    This image can be pushed to a container registry (like Google Container Registry) and deployed to a service like Google Cloud Run.

## 5. Backup and Restore

### Database (PostgreSQL)
*   **Backup:** Use `pg_dump` to create a backup of the database.
    ```bash
    pg_dump -U <user> -h <host> -d <database> > backup.sql
    ```
*   **Restore:** Use `psql` to restore from a backup file.
    ```bash
    psql -U <user> -h <host> -d <database> < backup.sql
    ```
These commands should be run as part of a scheduled cron job or a managed database service's backup plan in a production environment.

## 6. Rollback
*   **Vercel:** Vercel maintains immutable deployments. Rolling back is as simple as promoting a previous successful deployment to be the new "Production" deployment in the Vercel dashboard.
*   **Docker/Cloud Run:** To roll back, you can redeploy the previous version of the Docker image that was tagged as stable. Maintain a tagging strategy (e.g., using Git commit hashes) to easily identify and redeploy older versions.