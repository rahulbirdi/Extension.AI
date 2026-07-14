import React, { useState } from "react";
import * as Icons from "lucide-react";
import { TEMPLATES } from "../data/templates";
import { TemplateItem } from "../types";

interface TemplatesPageProps {
  onUseTemplate: (template: TemplateItem) => void;
}

const CATEGORIES = [
  { id: "All", label: "All Templates", iconName: "Layers" },
  { id: "Productivity", label: "Productivity", iconName: "Briefcase" },
  { id: "Privacy & Security", label: "Privacy & Security", iconName: "Shield" },
  { id: "Developer Tools", label: "Developer Tools", iconName: "Code" },
  { id: "Social & Media", label: "Social & Media", iconName: "Youtube" },
  { id: "Fun & Games", label: "Fun & Games", iconName: "Gamepad2" },
  { id: "Automation", label: "Automation", iconName: "Zap" },
];

export default function TemplatesPage({ onUseTemplate }: TemplatesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Dynamic Lucide Icon Renderer
  const renderIcon = (name: string, className: string = "h-5 w-5") => {
    const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
    return <IconComponent className={className} />;
  };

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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 transition-colors">
      {/* Header text */}
      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Extension <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-400">Templates</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Kickstart your workflow. Pick an extension template for instant, professional AI-driven generation.
        </p>
      </div>

      {/* Search Input */}
      <div className="mt-8 relative max-w-2xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <Icons.Search className="h-5 w-5 text-zinc-400" />
        </div>
        <input
          type="text"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-purple-500 shadow-sm transition-colors"
          id="template-search-input"
        />
      </div>

      {/* Category filters */}
      <div className="mt-8 flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                isActive
                  ? "bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-500/10 dark:bg-purple-600 dark:border-purple-600"
                  : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-850"
              }`}
              id={`cat-pill-${cat.id.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {renderIcon(cat.iconName, "h-3.5 w-3.5")}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Result Counter */}
      <div className="mt-8 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          {filteredTemplates.length} {filteredTemplates.length === 1 ? "template" : "templates"} found
        </span>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-200 hover:scale-[1.01] hover:border-purple-500/30 hover:shadow-lg dark:hover:border-purple-500/20"
              id={`template-card-${tpl.id}`}
            >
              <div>
                {/* Header: Icon + Difficulty */}
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400">
                    {renderIcon(tpl.iconName, "h-5.5 w-5.5")}
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${getDifficultyColors(
                      tpl.difficulty
                    )}`}
                  >
                    {tpl.difficulty}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-5 text-base font-bold text-zinc-950 dark:text-white">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {tpl.description}
                </p>
              </div>

              {/* Card Footer actions */}
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-purple-600 dark:text-purple-400">
                  {tpl.category}
                </span>
                <button
                  onClick={() => onUseTemplate(tpl)}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-indigo-500/10 hover:from-purple-500 hover:to-indigo-500 cursor-pointer"
                >
                  Use template <Icons.ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
          <Icons.Inbox className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700" />
          <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-white">No templates found</h3>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            Try adjusting your search queries or selecting a different category filter pill.
          </p>
        </div>
      )}
    </div>
  );
}
