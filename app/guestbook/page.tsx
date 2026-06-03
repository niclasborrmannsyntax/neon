import Link from "next/link";
import { createEntry, deleteEntry } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function GuestbookPage() {
  const entries = await prisma.entry.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-8">
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Prisma + Neon + Vercel
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Database Entries
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
            Create and delete rows in a Neon Postgres database using Prisma from
            a Next.js Server Action.
          </p>
          <Link
            href="/"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back to Password Landing
          </Link>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-medium text-slate-900">
            Existing Entries
          </h2>
          {entries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
              No entries yet. Add your first one below.
            </p>
          ) : (
            <ul className="space-y-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-slate-900">{entry.name}</p>
                    <p className="text-sm text-slate-700">{entry.message}</p>
                    <p className="text-xs text-slate-500">
                      {entry.createdAt.toLocaleString("de-DE", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                  <form action={deleteEntry.bind(null, entry.id)}>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50"
                    >
                      Delete
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-medium text-slate-900">Add Entry</h2>
          <form action={createEntry} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-medium text-slate-800"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                maxLength={80}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-sky-300 transition focus:ring-2"
                placeholder="Ada Lovelace"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-800"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={240}
                rows={4}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-sky-300 transition focus:ring-2"
                placeholder="Neon + Prisma feels great on Vercel."
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              Save to Database
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
