import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070a] text-emerald-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:38px_38px] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0.2)_0%,rgba(5,7,10,0.7)_60%,rgba(5,7,10,0.95)_100%)]" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 font-mono sm:py-16">
        <header className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.4em] text-emerald-200">
          <span className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
            Route402 / console
          </span>
          <nav className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-emerald-200/80">
            <Link
              href="/sign-in"
              className="rounded border border-emerald-300/30 px-4 py-2 transition hover:border-emerald-200 hover:text-emerald-100"
            >
              SIGN-IN
            </Link>
            <Link
              href="/sign-up"
              className="rounded border border-emerald-300 bg-emerald-300 px-4 py-2 text-[#05070a] transition hover:bg-emerald-200"
            >
              SIGN-UP
            </Link>
          </nav>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-emerald-300/25 bg-black/60 p-6 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
              $ route402 --status
            </p>
            <h1 className="mt-5 text-3xl font-semibold text-emerald-50 sm:text-4xl">
              Multi-tenant x402 routing, tuned like a control plane.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-emerald-100/70">
              One facade for verify + settle, with capability-aware routing,
              deterministic settle fingerprints, and audit-ready headers.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-emerald-200/80">
              <span className="rounded border border-emerald-300/30 px-3 py-1">
                sticky settle
              </span>
              <span className="rounded border border-emerald-300/30 px-3 py-1">
                ruleset DSL
              </span>
              <span className="rounded border border-emerald-300/30 px-3 py-1">
                RBAC enforced
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              <Link
                href="/sign-in"
                className="rounded border border-emerald-300/40 bg-emerald-300/10 px-4 py-2 text-emerald-100 transition hover:border-emerald-200 hover:bg-emerald-300/20"
              >
                ./signin --console
              </Link>
              <Link
                href="/sign-up"
                className="rounded border border-emerald-300 bg-emerald-300 px-4 py-2 text-[#05070a] transition hover:bg-emerald-200"
              >
                ./signup --new-org
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-300/25 bg-black/60 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
              Access vectors
            </p>
            <div className="mt-5 space-y-4 text-xs text-emerald-100/70">
              <div className="rounded-xl border border-emerald-300/20 bg-black/70 p-4">
                <p className="text-emerald-100">route402 auth login</p>
                <p className="mt-2">
                  Existing org? Resume rules, keys, and routing logs.
                </p>
                <Link
                  href="/sign-in"
                  className="mt-3 inline-flex text-emerald-200 hover:text-emerald-100"
                >
                  Open sign-in
                </Link>
              </div>
              <div className="rounded-xl border border-emerald-300/20 bg-black/70 p-4">
                <p className="text-emerald-100">route402 auth init</p>
                <p className="mt-2">
                  Create org + project, then connect facilitators.
                </p>
                <Link
                  href="/sign-up"
                  className="mt-3 inline-flex text-emerald-200 hover:text-emerald-100"
                >
                  Open sign-up
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-emerald-300/25 bg-black/60 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
              Facade endpoints
            </p>
            <ul className="mt-4 space-y-2 text-xs text-emerald-100/80">
              <li>POST /api/facilitator/verify</li>
              <li>POST /api/facilitator/settle</li>
              <li>GET /api/facilitator/supported</li>
            </ul>
            <p className="mt-4 text-xs text-emerald-100/60">
              Returns: x-route402-connection, x-route402-rule
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-300/25 bg-black/60 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
              Quickstart
            </p>
            <ol className="mt-4 space-y-3 text-xs text-emerald-100/80">
              <li>1) Sign up, create org + project.</li>
              <li>2) Add facilitator credentials + refresh capabilities.</li>
              <li>3) Ship verify + settle from one route.</li>
            </ol>
          </div>
        </section>

        <section className="rounded-2xl border border-emerald-300/25 bg-black/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
            Sample request
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-emerald-300/20 bg-black/80 p-4 text-xs text-emerald-100/80">
{`curl -X POST https://your-route402.app/api/facilitator/verify \\
  -H "Authorization: Bearer r402_..." \\
  -H "Content-Type: application/json" \\
  -d '{ "paymentRequirements": { "scheme": "x402", "network": "base" }, "paymentPayload": {} }'`}
          </pre>
        </section>
      </main>
    </div>
  );
}
