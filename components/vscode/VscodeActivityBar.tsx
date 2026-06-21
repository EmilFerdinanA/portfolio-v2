"use client";

import React from "react";
import {
  Files,
  Search,
  Mail,
  User,
  Settings,
} from "lucide-react";

interface VscodeActivityBarProps {
  activeView: "explorer" | "search" | null;
  explorerOpen: boolean;
  onToggleExplorer: () => void;
  onSetSearch: () => void;
  onOpenContact: () => void;
}

export function VscodeActivityBar({
  activeView,
  explorerOpen,
  onToggleExplorer,
  onSetSearch,
  onOpenContact,
}: VscodeActivityBarProps) {
  return (
    <aside className="w-[48px] bg-[#0D1117] border-r border-[#21262D] flex flex-col justify-between items-center py-2 shrink-0 select-none">
      <div className="flex flex-col gap-1 w-full">
        <button
          onClick={onToggleExplorer}
          className={`relative flex items-center justify-center w-full h-[48px] text-[#8B949E] hover:text-white transition-colors ${
            activeView === "explorer" && explorerOpen ? "text-[#0098FF]" : ""
          }`}
          title="Explorer"
        >
          {activeView === "explorer" && explorerOpen && (
            <div className="absolute left-0 w-[2px] h-3/5 bg-[#0098FF]" />
          )}
          <Files className="w-[22px] h-[22px]" />
        </button>

        <button
          onClick={onSetSearch}
          className={`relative flex items-center justify-center w-full h-[48px] text-[#8B949E] hover:text-white transition-colors ${
            activeView === "search" && explorerOpen ? "text-[#0098FF]" : ""
          }`}
          title="Cari Kode"
        >
          {activeView === "search" && explorerOpen && (
            <div className="absolute left-0 w-[2px] h-3/5 bg-[#0098FF]" />
          )}
          <Search className="w-[22px] h-[22px]" />
        </button>

        <button
          onClick={onOpenContact}
          className="relative flex items-center justify-center w-full h-[48px] text-[#8B949E] hover:text-white transition-colors"
          title="Hubungi Emil"
        >
          <Mail className="w-[22px] h-[22px]" />
        </button>
      </div>

      <div className="flex flex-col gap-2 w-full items-center">
        <div className="text-[#8B949E] p-1.5 hover:text-white cursor-pointer transition-colors">
          <User className="w-[20px] h-[20px]" />
        </div>
        <div className="text-[#8B949E] p-1.5 hover:text-white cursor-pointer transition-colors">
          <Settings className="w-[20px] h-[20px]" />
        </div>
      </div>
    </aside>
  );
}
