import React, { useState } from "react";
import { Search, Heart, Copy, Code, Sparkles, FolderSync, Info } from "lucide-react";
import { GALLERY_EXTENSIONS } from "../data/gallery";
import { ExtensionProject } from "../types";

interface CommunityPageProps {
  onClone: (ext: ExtensionProject) => void;
  publishedExtensions: ExtensionProject[];
}

export default function CommunityPage({ onClone, publishedExtensions }: CommunityPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [clonedIds, setClonedIds] = useState<string[]>([]);

  // Merge static extensions with user-published extensions
  const allExtensions = [...publishedExtensions, ...GALLERY_EXTENSIONS];

  // Filter extensions based on search query
  const filteredExtensions = allExtensions.filter((ext) => {
    return (
      ext.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ext.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((item) => item !== id));
    } else {
      setLikedIds([...likedIds, id]);
    }
  };

  const handleCloneClick = (ext: ExtensionProject, e: React.MouseEvent) => {
    e.stopPropagation();
    setClonedIds([...clonedIds, ext.id]);
    onClone(ext);
  };

  // Pre-configured linear-gradients to simulate colorful cover thumbnails
  const GRADIENTS = [
    "from-purple-600 via-pink-600 to-red-500",
    "from-blue-600 via-cyan-500 to-indigo-500",
    "from-emerald-500 via-teal-600 to-indigo-600",
    "from-orange-500 via-amber-500 to-yellow-400",
    "from-fuchsia-600 via-purple-600 to-violet-600",
    "from-rose-500 via-pink-500 to-indigo-500",
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 transition-colors">
      {/* Header section */}
      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Community <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">Gallery</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Discover, upvote, and clone working browser extensions built by creators across the globe!
        </p>
      </div>

      {/* Info notification */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 text-xs font-semibold text-indigo-700 dark:border-indigo-950/40 dark:bg-indigo-950/20 dark:text-indigo-400">
        <Info className="h-4.5 w-4.5 shrink-0" />
        <span>Each template in this gallery is packed with real Manifest V3 source code. Clicking <b>Clone</b> copies the entire workspace directly into your developer dashboard so you can edit and test it!</span>
      </div>

      {/* Search Bar */}
      <div className="mt-8 relative max-w-2xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <Search className="h-5 w-5 text-zinc-400" />
        </div>
        <input
          type="text"
          placeholder="Search extensions or prompts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full rounded-2xl border border-zinc-200 bg-white py-3.5 pl-11 pr-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-purple-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-purple-500 shadow-sm transition-colors"
          id="gallery-search-input"
        />
      </div>

      {/* Gallery Cards Grid */}
      {filteredExtensions.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExtensions.map((ext, idx) => {
            const hasLiked = likedIds.includes(ext.id);
            const displayLikes = ext.likes + (hasLiked ? 1 : 0);
            const gradientClass = GRADIENTS[idx % GRADIENTS.length];

            return (
              <div
                key={ext.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/40 transition-all duration-200 hover:scale-[1.01] hover:shadow-lg hover:border-purple-500/35"
                id={`gallery-card-${ext.id}`}
              >
                <div>
                  {/* cover thumbnail */}
                  <div className={`relative h-32 w-full bg-gradient-to-r ${gradientClass} flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors" />
                    <Sparkles className="h-10 w-10 text-white/50 group-hover:scale-110 transition-transform duration-300" />
                    
                    {/* Tiny stats floating on thumbnail */}
                    <span className="absolute top-3 right-3 text-[10px] font-bold bg-black/40 text-white px-2 py-0.5 rounded-full backdrop-blur-xs">
                      Manifest V3
                    </span>
                  </div>

                  {/* Overlapping Extension Icon */}
                  <div className="relative px-6 pb-4">
                    <div className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800/60 text-white shadow-md">
                      <Code className="h-6 w-6 text-purple-400" />
                    </div>

                    {/* Content text */}
                    <div className="pt-9">
                      <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1">
                        {ext.name}
                      </h3>
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                        {ext.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-100 dark:border-zinc-800/50 bg-zinc-50/40 dark:bg-zinc-950/10">
                  {/* Likes button */}
                  <button
                    onClick={(e) => handleLike(ext.id, e)}
                    className={`flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
                      hasLiked
                        ? "text-red-500"
                        : "text-zinc-500 hover:text-red-500 dark:text-zinc-400"
                    }`}
                    id={`like-btn-${ext.id}`}
                  >
                    <Heart className={`h-4 w-4 ${hasLiked ? "fill-red-500" : ""}`} />
                    <span>{displayLikes}</span>
                  </button>

                  {/* Clone button */}
                  <button
                    onClick={(e) => handleCloneClick(ext, e)}
                    className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-indigo-500/10 hover:from-purple-500 hover:to-indigo-500 cursor-pointer"
                    id={`clone-btn-${ext.id}`}
                  >
                    <Copy className="h-3 w-3" />
                    <span>Clone ({ext.clones})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
          <FolderSync className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700 animate-pulse" />
          <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-white">No items found</h3>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            We couldn't find any community-published extensions matching your query. Try writing another term!
          </p>
        </div>
      )}
    </div>
  );
}
