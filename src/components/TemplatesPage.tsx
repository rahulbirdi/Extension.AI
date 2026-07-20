import React, { useState } from "react";
import { TEMPLATES } from "../data/templates";
import { TemplateItem } from "../types";

interface TemplatesPageProps {
  onUseTemplate: (template: TemplateItem) => void;
}

const CATEGORIES = [
  { id: "All", label: "All Templates" },
  { id: "Productivity", label: "Productivity" },
  { id: "Privacy & Security", label: "Privacy & Security" },
  { id: "Developer Tools", label: "Developer Tools" },
  { id: "Social & Media", label: "Social & Media" },
  { id: "Fun & Games", label: "Fun & Games" },
  { id: "Automation", label: "Automation" },
];

export default function TemplatesPage({ onUseTemplate }: TemplatesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Get Difficulty Badge Colors
  const getDifficultyColors = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50";
      case "Intermediate":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50";
      case "Advanced":
        return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/50";
      default:
        return "bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-950/40 dark:text-zinc-400 dark:border-zinc-900/50";
    }
  };

  // Filter templates
  const filteredTemplates = TEMPLATES.filter((tpl) => {
    const matchesSearch =
      tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || tpl.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 transition-colors">
      {/* Header text */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Extension <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-400">Templates</span>
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          Kickstart your workflow. Pick an extension template for instant, professional AI-driven generation.
        </p>
      </div>

      {/* Search Input */}
      <div className="mt-6 sm:mt-8 relative max-w-2xl">
        <input
          type="text"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full rounded-xl border border-zinc-200 bg-white py-3 px-4 text-xs sm:text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-emerald-500 shadow-xs transition-colors"
          id="template-search-input"
        />
      </div>

      {/* Category filters (Touch-friendly horizontal scrolling list) */}
      <div className="mt-6 flex flex-row gap-1.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none whitespace-nowrap">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-block rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-150 ${
                isActive
                  ? "bg-emerald-600 border-purple-600 text-white shadow-xs dark:bg-emerald-600 dark:border-purple-600"
                  : "bg-white border-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400"
              }`}
              id={`cat-pill-${cat.id.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Result Counter */}
      <div className="mt-6 flex items-center justify-between">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
          {filteredTemplates.length} {filteredTemplates.length === 1 ? "template" : "templates"} found
        </span>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-200"
              id={`template-card-${tpl.id}`}
            >
              <div>
                {/* Header: Title + Difficulty */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white line-clamp-1">
                    {tpl.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[9px] font-bold shrink-0 ${getDifficultyColors(
                      tpl.difficulty
                    )}`}
                  >
                    {tpl.difficulty}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              {/* Card Footer actions */}
              <div className="mt-5 flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                  {tpl.category}
                </span>
                <button
                  onClick={() => onUseTemplate(tpl)}
                  className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-xs"
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 text-center py-12 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white">No templates found</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            Try adjusting your search queries or selecting a different category filter pill.
          </p>
        </div>
      )}
    </div>
  );
}
