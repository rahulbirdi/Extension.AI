import React from "react";

interface LandingPageProps {
  setView: (view: string) => void;
  user: any;
}

export default function LandingPage({ setView, user }: LandingPageProps) {
  return (
    <div className="relative overflow-hidden transition-colors">
      {/* Background Radial Purple Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-600/10 blur-[120px] dark:bg-emerald-600/15" />
      <div className="pointer-events-none absolute top-[40%] right-10 h-[300px] w-[300px] rounded-full bg-indigo-600/5 blur-[100px] dark:bg-indigo-600/10" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 text-center sm:px-6 lg:px-8 sm:pt-24 md:pt-28">
        {/* Powered Pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/60 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-emerald-300">
          <span>Powered by Gemini & Qwen 2.5</span>
        </div>

        {/* Headline */}
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-white leading-tight">
          Build Chrome Extensions <br />
          <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-400">
            with Words
          </span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 px-2 leading-relaxed">
          Type your idea in plain English. Our advanced AI instantly codes, structures, packages, and delivers a fully ready Manifest V3 browser extension. No code, no compilation, just download and install.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 max-w-md mx-auto sm:max-w-none px-4">
          <button
            onClick={() => setView(user ? "generate" : "signup")}
            className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-cyan-500/20 transition-all text-center"
            id="hero-start-btn"
          >
            Start Building Free
          </button>
          <button
            onClick={() => setView("templates")}
            className="rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 transition-all text-center"
            id="hero-browse-btn"
          >
            Browse Gallery
          </button>
        </div>
      </section>

      {/* Stats Row */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {/* Stat 1 */}
          <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm text-center sm:text-left transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">10K+</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Extensions Generated</div>
          </div>

          {/* Stat 2 */}
          <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm text-center sm:text-left transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">4.9 / 5.0</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Average Rating</div>
          </div>

          {/* Stat 3 */}
          <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm text-center sm:text-left sm:col-span-2 md:col-span-1 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">100%</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Manifest V3 Compliant</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            From Idea to Installed Extension
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Create, verify, customize, and pack extensions in under 60 seconds.
          </p>
        </div>

        <div className="relative mt-12 sm:mt-16">
          {/* Horizontal Line connecting steps */}
          <div className="absolute top-1/2 left-4 right-4 hidden h-0.5 -translate-y-1/2 bg-zinc-200 dark:bg-zinc-800 md:block" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-5 rounded-2xl border border-zinc-100 dark:border-zinc-900 md:border-none z-10 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-purple-500/20 font-extrabold text-base">
                01
              </div>
              <h3 className="mt-4 text-base sm:text-lg font-bold text-zinc-900 dark:text-white">Describe Your Idea</h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                Type what you need in natural language. Optionally toggle features like webhooks, auto-translation, or monetization.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-5 rounded-2xl border border-zinc-100 dark:border-zinc-900 md:border-none z-10 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-cyan-500/20 font-extrabold text-base">
                02
              </div>
              <h3 className="mt-4 text-base sm:text-lg font-bold text-zinc-900 dark:text-white">AI Generates Code</h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                Gemini processes the specifications, building the HTML popup structure, CSS layout, and JS logic files dynamically.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-5 rounded-2xl border border-zinc-100 dark:border-zinc-900 md:border-none z-10 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-cyan-500/20 font-extrabold text-base">
                03
              </div>
              <h3 className="mt-4 text-base sm:text-lg font-bold text-zinc-900 dark:text-white">Download & Install</h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                Review your live interactive sandbox popup and download the compiled .zip. Simply load unpacked directly in Chrome!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-zinc-50/50 dark:bg-zinc-950/20 rounded-3xl border border-zinc-100 dark:border-zinc-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 p-2 sm:p-4">
          {/* Feature 1 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">AI-Powered Generation</h4>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Tailors precise code logic matching Manifest V3 security, injecting content scripts, option tabs, or background workers safely.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">Instant Download</h4>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Saves time by packaging complete folder trees instantly into standard format .zip files. Drag-and-drop into Chrome Extensions tab.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/50 sm:col-span-2 md:col-span-1">
            <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">Conversational Copilot</h4>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Not happy with a style, width, or script callback? Just chat with the AI Copilot to modify elements iteratively in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 sm:py-16">
        <div className="rounded-3xl bg-gradient-to-tr from-purple-900 via-indigo-900 to-zinc-950 p-6 sm:p-10 md:p-14 border border-indigo-500/20 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.1),transparent_40%)]" />
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Ready to Create Your First Chrome Extension?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xs sm:text-sm text-indigo-200 leading-relaxed px-2">
            Join thousands of developers and non-technical builders bringing customized widgets, automations, and productivity shields to life!
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 relative z-10 max-w-xs sm:max-w-none mx-auto">
            <button
              onClick={() => setView(user ? "generate" : "signup")}
              className="rounded-xl bg-white px-6 py-3 text-xs sm:text-sm font-bold text-indigo-900 transition-all shadow-xs text-center"
              id="cta-bottom-signup"
            >
              Create An Account
            </button>
            <button
              onClick={() => setView("templates")}
              className="rounded-xl border border-indigo-400/30 bg-transparent px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-all text-center"
              id="cta-bottom-gallery"
            >
              Explore Templates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
