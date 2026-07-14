import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User as UserIcon, Loader2 } from "lucide-react";
import { User } from "../types";
import { auth, googleProvider } from "../firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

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
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Map Firebase error codes to user-friendly messages
  const getFriendlyError = (code: string): string => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered. Try signing in instead.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/user-not-found":
        return "No account found with this email. Create one instead.";
      case "auth/wrong-password":
        return "Incorrect password. Please try again.";
      case "auth/invalid-credential":
        return "Invalid email or password. Please check your credentials.";
      case "auth/weak-password":
        return "Password is too weak. Use at least 6 characters.";
      case "auth/too-many-requests":
        return "Too many attempts. Please wait a moment and try again.";
      case "auth/popup-closed-by-user":
        return "Sign-in popup was closed. Please try again.";
      case "auth/network-request-failed":
        return "Network error. Please check your connection.";
      case "auth/popup-blocked":
        return "Popup was blocked by your browser. Please allow popups and try again.";
      default:
        return "Something went wrong. Please try again.";
    }
  };

  // Google Sign-In
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      const newUser: User = {
        name: firebaseUser.displayName || "Google User",
        email: firebaseUser.email || "",
        loggedIn: true,
        tier: "Pro Builder",
        photoURL: firebaseUser.photoURL || undefined,
        uid: firebaseUser.uid,
      };

      onAuthSuccess(newUser);
      setView("generate");
    } catch (err: any) {
      const code = err?.code || "";
      // Don't show error if user simply closed the popup
      if (code !== "auth/popup-closed-by-user") {
        setError(getFriendlyError(code));
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Email/Password Auth
  const handleSubmit = async (e: React.FormEvent) => {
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

    setLoading(true);
    try {
      let firebaseUser;

      if (mode === "signup") {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        firebaseUser = result.user;
        // Set display name on the Firebase user
        await updateProfile(firebaseUser, { displayName: name });
      } else {
        const result = await signInWithEmailAndPassword(auth, email, password);
        firebaseUser = result.user;
      }

      const newUser: User = {
        name: firebaseUser.displayName || name || "Developer",
        email: firebaseUser.email || email,
        loggedIn: true,
        tier: "Pro Builder",
        photoURL: firebaseUser.photoURL || undefined,
        uid: firebaseUser.uid,
      };

      onAuthSuccess(newUser);
      setView("generate");
    } catch (err: any) {
      const code = err?.code || "";
      setError(getFriendlyError(code));
    } finally {
      setLoading(false);
    }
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

        {/* Google Sign-In Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading || loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-750 cursor-pointer"
          id="google-signin-btn"
        >
          {googleLoading ? (
            <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
          )}
          {googleLoading ? "Signing in..." : "Continue with Google"}
        </button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-200 dark:border-zinc-700/60" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 font-medium text-zinc-400 dark:bg-zinc-900/60 dark:text-zinc-500">
              or continue with email
            </span>
          </div>
        </div>

        {/* Auth form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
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
              disabled={loading || googleLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-101 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              id="auth-submit-btn"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading
                ? mode === "signup" ? "Creating Account..." : "Signing In..."
                : mode === "signup" ? "Create Account" : "Sign In"}
            </button>
          </div>
        </form>

        <div className="flex items-center justify-center mt-6 text-xs text-zinc-400">
          <button
            onClick={() => {
              setMode(mode === "signup" ? "login" : "signup");
              setError("");
            }}
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white font-semibold transition-colors"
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
