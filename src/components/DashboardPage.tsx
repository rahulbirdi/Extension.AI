import React, { useState } from "react";
import { Code, Sparkles, Star, Search, Download, Zap, Trash2, Plus, Inbox, FileText, Calendar } from "lucide-react";
import { ExtensionProject } from "../types";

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
            My <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-400">Extensions</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Monitor, edit, test, and package all your AI-crafted web tools.
          </p>
        </div>
        <button
          onClick={() => setView("generate")}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-102 self-start sm:self-center cursor-pointer"
          id="dashboard-new-ext-btn"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Extension</span>
        </button>
      </div>

      {/* 3 Stat Cards Row */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {/* Stat 1: Total Extensions */}
        <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400">
            <Code className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">{totalExtensions}</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Total Extensions</div>
          </div>
        </div>

        {/* Stat 2: Total Files */}
        <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">{totalFiles}</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Files Generated</div>
          </div>
        </div>

        {/* Stat 3: Dev status */}
        <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/40 backdrop-blur-sm shadow-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
            <Star className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">{tier}</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Developer Tier</div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-10 relative max-w-2xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <Search className="h-5 w-5 text-zinc-400" />
        </div>
        <input
          type="text"
          placeholder="Search your generated extensions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-purple-500 shadow-sm transition-colors"
          id="dashboard-search-input"
        />
      </div>

      {/* Main Content Area: Populated Grid vs. Empty State */}
      {extensions.length > 0 ? (
        filteredExtensions.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExtensions.map((ext) => (
              <div
                key={ext.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800/85 dark:bg-zinc-900/40 backdrop-blur-sm transition-all duration-150 hover:scale-[1.01] hover:border-purple-500/20 hover:shadow-md"
                id={`dashboard-project-card-${ext.id}`}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 font-bold">
                      <Code className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1">
                        {ext.name}
                      </h3>
                      {/* Date */}
                      <span className="flex items-center gap-1 mt-0.5 text-[10px] text-zinc-400">
                        <Calendar className="h-3 w-3" />
                        <span>{ext.created}</span>
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {ext.description || "No description provided."}
                  </p>

                  {/* Badges row */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <FileText className="h-3 w-3" />
                      <span>{ext.files.length} files</span>
                    </span>
                    {ext.published && (
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                        Community Published
                      </span>
                    )}
                  </div>
                </div>

                {/* Buttons Action Row */}
                <div className="mt-6 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800/50 pt-4">
                  <div className="flex items-center gap-1.5">
                    {/* Iterate */}
                    <button
                      onClick={() => onSelectProject(ext)}
                      className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                      title="Iterate Code Workspace"
                    >
                      <Zap className="h-3.5 w-3.5 text-purple-500" />
                      <span>Iterate</span>
                    </button>

                    {/* Download ZIP */}
                    <button
                      onClick={() => onDownloadProject(ext)}
                      className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:from-purple-500 hover:to-indigo-500 transition-colors cursor-pointer"
                      title="Download Packaged .ZIP"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>ZIP</span>
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => onDeleteProject(ext.id)}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 transition-colors cursor-pointer"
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
            <Search className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700" />
            <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-white">No search results</h3>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              No matching extensions found for your query. Try writing another name!
            </p>
          </div>
        )
      ) : (
        /* Entire Dashboard is empty - matching empty state spec */
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200/80 bg-white p-12 text-center dark:border-zinc-800/80 dark:bg-zinc-900/20 backdrop-blur-sm">
          <Inbox className="h-16 w-16 text-zinc-300 dark:text-zinc-700 animate-bounce" />
          <h2 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">
            No extensions yet — go build your first one!
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-xs text-zinc-500 dark:text-zinc-400">
            Write down a simple idea or use one of our templates to generate fully packaged extensions in under 60 seconds!
          </p>
          <button
            onClick={() => setView("generate")}
            className="mt-8 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-102 cursor-pointer"
            id="dashboard-create-first"
          >
            Create Your First Extension
          </button>
        </div>
      )}
    </div>
  );
}
