"use client";

import React from "react";
import { FileCode, X, Eye, Code } from "lucide-react";
import { cn } from "@/lib/utils";
import { FILE_CONTENTS as FileContent } from "@/lib/portfolio-data";

interface VscodeTabBarProps {
  openTabs: string[];
  activeFile: string;
  previewMode: boolean;
  onSelectTab: (fileName: string) => void;
  onCloseTab: (fileName: string, e: React.MouseEvent) => void;
  onTogglePreview: () => void;
}

export function VscodeTabBar({
  openTabs,
  activeFile,
  previewMode,
  onSelectTab,
  onCloseTab,
  onTogglePreview,
}: VscodeTabBarProps) {
  return (
    <div className="flex items-center justify-between h-[36px] bg-[#161B22] border-b border-[#21262D] overflow-x-auto select-none shrink-0 scrollbar-none">
      <div className="flex h-full">
        {openTabs.map((tabName) => {
          const isActive = activeFile === tabName;
          const file = FileContent[tabName];

          const getIconColor = (icon: string) => {
            if (icon === "json") return "text-yellow-500";
            if (icon === "css") return "text-teal-400";
            if (icon === "typescript") return "text-blue-500";
            return "text-sky-400";
          };

          return (
            <div
              key={tabName}
              onClick={() => onSelectTab(tabName)}
              className={cn(
                "group flex items-center gap-2 px-4 h-full border-r border-[#21262D] text-xs cursor-pointer transition-all",
                isActive
                  ? "bg-[#0E1116] text-white font-semibold border-t-2 border-t-[#0098FF]"
                  : "bg-[#161B22]/60 text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]"
              )}
            >
              <FileCode
                className={cn(
                  "w-3.5 h-3.5 shrink-0",
                  file ? getIconColor(file.icon) : "text-sky-400"
                )}
              />
              <span className="font-mono">{tabName}</span>
              <button
                onClick={(e) => onCloseTab(tabName, e)}
                className="p-0.5 rounded hover:bg-[#21262D] text-[#8B949E] group-hover:opacity-100 opacity-0 md:opacity-30 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>

      {openTabs.length > 0 && (
        <div className="flex items-center gap-3 px-3">
          <button
            onClick={onTogglePreview}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 text-xs rounded transition-all",
              previewMode
                ? "bg-[#0098FF] text-white"
                : "bg-[#21262D] text-[#8B949E] hover:text-white"
            )}
            title={previewMode ? "Buka Tampilan Kode Mentah" : "Tampilkan Hasil Preview"}
          >
            {previewMode ? (
              <>
                <Code className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Show Code</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Show Preview</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
