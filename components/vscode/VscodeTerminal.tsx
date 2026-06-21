"use client";

import React from "react";

interface VscodeTerminalProps {
  terminalHistory: string[];
  terminalInput: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

export function VscodeTerminal({
  terminalHistory,
  terminalInput,
  onInputChange,
  onSubmit,
  onReset,
}: VscodeTerminalProps) {
  return (
    <div className="h-[200px] border-t border-[#21262D] bg-[#0E1116] flex flex-col shrink-0 min-w-0 select-none">
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#161B22] border-b border-[#21262D] text-xs text-[#8B949E] select-none">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-white border-b-2 border-[#0098FF] pb-1">Terminal</span>
          <span className="hover:text-white cursor-pointer">Problems</span>
          <span className="hover:text-white cursor-pointer">Output</span>
          <span className="hover:text-white cursor-pointer">Debug Console</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onReset}
            className="px-2 py-0.5 hover:bg-[#21262D] rounded text-[#8B949E] hover:text-white text-[10px]"
            title="Reset Terminal"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 font-mono text-[11px] leading-5 text-[#8B949E] select-text">
        {terminalHistory.map((line, idx) => {
          const isColorLine = line.includes("guest@emilmedia") || line.includes("neofetch") || line.includes("[SYSTEM]");
          const striped = line.replace(/\[\d+m/g, "");

          return (
            <div key={idx} className={isColorLine ? "text-[#E6EDF3] font-semibold" : ""}>
              {striped}
            </div>
          );
        })}

        <form onSubmit={onSubmit} className="flex items-center gap-1.5 mt-1.5">
          <span className="text-[#0098FF] font-semibold shrink-0">guest@emilmedia:~$</span>
          <input
            type="text"
            value={terminalInput}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Ketik command disini (e.g. 'help', 'neofetch')..."
            className="flex-1 bg-transparent border-none outline-none text-[#E6EDF3] text-[11px] font-mono focus:ring-0 p-0"
          />
        </form>
      </div>
    </div>
  );
}
