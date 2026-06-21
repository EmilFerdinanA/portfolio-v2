"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { FILE_CONTENTS as fileMap } from "@/lib/portfolio-data";
import {
  ChevronRight,
  ChevronDown,
  FileCode,
  Folder,
  X,
} from "lucide-react";

interface VscodeSidebarProps {
  activeView: "explorer" | "search" | null;
  isOpen: boolean;
  activeFile: string;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  onOpenFile: (fileName: string) => void;
  onClearSearch: () => void;
}

export function VscodeSidebar({
  activeView,
  isOpen,
  activeFile,
  searchQuery,
  setSearchQuery,
  onOpenFile,
  onClearSearch,
}: VscodeSidebarProps) {
  if (!isOpen || !activeView) return null;

  const filteredFiles = Object.keys(fileMap).filter((key) =>
    key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fileMap[key].raw.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getIconColor = (icon: string) => {
    if (icon === "json") return "text-yellow-500";
    if (icon === "css") return "text-teal-400";
    if (icon === "typescript") return "text-blue-500";
    return "text-sky-400";
  };

  return (
    <aside className="w-[240px] bg-[#161B22] border-r border-[#21262D] flex flex-col shrink-0 overflow-y-auto select-none">
      <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold tracking-wider text-[#8B949E] uppercase select-none">
        <span>{activeView === "explorer" ? "Explorer" : "Cari di Project"}</span>
      </div>

      {activeView === "explorer" ? (
        <div className="flex flex-col w-full text-xs">
          <div className="flex items-center gap-1 px-2 py-1.5 font-bold text-[#E6EDF3] bg-[#0E1116]/30">
            <ChevronDown className="w-4 h-4 text-[#8B949E]" />
            <span className="truncate">PORTFOLIO-EMIL</span>
          </div>

          <div className="flex flex-col w-full pl-2">
            <div className="flex items-center gap-1.5 px-3 py-1 text-[#8B949E] font-medium">
              <ChevronDown className="w-3.5 h-3.5" />
              <Folder className="w-3.5 h-3.5 text-sky-400 fill-sky-400/20" />
              <span>src</span>
            </div>

            <div className="flex flex-col pl-4">
              {Object.keys(fileMap).map((fileName) => {
                const file = fileMap[fileName];
                const isActive = activeFile === fileName;

                return (
                  <button
                    key={fileName}
                    onClick={() => onOpenFile(fileName)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 text-left w-full border-l-2 transition-all",
                      isActive
                        ? "bg-[#21262D] text-white border-[#0098FF]"
                        : "border-transparent text-[#8B949E] hover:bg-[#21262D]/50 hover:text-[#E6EDF3]"
                    )}
                  >
                    <FileCode
                      className={cn(
                        "w-4 h-4 shrink-0",
                        getIconColor(file.icon)
                      )}
                    />
                    <span className="truncate font-mono">{file.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col px-3 py-2 w-full gap-3 text-xs">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari file atau teks..."
              autoFocus
              className="w-full bg-[#0E1116] text-[#E6EDF3] border border-[#21262D] rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0098FF] placeholder:text-[#8B949E]"
            />
            {searchQuery && (
              <button
                onClick={onClearSearch}
                className="absolute right-2 top-2 text-[#8B949E] hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="text-[#8B949E] text-[11px]">
            {searchQuery ? (
              <div>Ditemukan {filteredFiles.length} berkas yang cocok:</div>
            ) : (
              <div>Ketik kata kunci untuk menyaring berkas proyek.</div>
            )}
          </div>

          <div className="flex flex-col gap-1">
            {filteredFiles.map((fileName) => (
              <button
                key={fileName}
                onClick={() => {
                  onOpenFile(fileName);
                  onClearSearch();
                }}
                className="flex items-center justify-between p-2 rounded bg-[#0E1116] border border-[#21262D] hover:border-[#8B949E] text-left text-xs text-[#E6EDF3]"
              >
                <span className="truncate font-mono">{fileName}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
