import React, { useState } from "react";
import { User } from "../types";

interface AuthPagesProps {
  initialMode: "login" | "signup";
  onAuthSuccess: (user: User) => void;
  setView: (view: string) => void;
}

export default function AuthPages({ initialMode, onAuthSuccess, setView }: AuthPagesProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    if (mode === "signup" && !name) {
      setError("Name is required.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    // Trigger mock login
    const newUser: User = {
      name: name || "Developer",
      email: email,
      loggedIn: true,
      tier: "Pro",
    };

    onAuthSuccess(newUser);
    setView("generate");
  };

  const autofillDemo = () => {
    setEmail("dev@manifestai.app");
    setPassword("password123");
    setName("Chrome Builder");
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 transition-colors sm:px-6 lg:px-8">
      {/* Background decoration elements */}
      <div className="pointer-events-none absolute left-10 bottom-10 h-72 w-72 rounded-full bg-emerald-600/5 blur-[100px]" />
      <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-indigo-600/5 blur-[100px]" />

      <div className="w-full max-w-md space-y-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800/80 dark:bg-zinc-900/60 backdrop-blur-md">
        {/* Branding header */}
        <div className="flex flex-col items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 shadow-xs mb-3">
            {/* ManifestAI icon — lightning bolt */}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {mode === "signup" ? (
              <>
                Create <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-500">Account</span>
              </>
            ) : (
              "Welcome Back"
            )}
          </h2>
          <p className="mt-1.5 text-center text-xs text-zinc-500 dark:text-zinc-400">
            {mode === "signup"
              ? "Start building Chrome extensions with AI."
              : "Sign in to your ManifestAI account."}
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600 dark:border-red-950/40 dark:bg-red-950/20 dark:text-red-400 animate-shake">
            {error}
          </div>
        )}

        {/* Auth form */}
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 px-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-emerald-500 transition-colors"
                  id="signup-name-input"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 px-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-emerald-500 transition-colors"
                id="auth-email-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 pl-4 pr-16 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-emerald-500 transition-colors"
                  id="auth-password-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-bold text-zinc-400 transition-colors"
                  id="toggle-password-visibility"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {mode === "signup" && (
                <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
                  Minimum 8 characters
                </p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition-all"
              id="auth-submit-btn"
            >
              {mode === "signup" ? "Create Account" : "Sign In"}
            </button>
          </div>
        </form>

        <div className="flex items-center justify-between mt-6 text-xs text-zinc-400">
          <button
            onClick={autofillDemo}
            className="text-emerald-500 font-semibold"
            id="demo-autofill-btn"
          >
            Demo Autofill
          </button>
          <button
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="text-zinc-600 dark:text-zinc-400 font-semibold"
            id="auth-mode-toggle"
          >
            {mode === "signup"
              ? "Already have an account? Sign in"
              : "Don't have an account? Create one"}
          </button>
        </div>
      </div>
    </div>
  );
}
