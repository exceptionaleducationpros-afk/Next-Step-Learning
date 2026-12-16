# Next Step Learning — Next.js + Supabase migration

This branch adds a Next.js application and Supabase-backed teacher workspace. Existing static prototype files are retained for migration review; do not delete them until the new app is tested and deployment is switched over.

## Environment

Create a local .env.local file (never commit it):
- NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
- NEXT_PUBLIC_SITE_URL=http://localhost:3000

In Netlify, configure those same variables for the deploy context. The publishable key is meant for browser use. Never put a Supabase service-role key in client code or Git.

## Database

Run supabase/schema.sql in Supabase SQL Editor. It creates teacher profiles, classes, assignments, activity records, indexes, and row-level security policies. Review student-data use and retention with your school before entering real student information.

## Authentication

Enable email/password in Supabase Auth. Set the Site URL and allowed redirect URLs for localhost and the production domain. Choose whether email confirmation is required.

## Development

Run npm install, then npm run dev. Run npm run build before deploying.

## Netlify

This repository previously deployed as a static HTML site. This migration branch changes the build to Next.js; set environment variables and verify a successful deploy preview before switching production. Keep the old static deployment available as rollback until routes, auth, database policies, and lesson content are reviewed.

## Scope and status

This scaffold includes email sign-up/sign-in, sign-out, refreshed sessions, a protected teacher dashboard, class management, assignment management, activity records, and teacher profile settings. It has not yet been built with installed packages or connected to your Supabase project.
