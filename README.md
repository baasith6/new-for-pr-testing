## AIXAU Web (Next.js + Sanity Studio)

Corporate website + blog for **AIXAU**, built with **Next.js** and **Sanity**. The CMS admin (Sanity Studio) is embedded at **`/studio`**.

## Getting Started

### 1) Set environment variables

Create a file named `.env.local` inside the project and add:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=yourProjectId
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01

# Required only for seeding initial content (write access):
SANITY_WRITE_TOKEN=yourWriteToken

# Used by sitemap/robots in production:
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### 2) Install & run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/studio` for the CMS.

### 3) Create your Sanity project

In Sanity, create a project and dataset named `production`, then set:
- **CORS origins**: add your local dev URL and production domain (e.g. `http://localhost:3000`, `https://yourdomain.com`)
- **API tokens**: create a token with write access (only needed for `npm run seed`)

### 4) Seed initial content (optional)

```bash
npm run seed
```

This creates default pages (About/Products/Research/Contact) and product stubs.

## Deploy (Vercel)

1. Import the repo in Vercel.
2. Set the environment variables from `.env.local` (no quotes).
3. Add your domain and set DNS as Vercel instructs.
4. Ensure Sanity CORS includes the Vercel domain.

### Sanity Studio URL
- **Production**: `https://yourdomain.com/studio`
- **Local**: `http://localhost:3000/studio`

