import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import AuthPages from "./components/AuthPages";
import TemplatesPage from "./components/TemplatesPage";
import CommunityPage from "./components/CommunityPage";
import DashboardPage from "./components/DashboardPage";
import GeneratePage from "./components/GeneratePage";
import { User, ExtensionProject, TemplateItem } from "./types";
import JSZip from "jszip";

export default function App() {
  // Navigation Routing State
  const [currentView, setView] = useState<string>("landing");

  // User Auth State (persistent)
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("ext_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Theme state (persistent)
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // User Extensions projects (persistent)
  const [myExtensions, setMyExtensions] = useState<ExtensionProject[]>(() => {
    const saved = localStorage.getItem("ext_projects");
    if (saved) {
      try {
        const projs = JSON.parse(saved);
        if (Array.isArray(projs)) {
          return projs.map((proj: any) => {
            if (proj && Array.isArray(proj.files)) {
              const seen = new Set<string>();
              proj.files = proj.files.filter((file: any) => {
                if (!file.path) return false;
                if (seen.has(file.path)) return false;
                seen.add(file.path);
                return true;
              });
            }
            return proj;
          });
        }
        return [];
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Current active extension in builder
  const [currentProject, setCurrentProject] = useState<ExtensionProject | null>(() => {
    const saved = localStorage.getItem("ext_current_project");
    if (saved) {
      try {
        const proj = JSON.parse(saved);
        if (proj && Array.isArray(proj.files)) {
          const seen = new Set<string>();
          proj.files = proj.files.filter((file: any) => {
            if (!file.path) return false;
            if (seen.has(file.path)) return false;
            seen.add(file.path);
            return true;
          });
        }
        return proj;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Synchronize Theme Class on HTML Document
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Synchronize LocalStorage with State Updates
  useEffect(() => {
    if (user) {
      localStorage.setItem("ext_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("ext_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("ext_projects", JSON.stringify(myExtensions));
  }, [myExtensions]);

  useEffect(() => {
    if (currentProject) {
      localStorage.setItem("ext_current_project", JSON.stringify(currentProject));
    } else {
      localStorage.removeItem("ext_current_project");
    }
  }, [currentProject]);

  // Auth Operations
  const handleAuthSuccess = (newUser: User) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentProject(null);
    setView("landing");
  };

  // Theme Toggle Operation
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Use Template Trigger
  const handleUseTemplate = (tpl: TemplateItem) => {
    // If not logged in, take to signup, then pre-fill
    if (!user) {
      alert("Please sign up or log in first to generate and customize this template!");
      setView("signup");
      return;
    }

    // Set project in workspace to null to prepare generator with seed
    setCurrentProject(null);
    setView("generate");

    // Pre-fill prompt seed directly in DOM
    setTimeout(() => {
      const textarea = document.getElementById("main-prompt-input") as HTMLTextAreaElement;
      if (textarea) {
        textarea.value = tpl.promptSeed;
        // Trigger synthetic react update
        const event = new Event("input", { bubbles: true });
        textarea.dispatchEvent(event);
      }
    }, 100);
  };

  // Fork / Clone Community Extension
  const handleCloneExtension = (ext: ExtensionProject) => {
    if (!user) {
      alert("Please create an account or sign in to clone community extensions into your workspace!");
      setView("signup");
      return;
    }

    const cloned: ExtensionProject = {
      ...ext,
      id: "proj-" + Date.now(),
      created: new Date().toLocaleDateString(),
      likes: 0,
      clones: ext.clones + 1,
      published: false,
      revisions: [
        {
          id: "rev-1",
          timestamp: new Date().toLocaleTimeString(),
          prompt: `Cloned from community: "${ext.name}"`,
          files: ext.files,
          name: ext.name,
          description: ext.description,
        },
      ],
    };

    setMyExtensions((prev) => [cloned, ...prev]);
    setCurrentProject(cloned);
    setView("generate");
    alert(`Successfully cloned "${ext.name}" into your dashboard. You can now edit and iterate it!`);
  };

  // Save/Update Extension Project in Local List
  const handleSaveProject = (updatedProj: ExtensionProject) => {
    setMyExtensions((prev) => {
      const exists = prev.some((p) => p.id === updatedProj.id);
      if (exists) {
        return prev.map((p) => (p.id === updatedProj.id ? updatedProj : p));
      } else {
        return [updatedProj, ...prev];
      }
    });
  };

  // Delete Extension Project
  const handleDeleteProject = (id: string) => {
    if (window.confirm("Are you sure you want to delete this extension project permanently? This cannot be undone.")) {
      setMyExtensions((prev) => prev.filter((p) => p.id !== id));
      if (currentProject && currentProject.id === id) {
        setCurrentProject(null);
      }
    }
  };

  // Direct ZIP download from dashboard
  const handleDownloadProject = async (project: ExtensionProject) => {
    try {
      const zip = new JSZip();
      project.files.forEach((file) => {
        zip.file(file.path, file.content);
      });

      const blobContent = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blobContent);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-packaged.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to build ZIP archive.");
    }
  };

  // Publish extension to gallery
  const handlePublishProject = (project: ExtensionProject) => {
    const updated = { ...project, published: true };
    handleSaveProject(updated);
    setCurrentProject(updated);
  };

  // Extract custom user-published projects to display in Community page
  const userPublishedProjects = myExtensions.filter((p) => p.published);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#0a0a0f] dark:text-zinc-100 transition-colors duration-150">
      {/* Global Header */}
      <Header
        currentView={currentView}
        setView={setView}
        user={user}
        logout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Pages Content Routing */}
      <main className="pb-16 text-zinc-800 dark:text-zinc-100">
        {currentView === "landing" && (
          <LandingPage setView={setView} user={user} />
        )}

        {(currentView === "login" || currentView === "signup") && (
          <AuthPages
            initialMode={currentView === "login" ? "login" : "signup"}
            onAuthSuccess={handleAuthSuccess}
            setView={setView}
          />
        )}

        {currentView === "templates" && (
          <TemplatesPage onUseTemplate={handleUseTemplate} />
        )}

        {currentView === "gallery" && (
          <CommunityPage
            onClone={handleCloneExtension}
            publishedExtensions={userPublishedProjects}
          />
        )}

        {currentView === "dashboard" && (
          <DashboardPage
            extensions={myExtensions}
            setView={setView}
            onSelectProject={(proj) => {
              setCurrentProject(proj);
              setView("generate");
            }}
            onDeleteProject={handleDeleteProject}
            onDownloadProject={handleDownloadProject}
            tier={user?.tier || "Free Builder"}
          />
        )}

        {currentView === "generate" && (
          <GeneratePage
            currentProject={currentProject}
            setCurrentProject={setCurrentProject}
            onSaveProject={handleSaveProject}
            onPublishProject={handlePublishProject}
          />
        )}
      </main>

      {/* Styled Footer */}
      <footer className="border-t border-zinc-200/50 bg-white py-8 text-center text-xs text-zinc-400 dark:border-zinc-800/50 dark:bg-zinc-950 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-semibold text-zinc-500 dark:text-zinc-400">
            © 2026 Extensio.ai — AI Chrome Extension Generator. Build, preview, test, and pack chrome add-ons with words.
          </p>
          <div className="mt-3 flex justify-center gap-4 text-[11px] font-medium text-zinc-500 dark:text-zinc-500">
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Terms of Service info panel placeholder."); }} className="">Terms of Service</a>
            <span>•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Privacy Policy info panel placeholder."); }} className="">Privacy Policy</a>
            <span>•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Documentation center placeholder."); }} className="">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
