# AI Note Taker

A full-stack note-taking app built with Next.js, Clerk, Prisma, and OpenAI.

This project lets users create, edit, and delete personal notes while optionally generating AI summaries for each note. It includes user authentication, protected dashboard routes, and per-user data isolation.

## Project Overview

`ai-note-taker` is a modern web app with:

- A public landing page
- A protected notes dashboard (`/dashboard`)
- REST API routes for note CRUD
- Database persistence with PostgreSQL + Prisma
- Optional AI-generated summaries with the OpenAI Responses API

Each user only sees and manages their own notes.

## Features

- User authentication with Clerk
- Protected dashboard route and API authorization checks
- Create, read, update, and delete notes
- AI summary generation on note create/update (optional per request)
- Clean UI built with the App Router and Tailwind CSS

## Tech Stack

- Framework: Next.js 16 (App Router), React 19, TypeScript
- Auth: Clerk
- Database: PostgreSQL
- ORM: Prisma
- AI: OpenAI SDK (`responses.create`)
- Styling: Tailwind CSS 4

## Folder Structure

```text
.
|-- app/
|   |-- api/
|   |   |-- notes/
|   |   |   |-- route.ts          # GET/POST notes
|   |   |   `-- [id]/route.ts     # GET/PATCH/DELETE note by id
|   |-- dashboard/page.tsx         # Protected dashboard page
|   |-- layout.tsx                 # Root layout + Clerk provider
|   `-- page.tsx                   # Landing page
|-- components/
|   |-- landing/                   # Marketing/landing UI sections
|   |-- notes/                     # Dashboard, note cards, dialog
|   `-- ui/                        # Shared UI primitives
|-- lib/
|   |-- ai-note-summary.ts         # AI summary generation logic
|   |-- auth-user.ts               # Clerk -> app user upsert
|   |-- openai.ts                  # OpenAI client factory
|   `-- prisma.ts                  # Prisma client instance
|-- prisma/
|   `-- schema.prisma              # Database schema
|-- generated/prisma/              # Generated Prisma client output
|-- proxy.ts                       # Clerk middleware for route protection
`-- README.md
```

## Environment Variables

Create a `.env` file in the project root.

Required:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Clerk public key
- `CLERK_SECRET_KEY`: Clerk secret key

Optional:

- `OPENAI_API_KEY`: Enables AI summary generation
- `OPENAI_MODEL`: Override model (default: `gpt-4o-mini`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up environment variables in `.env`.

3. Generate Prisma client and apply migrations:

   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## API Endpoints

All note endpoints require an authenticated user.

- `GET /api/notes` - List notes for current user
- `POST /api/notes` - Create note (`title`, `content`, optional `skipAi`)
- `GET /api/notes/:id` - Get a single owned note
- `PATCH /api/notes/:id` - Update note (`title`, `content`, optional `skipAi`)
- `DELETE /api/notes/:id` - Delete note

## Notes on AI Summaries

- If `OPENAI_API_KEY` is not configured, note creation/editing still works.
- Summary generation fails gracefully and does not block note persistence.
- You can skip AI per request by sending `skipAi: true`.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
