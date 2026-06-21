import { useState, useRef, useEffect, useCallback } from "react";

interface UsePortfolioTerminalOptions {
  onOpenFile: (fileName: string) => void;
}

interface UsePortfolioTerminalReturn {
  terminalHistory: string[];
  setTerminalHistory: React.Dispatch<React.SetStateAction<string[]>>;
  terminalInput: string;
  setTerminalInput: (value: string) => void;
  handleTerminalSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  resetTerminal: () => void;
  addLog: (lines: string[]) => void;
  terminalEndRef: React.RefObject<HTMLDivElement | null>;
}

export function usePortfolioTerminal({
  onOpenFile,
}: UsePortfolioTerminalOptions): UsePortfolioTerminalReturn {
  const [terminalHistory, setTerminalHistory] = useState([
    "Selamat datang di Terminal Portofolio Emil Media v1.0.0",
    "Ketik 'help' untuk melihat perintah terminal yang tersedia.",
    "",
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const resetTerminal = useCallback(() => {
    setTerminalHistory([
      "Selamat datang di Terminal Portofolio Emil Media v1.0.0",
      "Ketik 'help' untuk melihat perintah terminal yang tersedia.",
      "",
    ]);
    setTerminalInput("");
  }, []);

  const handleTerminalSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const cmd = terminalInput.trim().toLowerCase();
      if (!cmd) return;

      let response: string[] = [];

      switch (cmd) {
        case "help":
          response = [
            "Perintah yang tersedia:",
            "  neofetch       Tampilkan spesifikasi developer",
            "  about          Buka berkas biografi (about_me.ts)",
            "  projects       Buka daftar proyek (projects.json)",
            "  skills         Buka data spesialisasi (skills.css)",
            "  contact        Buka form kontak (contact.md)",
            "  clear          Bersihkan layar terminal",
          ];
          break;
        case "clear":
          setTerminalHistory([]);
          setTerminalInput("");
          return;
        case "neofetch":
          response = [
            "\u001b[36m      .---.      \u001b[0m  \u001b[1mEmil Media\u001b[0m@web-portfolio",
            "\u001b[36m     /     \\     \u001b[0m  ----------------------------",
            "\u001b[36m     \\_.._./     \u001b[0m  OS: React 19 / Next.js Hybrid IDE Architecture",
            "\u001b[33m     /  _  \\     \u001b[0m  Kernel: Tailwind CSS v4 Engine",
            "\u001b[33m    |  (o)  |    \u001b[0m  Uptime: Real-time Live Interaction",
            "\u001b[32m    \\_  '  _/    \u001b[0m  Shell: Custom JSX Interpreter",
            "\u001b[32m     |  _  |     \u001b[0m  Theme: Dark Mode Native (Pro Edition)",
            "\u001b[35m      '---'      \u001b[0m  Primary Stack: TypeScript, Node.js, Tailwind v4",
            "                 ",
          ];
          break;
        case "about":
          onOpenFile("about_me.ts");
          response = ["Membuka about_me.ts..."];
          break;
        case "projects":
          onOpenFile("projects.json");
          response = ["Membuka projects.json..."];
          break;
        case "skills":
          onOpenFile("skills.css");
          response = ["Membuka skills.css..."];
          break;
        case "contact":
          onOpenFile("contact.md");
          response = ["Membuka contact.md..."];
          break;
        default:
          response = [
            `Perintah tidak dikenal: '${cmd}'. Ketik 'help' untuk daftar perintah.`,
          ];
      }

      setTerminalHistory((prev) => [
        ...prev,
        `guest@emilmedia:~$ ${terminalInput}`,
        ...response,
        "",
      ]);
      setTerminalInput("");
    },
    [terminalInput, onOpenFile]
  );

  const addLog = useCallback((lines: string[]) => {
    setTerminalHistory((prev) => [...prev, ...lines, ""]);
  }, []);

  return {
    terminalHistory,
    setTerminalHistory,
    terminalInput,
    setTerminalInput,
    handleTerminalSubmit,
    resetTerminal,
    addLog,
    terminalEndRef,
  };
}
