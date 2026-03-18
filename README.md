# DevLinks

A simple, modern link-in-bio style app built with Next.js App Router, Prisma, and Postgres. Users can sign up, manage a profile, add links and projects, and share a public page at `/{username}`.

## Features

- Email/password auth with sessions stored in cookies
- Public profile page: name, bio, links, and projects
- Dashboard with profile, links, and projects editors
- Dark UI with reusable form styles
- Prisma + Postgres (Neon supported)

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Prisma ORM
- Postgres (Neon or local)
- Tailwind CSS v4

## Local Setup

1. Install dependencies

   npm install

2. Create your environment file

   Create a `.env` file in the project root and add:

   DATABASE_URL="your-postgres-connection-string"

3. Run migrations

   npx prisma migrate deploy

4. Start the dev server

   npm run dev

Open http://localhost:3000

## Common Commands

- npm run dev
- npm run build
- npm start
- npm run lint
- npx prisma studio

## App Routes

- /signup - Create account
- /login - Sign in
- /dashboard - Overview
- /dashboard/profile - Edit profile
- /dashboard/links - Manage links
- /dashboard/projects - Manage projects
- /[username] - Public profile page

## Project Structure

- src/app - App Router pages and layouts
- src/components - UI components and editors
- src/actions - Server actions
- src/lib - DB, auth, and session helpers
- prisma - Prisma schema and migrations

## Notes

- After updating `.env`, restart the dev server.
- If you use Neon, run migrations against that database to create the schema.

## License

MIT
