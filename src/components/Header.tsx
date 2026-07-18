import React from "react";
import { User } from "../types";

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  user: User | null;
  logout: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

export default function Header({
  currentView,
  setView,
  user,
  logout,
  theme,
  toggleTheme,
}: HeaderProps) {
  const isDark = theme === "dark";
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div
          className="flex items-center gap-2 transition-transform"
          onClick={() => setView("landing")}
          id="nav-logo"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-sm shadow-xs">
            E
          </div>
          {isDark && (
            <span className="font-sans text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
              Extensio<span className="text-purple-500">.ai</span>
            </span>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          <button
            onClick={() => setView("templates")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "templates"
              ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
              : "text-zinc-600 dark:text-zinc-400"
              }`}
            id="nav-templates"
          >
            Templates
          </button>
          <button
            onClick={() => setView("gallery")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "gallery"
              ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
              : "text-zinc-600 dark:text-zinc-400"
              }`}
            id="nav-gallery"
          >
            Community
          </button>

          {user && (
            <>
              <button
                onClick={() => setView("generate")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "generate"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 dark:text-zinc-400"
                  }`}
                id="nav-generate"
              >
                Generate
              </button>
              <button
                onClick={() => setView("dashboard")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "dashboard"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 dark:text-zinc-400"
                  }`}
                id="nav-dashboard"
              >
                Dashboard
              </button>
            </>
          )}
        </nav>

        {/* Right Section Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-zinc-600 dark:text-zinc-400 transition-all"
            aria-label="Toggle Theme"
            id="theme-toggle-btn"
          >
            {isDark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              {/* User Email Pill */}
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <span>{user.email}</span>
              </div>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="group flex items-center gap-1.5 rounded-lg border border-red-200/70 bg-red-50/60 px-3 py-1.5 text-xs font-semibold text-red-600 transition-all duration-200 hover:border-red-400/60 hover:bg-red-100/80 hover:shadow-sm hover:shadow-red-500/10 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400 dark:hover:border-red-700/60 dark:hover:bg-red-950/60"
                id="logout-btn"
                title="Sign out"
              >
                {/* Power-off icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18.364 5.636a9 9 0 1 1-12.728 0" />
                  <line x1="12" y1="2" x2="12" y2="12" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView("login")}
                className="px-3.5 py-1.5 text-sm font-semibold text-zinc-700 dark:text-zinc-300"
                id="login-nav-btn"
              >
                Login
              </button>
              <button
                onClick={() => setView("signup")}
                className="rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/10"
                id="signup-nav-btn"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Hamburger menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden rounded-lg p-2 text-zinc-600 dark:text-zinc-400 transition-all text-xs font-bold"
            id="mobile-hamburger-btn"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? "[Close]" : "[Menu]"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Drop */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-100 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 md:hidden animate-fade-in space-y-2.5">
          <button
            onClick={() => {
              setView("templates");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${currentView === "templates"
              ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
              : "text-zinc-600 dark:text-zinc-400"
              }`}
          >
            Templates
          </button>
          <button
            onClick={() => {
              setView("gallery");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${currentView === "gallery"
              ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
              : "text-zinc-600 dark:text-zinc-400"
              }`}
          >
            Community
          </button>

          {user ? (
            <>
              <button
                onClick={() => {
                  setView("generate");
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${currentView === "generate"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 dark:text-zinc-400"
                  }`}
              >
                Generate
              </button>
              <button
                onClick={() => {
                  setView("dashboard");
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${currentView === "dashboard"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 dark:text-zinc-400"
                  }`}
              >
                Dashboard
              </button>

              {/* Mobile Profile Pill */}
              <div className="flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-3 text-xs text-zinc-700 dark:text-zinc-300">
                <span className="truncate font-semibold">{user.email}</span>
              </div>

              {/* Mobile Logout Button */}
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="group flex w-full items-center justify-center gap-2 rounded-xl border border-red-200/70 bg-red-50/60 py-2.5 text-xs font-bold text-red-600 transition-all duration-200 hover:bg-red-100/80 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/60"
                id="mobile-logout-btn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18.364 5.636a9 9 0 1 1-12.728 0" />
                  <line x1="12" y1="2" x2="12" y2="12" />
                </svg>
                Sign Out
              </button>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1.5">
              <button
                onClick={() => {
                  setView("login");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2 rounded-xl text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setView("signup");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
