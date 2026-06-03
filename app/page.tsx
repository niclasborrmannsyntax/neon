import Link from "next/link";
import { PasswordDemo } from "@/app/password-lab/password-demo";
import { sha256 } from "./password-lab/helpers";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fef3c7_0%,_#f8fafc_45%,_#ecfeff_100%)]">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-8 lg:py-16">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
            Password Security Playground <br /> Hello World as Hash:{" "}
            {sha256("Hello World")}
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Hashing and Salting with Server Functions
          </h1>
          <p className="max-w-3xl text-sm text-slate-700 sm:text-base">
            This landing page compares two approaches: a custom server-side hash
            + salt flow and a production-grade Argon2id flow. Both examples run
            on server functions, so plain passwords are processed only on the
            server.
          </p>
          <Link
            href="/guestbook"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Open the Neon Guestbook Demo
          </Link>
        </header>

        <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-6 md:grid-cols-3">
          <article>
            <h2 className="text-sm font-semibold text-slate-900">Salt</h2>
            <p className="mt-2 text-sm text-slate-700">
              A random value that makes equal passwords hash differently and
              blocks precomputed rainbow-table attacks.
            </p>
          </article>
          <article>
            <h2 className="text-sm font-semibold text-slate-900">Hashing</h2>
            <p className="mt-2 text-sm text-slate-700">
              A one-way transformation. You store hash + salt, never the plain
              password.
            </p>
          </article>
          <article>
            <h2 className="text-sm font-semibold text-slate-900">Argon2id</h2>
            <p className="mt-2 text-sm text-slate-700">
              Memory-hard and modern. It is generally preferred over custom
              schemes for production logins.
            </p>
          </article>
        </section>
        <PasswordDemo />
      </main>
    </div>
  );
}
