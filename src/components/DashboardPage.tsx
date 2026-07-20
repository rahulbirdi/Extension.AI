import React, { useState } from "react";
import { ExtensionProject } from "../types";
import { Download, Zap, Trash2 } from "lucide-react";

interface DashboardPageProps {
  extensions: ExtensionProject[];
  setView: (view: string) => void;
  onSelectProject: (project: ExtensionProject) => void;
  onDeleteProject: (id: string) => void;
  onDownloadProject: (project: ExtensionProject) => void;
  tier: string;
}

export default function DashboardPage({
  extensions,
  setView,
  onSelectProject,
  onDeleteProject,
  onDownloadProject,
  tier,
}: DashboardPageProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate metrics
  const totalExtensions = extensions.length;
  const totalFiles = extensions.reduce((acc, curr) => acc + curr.files.length, 0);

  // Filter project list
  const filteredExtensions = extensions.filter((ext) => {
    return (
      ext.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ext.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 transition-colors">
      {/* Header and New Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            My <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-400">Extensions</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Monitor, edit, test, and package all your AI-crafted web tools.
          </p>
        </div>
        <button
          onClick={() => setView("generate")}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 self-start sm:self-center"
          id="dashboard-new-ext-btn"
        >
          <span>New Extension</span>
        </button>
      </div>

      {/* 3 Stat Cards Row */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Stat 1: Total Extensions */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs transition-all text-center sm:text-left">
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">{totalExtensions}</div>
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Total Extensions</div>
        </div>

        {/* Stat 2: Total Files */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs transition-all text-center sm:text-left">
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">{totalFiles}</div>
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Files Generated</div>
        </div>

        {/* Stat 3: Dev status */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs transition-all text-center sm:text-left">
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">{tier}</div>
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Developer Tier</div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-8 relative max-w-2xl">
        <input
          type="text"
          placeholder="Search your generated extensions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-xs sm:text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-emerald-500 shadow-xs transition-colors"
          id="dashboard-search-input"
        />
      </div>

      {/* Main Content Area: Populated Grid vs. Empty State */}
      {extensions.length > 0 ? (
        filteredExtensions.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExtensions.map((ext) => (
              <div
                key={ext.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800/85 dark:bg-zinc-900/40 backdrop-blur-sm transition-all duration-150"
                id={`dashboard-project-card-${ext.id}`}
              >
                <div>
                  {/* Title & Date */}
                  <div className="flex flex-col">
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white transition-colors line-clamp-1">
                      {ext.name}
                    </h3>
                    <span className="mt-0.5 text-[9px] text-zinc-400 font-medium">
                      Created on {ext.created}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {ext.description || "No description provided."}
                  </p>

                  {/* Badges row */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-[9px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      {ext.files.length} files
                    </span>
                    {ext.published && (
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                        Community Published
                      </span>
                    )}
                  </div>
                </div>

                {/* Buttons Action Row */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800/50 pt-3.5">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Iterate */}
                    <button
                      onClick={() => onSelectProject(ext)}
                      className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      title="Iterate Code Workspace"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Iterate</span>
                    </button>

                    {/* Download ZIP */}
                    <button
                      onClick={() => onDownloadProject(ext)}
                      className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:shadow-md"
                      title="Download Packaged .ZIP"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Download</span>
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => onDeleteProject(ext.id)}
                    className="rounded-lg p-2 text-zinc-400 transition-colors hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                    title="Delete Extension"
                    id={`delete-btn-${ext.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 text-center py-16 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
            <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-white">No search results</h3>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              No matching extensions found for your query. Try writing another name!
            </p>
          </div>
        )
      ) : (
        /* Entire Dashboard is empty - matching empty state spec */
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200/80 bg-white p-12 text-center dark:border-zinc-800/80 dark:bg-zinc-900/20 backdrop-blur-sm">
          <h2 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">
            No extensions yet — go build your first one!
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-xs text-zinc-500 dark:text-zinc-400">
            Write down a simple idea or use one of our templates to generate fully packaged extensions in under 60 seconds!
          </p>
          <button
            onClick={() => setView("generate")}
            className="mt-8 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20"
            id="dashboard-create-first"
          >
            Create Your First Extension
          </button>
        </div>
      )}
    </div>
  );
}
