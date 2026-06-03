"use client";

import { useActionState } from "react";
import {
  type HashDemoState,
  initialArgon2State,
  initialCustomState,
} from "@/app/password-lab/state";
import {
  runArgon2HashDemo,
  runCustomHashDemo,
} from "@/app/password-lab/actions";

function ResultCard({ title, state }: { title: string; state: HashDemoState }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {state.error ? (
        <p className="mt-2 text-sm text-rose-700">{state.error}</p>
      ) : state.output ? (
        <div className="mt-3 space-y-2 text-xs text-slate-700">
          <p>{state.explanation}</p>
          <p>Password length: {state.inputLength}</p>
          <p>Last submitted password: {state.lastSubmittedPassword}</p>
          <p>Salt: {state.salt}</p>
          <p className="break-all">Output: {state.output}</p>
          <p>Verification: {state.verified ? "success" : "failed"}</p>
          {state.lastVerifyInput ? (
            <p>Last verify input: {state.lastVerifyInput}</p>
          ) : null}
          {state.verifyResult ? <p>{state.verifyResult}</p> : null}
        </div>
      ) : (
        <p className="mt-2 text-sm text-slate-600">
          Submit a test password to see the server-side result.
        </p>
      )}
    </div>
  );
}

export function PasswordDemo() {
  const [customState, customAction, customPending] = useActionState(
    runCustomHashDemo,
    initialCustomState,
  );

  const [argon2State, argon2Action, argon2Pending] = useActionState(
    runArgon2HashDemo,
    initialArgon2State,
  );

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <article className="rounded-2xl border border-orange-300/70 bg-linear-to-br from-orange-50 to-amber-100 p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Own Hash + Salt
        </h2>
        <p className="mt-2 text-sm text-slate-700">
          Demonstrates the concept manually with server-side random salt and
          SHA-256.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <form action={customAction} className="space-y-3">
            <input type="hidden" name="intent" value="hash" />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-800">
                Demo Password
              </span>
              <input
                type="password"
                name="password"
                required
                minLength={8}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-orange-300 transition focus:ring-2"
                placeholder="at least 8 chars"
              />
            </label>

            <button
              type="submit"
              disabled={customPending}
              className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {customPending ? "Hashing..." : "Submit"}
            </button>
          </form>

          <form action={customAction} className="space-y-3">
            <input type="hidden" name="intent" value="verify" />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-800">
                Verify Input
              </span>
              <input
                type="password"
                name="verifyPassword"
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-orange-300 transition focus:ring-2"
                placeholder="type password to compare"
              />
            </label>

            <button
              type="submit"
              disabled={customPending}
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-100"
            >
              {customPending ? "Verifying..." : "Verify"}
            </button>
          </form>
        </div>

        <div className="mt-4">
          <ResultCard title="Custom Result" state={customState} />
        </div>
      </article>

      <article className="rounded-2xl border border-cyan-300/70 bg-linear-to-br from-cyan-50 to-sky-100 p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Argon2id</h2>
        <p className="mt-2 text-sm text-slate-700">
          Uses a dedicated password-hashing function with memory-hard settings.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <form action={argon2Action} className="space-y-3">
            <input type="hidden" name="intent" value="hash" />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-800">
                Demo Password
              </span>
              <input
                type="password"
                name="password"
                required
                minLength={8}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-cyan-300 transition focus:ring-2"
                placeholder="at least 8 chars"
              />
            </label>

            <button
              type="submit"
              disabled={argon2Pending}
              className="inline-flex items-center rounded-lg bg-cyan-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:bg-cyan-400"
            >
              {argon2Pending ? "Hashing..." : "Submit"}
            </button>
          </form>

          <form action={argon2Action} className="space-y-3">
            <input type="hidden" name="intent" value="verify" />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-800">
                Verify Input
              </span>
              <input
                type="password"
                name="verifyPassword"
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-cyan-300 transition focus:ring-2"
                placeholder="type password to compare"
              />
            </label>

            <button
              type="submit"
              disabled={argon2Pending}
              className="inline-flex items-center rounded-lg border border-cyan-300 bg-white px-4 py-2 text-sm font-medium text-cyan-800 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:bg-cyan-100"
            >
              {argon2Pending ? "Verifying..." : "Verify"}
            </button>
          </form>
        </div>

        <div className="mt-4">
          <ResultCard title="Argon2 Result" state={argon2State} />
        </div>
      </article>
    </section>
  );
}
