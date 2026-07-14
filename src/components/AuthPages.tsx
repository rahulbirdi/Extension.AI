import React, { useState } from "react";
import { Code, Eye, EyeOff, Lock, Mail, User as UserIcon } from "lucide-react";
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
      name: name || "Developer Pro",
      email: email,
      loggedIn: true,
      tier: "Pro Builder",
    };

    onAuthSuccess(newUser);
    setView("generate");
  };

  const autofillDemo = () => {
    setEmail("dev@extensio.ai");
    setPassword("password123");
    setName("Chrome Builder");
  };

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] items-center justify-center px-3 py-6 sm:px-6 sm:py-12 transition-colors lg:px-8">
      {/* Background decoration elements */}
      <div className="pointer-events-none absolute left-10 bottom-10 h-72 w-72 rounded-full bg-purple-600/5 blur-[100px]" />
      <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-indigo-600/5 blur-[100px]" />

      <div className="w-full max-w-md space-y-6 sm:space-y-8 rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-xl dark:border-zinc-800/80 dark:bg-zinc-900/60 backdrop-blur-md">
        {/* Branding header */}
        <div className="flex flex-col items-center">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {mode === "signup" ? (
              <>
                Create <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent dark:from-yellow-400 dark:to-amber-500">Account</span>
              </>
            ) : (
              "Welcome Back"
            )}
          </h2>
          <p className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
            {mode === "signup"
              ? "Start building Chrome extensions with AI."
              : "Sign in to your Extensio.ai account."}
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600 dark:border-red-950/40 dark:bg-red-950/20 dark:text-red-400 animate-shake">
            ⚠️ {error}
          </div>
        )}

        {/* Auth form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                  Name
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                    <UserIcon className="h-4.5 w-4.5 text-zinc-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 pl-11 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-purple-500 transition-colors"
                    id="signup-name-input"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Mail className="h-4.5 w-4.5 text-zinc-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 pl-11 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-purple-500 transition-colors"
                  id="auth-email-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Lock className="h-4.5 w-4.5 text-zinc-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-zinc-200 bg-zinc-50/50 py-3 pl-11 pr-11 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-purple-500 transition-colors"
                  id="auth-password-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  id="toggle-password-visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {mode === "signup" && (
                <p className="mt-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                  Minimum 8 characters
                </p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-101 cursor-pointer"
              id="auth-submit-btn"
            >
              {mode === "signup" ? "Create Account" : "Sign In"}
            </button>
          </div>
        </form>

        <div className="flex items-center justify-between mt-6 text-xs text-zinc-400">
          <button
            onClick={autofillDemo}
            className="text-purple-500 hover:underline font-semibold"
            id="demo-autofill-btn"
          >
            ⚡ Demo Autofill
          </button>
          <button
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white font-semibold"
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
