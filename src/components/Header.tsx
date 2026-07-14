import React, { useState } from "react";
import { Code, Sun, Moon, LogOut, User as UserIcon, Menu, X } from "lucide-react";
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (view: string) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80 transition-colors">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div
          className="flex cursor-pointer items-center gap-2 sm:gap-2.5 transition-transform hover:scale-102"
          onClick={() => navigate("landing")}
          id="nav-logo"
        >
          <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-md shadow-indigo-500/20">
            <Code className="h-4 w-4 sm:h-5.5 sm:w-5.5 text-white" />
          </div>
          <span className="font-sans text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Extensio<span className="text-purple-500">.ai</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          <button
            onClick={() => navigate("templates")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentView === "templates"
                ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            }`}
            id="nav-templates"
          >
            Templates
          </button>
          <button
            onClick={() => navigate("gallery")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentView === "gallery"
                ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            }`}
            id="nav-gallery"
          >
            Community
          </button>

          {user && (
            <>
              <button
                onClick={() => navigate("generate")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentView === "generate"
                    ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                }`}
                id="nav-generate"
              >
                ✨ Generate
              </button>
              <button
                onClick={() => navigate("dashboard")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentView === "dashboard"
                    ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                }`}
                id="nav-dashboard"
              >
                Dashboard
              </button>
            </>
          )}
        </nav>

        {/* Right Section Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-1.5 sm:p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 transition-all"
            aria-label="Toggle Theme"
            id="theme-toggle-btn"
          >
            {isDark ? <Sun className="h-4 w-4 sm:h-5 sm:w-5" /> : <Moon className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-3">
              {/* User Email Pill */}
              <div className="hidden lg:flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <UserIcon className="h-3.5 w-3.5 text-purple-500" />
                <span>{user.email}</span>
                <span className="rounded bg-purple-100 px-1 py-0.5 text-[9px] font-bold text-purple-700 dark:bg-purple-900/60 dark:text-purple-400">
                  {user.tier}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-lg border border-red-200/60 bg-red-50/50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 dark:border-red-950/50 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50 transition-all cursor-pointer"
                id="logout-btn"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => navigate("signup")}
                className="px-3.5 py-1.5 text-sm font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                id="login-nav-btn"
              >
                Login
              </button>
              <button
                onClick={() => navigate("signup")}
                className="rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-1.5 text-sm font-semibold text-white hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-indigo-500/10 cursor-pointer"
                id="signup-nav-btn"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg p-1.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 transition-all"
            aria-label="Toggle mobile menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 animate-slideDown">
          <nav className="flex flex-col px-4 py-3 gap-1">
            <button
              onClick={() => navigate("templates")}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                currentView === "templates"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              Templates
            </button>
            <button
              onClick={() => navigate("gallery")}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                currentView === "gallery"
                  ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              Community
            </button>

            {user && (
              <>
                <button
                  onClick={() => navigate("generate")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    currentView === "generate"
                      ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  ✨ Generate
                </button>
                <button
                  onClick={() => navigate("dashboard")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    currentView === "dashboard"
                      ? "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  Dashboard
                </button>
              </>
            )}

            {/* Divider */}
            <div className="my-2 border-t border-zinc-200 dark:border-zinc-800" />

            {user ? (
              <>
                <div className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <UserIcon className="h-3.5 w-3.5 text-purple-500" />
                  <span>{user.email}</span>
                  <span className="rounded bg-purple-100 px-1 py-0.5 text-[9px] font-bold text-purple-700 dark:bg-purple-900/60 dark:text-purple-400">
                    {user.tier}
                  </span>
                </div>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30 transition-all"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 px-2 py-1">
                <button
                  onClick={() => navigate("signup")}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md cursor-pointer"
                >
                  Sign Up
                </button>
                <button
                  onClick={() => navigate("signup")}
                  className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 cursor-pointer"
                >
                  Login
                </button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
