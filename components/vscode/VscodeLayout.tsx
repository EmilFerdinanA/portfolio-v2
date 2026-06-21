"use client";

import React, { useState, useCallback } from "react";
import { GitBranch, Heart } from "lucide-react";
import { FILE_CONTENTS } from "@/lib/portfolio-data";
import { usePortfolioTerminal } from "@/hooks/usePortfolioTerminal";
import { VscodeActivityBar } from "@/components/vscode/VscodeActivityBar";
import { VscodeSidebar } from "@/components/vscode/VscodeSidebar";
import { VscodeTerminal } from "@/components/vscode/VscodeTerminal";
import { VscodeEditorPreview } from "@/components/vscode/VscodeEditorPreview";
import { VscodeTabBar } from "@/components/vscode/VscodeTabBar";

export function VscodePortfolio() {
  const [openTabs, setOpenTabs] = useState<string[]>(["welcome.md"]);
  const [activeFile, setActiveFile] = useState("welcome.md");
  const [previewMode, setPreviewMode] = useState(true);
  const [explorerOpen, setExplorerOpen] = useState(true);
  const [activeActivityBar, setActiveActivityBar] = useState<"explorer" | "search" | null>("explorer");
  const [searchQuery, setSearchQuery] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSending, setFormSending] = useState(false);

  const terminal = usePortfolioTerminal({
    onOpenFile: (fileName) => {
      setOpenTabs((prev) => (prev.includes(fileName) ? prev : [...prev, fileName]));
      setActiveFile(fileName);
      setPreviewMode(true);
    },
  });

  const handleOpenFile = useCallback((fileName: string) => {
    setOpenTabs((prev) => (prev.includes(fileName) ? prev : [...prev, fileName]));
    setActiveFile(fileName);
  }, []);

  const handleCloseTab = useCallback((fileName: string) => {
    setOpenTabs((prev) => {
      const remaining = prev.filter((tab) => tab !== fileName);
      setActiveFile(remaining[remaining.length - 1] || "");
      return remaining;
    });
  }, []);

  const handleActivityBarClick = useCallback(
    (view: "explorer" | "search") => {
      if (activeActivityBar === view && explorerOpen) {
        setExplorerOpen((prev) => !prev);
      } else {
        setActiveActivityBar(view);
        setExplorerOpen(true);
      }
    },
    [activeActivityBar, explorerOpen]
  );

  const handleContactChange = useCallback(
    (updates: Partial<{ name: string; email: string; message: string }>) => {
      setContactForm((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const handleContactSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!contactForm.name || !contactForm.email || !contactForm.message) return;
      setFormSending(true);
      setTimeout(() => {
        setFormSending(false);
        setFormSubmitted(true);
        terminal.addLog([
          `\u001b[32m[SYSTEM] Notifikasi pesan masuk dari: ${contactForm.name} (${contactForm.email})\u001b[0m`,
          `Pesan: "${contactForm.message}"`,
        ]);
      }, 1200);
    },
    [contactForm, terminal]
  );

  const handleResetForm = useCallback(() => {
    setContactForm({ name: "", email: "", message: "" });
    setFormSubmitted(false);
  }, []);

  const handleTogglePreview = useCallback(() => setPreviewMode((p) => !p), []);
  const handleOpenContact = useCallback(() => {
    handleOpenFile("contact.md");
    setPreviewMode(true);
  }, [handleOpenFile]);

  return (
    <div className="flex flex-col h-screen w-full bg-[#0E1116] text-[#E6EDF3] font-sans antialiased overflow-hidden select-none">
      <header className="flex items-center justify-between h-[35px] bg-[#161B22] border-b border-[#21262D] px-3 text-xs text-[#8B949E] shrink-0 select-none">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sky-400">Emils VS Code IDE</span>
          <div className="hidden md:flex items-center gap-2 text-[11px]">
            <span>File</span>
            <span>Edit</span>
            <span>Selection</span>
            <span>Go</span>
            <span>Run</span>
            <span>Terminal</span>
            <span>Help</span>
          </div>
        </div>

        <div className="hidden sm:block truncate max-w-[300px] text-[11px] bg-[#0E1116] px-4 py-0.5 rounded border border-[#21262D]">
          {FILE_CONTENTS[activeFile]?.path || "welcome.md"} - Emil Media Portfolio
        </div>

        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>
      </header>

      <div className="flex flex-1 w-full overflow-hidden">
        <VscodeActivityBar
          activeView={activeActivityBar}
          explorerOpen={explorerOpen}
          onToggleExplorer={() => handleActivityBarClick("explorer")}
          onSetSearch={() => handleActivityBarClick("search")}
          onOpenContact={handleOpenContact}
        />

        <VscodeSidebar
          activeView={activeActivityBar}
          isOpen={explorerOpen}
          activeFile={activeFile}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenFile={handleOpenFile}
          onClearSearch={() => setSearchQuery("")}
        />

        <main className="flex-1 flex flex-col min-w-0 bg-[#0E1116] overflow-hidden">
          <VscodeTabBar
            openTabs={openTabs}
            activeFile={activeFile}
            previewMode={previewMode}
            onSelectTab={setActiveFile}
            onCloseTab={handleCloseTab}
            onTogglePreview={handleTogglePreview}
          />

          <VscodeEditorPreview
            activeFile={activeFile}
            contactForm={contactForm}
            formSubmitted={formSubmitted}
            formSending={formSending}
            onContactChange={handleContactChange}
            onContactSubmit={handleContactSubmit}
            onResetForm={handleResetForm}
            onOpenFile={handleOpenFile}
          />

          <VscodeTerminal
            terminalHistory={terminal.terminalHistory}
            terminalInput={terminal.terminalInput}
            onInputChange={terminal.setTerminalInput}
            onSubmit={terminal.handleTerminalSubmit}
            onReset={terminal.resetTerminal}
          />
        </main>
      </div>

      <footer className="flex items-center justify-between h-[22px] bg-[#007ACC] text-white px-3 text-[11px] shrink-0 select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 font-bold hover:bg-white/10 px-1 py-0.5 rounded cursor-pointer">
            <GitBranch className="w-3.5 h-3.5" />
            <span>main</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 hover:bg-white/10 px-1 py-0.5 rounded cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
            <span>Server Live</span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono">
          <span>UTF-8</span>
          <span className="hidden sm:inline">Next.js Framework</span>
          <span className="flex items-center gap-0.5">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>Tailwind v4</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
