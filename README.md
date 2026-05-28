# Prisma + Neon + Vercel Example

This project demonstrates a minimal full-stack flow with:

- Next.js App Router
- Prisma ORM
- Neon Postgres
- Vercel deployment

The landing page includes:

- A form to create an entry (`name`, `message`)
- A list of existing entries (newest first)
- A delete button for each entry

All writes are done through Next.js Server Actions and persisted with Prisma.

## 1) Install dependencies

```bash
npm install
```

## 2) Configure Neon connection strings

Copy `.env.example` to `.env` and set both values:

- `DATABASE_URL`: pooled Neon connection string (`-pooler` host)
- `DIRECT_URL`: direct Neon connection string (non-pooler host), used by Prisma migrations

Example commands:

```bash
cp .env.example .env
```

## 3) Create the database table with Prisma

Run the initial migration:

```bash
npx prisma migrate dev --name init_entry_model
```

This creates the `Entry` table in Neon and generates Prisma Client.

## 4) Start the app

```bash
npm run dev
```

Open http://localhost:3000 and test:

1. Create a new entry using the form.
2. Confirm it appears in the list at the top.
3. Delete an entry and confirm it disappears.

## 5) Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. In Vercel project settings, add:
   - `DATABASE_URL`
   - `DIRECT_URL`
4. Deploy.

After deployment, the same create/list/delete behavior runs against your Neon database.

## Project structure

- `prisma/schema.prisma`: Prisma datasource + `Entry` model
- `lib/prisma.ts`: Prisma client singleton
- `app/actions.ts`: Server Actions (`createEntry`, `deleteEntry`)
- `app/page.tsx`: List + form UI and action wiring
