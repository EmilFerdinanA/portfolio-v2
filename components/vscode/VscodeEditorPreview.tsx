"use client";

import React from "react";
import {
  Info,
  ArrowUpRight,
  ExternalLink,
  TerminalIcon,
  Check,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface VscodeEditorPreviewProps {
  activeFile: string;
  contactForm: { name: string; email: string; message: string };
  formSubmitted: boolean;
  formSending: boolean;
  onContactChange: (updates: Partial<{ name: string; email: string; message: string }>) => void;
  onContactSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onResetForm: () => void;
  onOpenFile: (fileName: string) => void;
}

export function VscodeEditorPreview({
  activeFile,
  contactForm,
  formSubmitted,
  formSending,
  onContactChange,
  onContactSubmit,
  onResetForm,
  onOpenFile,
}: VscodeEditorPreviewProps) {
  return (
    <div className="flex-1 w-full overflow-y-auto bg-[#0E1116] select-text selection:bg-[#0098FF]/30">
      <div className="w-full p-4 md:p-8 max-w-4xl mx-auto min-h-full">
        {activeFile === "welcome.md" && (
          <div className="space-y-6">
            <div className="border-b border-[#21262D] pb-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#0098FF]/10 text-[#0098FF] text-xs font-semibold mb-3">
                <Info className="w-3.5 h-3.5" />
                <span>Available for Hire</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2 leading-tight">
                Hai, Saya <span className="text-[#0098FF]">Emil Media</span>
              </h1>
              <p className="text-base md:text-lg text-[#8B949E] leading-relaxed">
                Creative Full-Stack Software Engineer yang mendesain kode estetik, fungsional, dan berskala tinggi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {([["about_me.ts", "Biografi & Pengalaman", "Pelajari latar belakang kerja, perjalanan karir, dan prinsip desain saya."],
                 ["projects.json", "Portofolio Proyek", "Lihat dokumentasi proyek, tautan github kode sumber, serta live demo sistem."],
                 ["skills.css", "Metrik Kemampuan", "Persentase penguasaan framework front-end, stack backend, devops tooling, dan lainnya."],
                 ["contact.md", "Kirim Pesan Langsung", "Hubungi saya dengan mengisi formulir pesan atau melalui integrasi tautan sosial media."]] as const).map(
                ([fileName, title, desc]) => (
              <div
                key={fileName}
                onClick={() => onOpenFile(fileName)}
                className="p-5 rounded-lg bg-[#161B22] border border-[#21262D] hover:border-[#0098FF] cursor-pointer transition-all hover:translate-y-[-2px] group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-blue-400 font-mono">{fileName}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8B949E] group-hover:text-white group-hover:translate-x-0.5 group-hover:translate-y-[-0.5px] transition-transform" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">{title}</h3>
                <p className="text-xs text-[#8B949E] leading-relaxed">{desc}</p>
              </div>
                )
              )}
            </div>

            <div className="p-4 bg-[#161B22]/60 rounded border border-[#21262D] flex items-start gap-3 mt-8">
              <TerminalIcon className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-[#8B949E]">
                <span className="text-white font-bold">Pro-tip:</span> Coba jalankan perintah <code className="bg-[#21262D] px-1.5 py-0.5 rounded text-white font-mono">neofetch</code> pada terminal interaktif di bawah untuk melihat ringkasan system profile developer saya!
              </div>
            </div>
          </div>
        )}

        {activeFile === "about_me.ts" && (
          <div className="space-y-6">
            <div className="border-b border-[#21262D] pb-4">
              <h2 className="text-2xl font-bold text-white">About Emil Media</h2>
              <p className="text-xs text-[#8B949E] font-mono mt-1">src/components/about_me.ts ➔ RENDER PREVIEW</p>
            </div>

            <div className="p-6 rounded-lg bg-[#161B22] border border-[#21262D] flex flex-col md:flex-row gap-6 items-center">
              <div className="w-24 h-24 rounded-full bg-[#21262D] flex items-center justify-center border-2 border-[#0098FF] shrink-0 text-3xl">
                👨‍💻
              </div>
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-lg font-bold text-white">Emil Media</h3>
                <p className="text-sm text-[#0098FF] font-medium">Full-Stack Software Engineer</p>
                <p className="text-xs text-[#8B949E] leading-relaxed">
                  Berfokus menciptakan produk digital yang bersih, teruji, dan dioptimalkan dari ujung kode API backend hingga microinteractions antarmuka pengguna.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">💼 Pengalaman & Perjalanan Kerja</h3>
              <div className="relative border-l-2 border-[#21262D] pl-4 ml-2 space-y-6">
                {[
                  { title: "Senior Full-Stack Developer", company: "Emils Media Solusindo", period: "2024 - Sekarang", dotColor: "bg-[#0098FF]", desc: "Mendesain sistem berskala enterprise dengan load balancing mumpuni, optimalisasi data caching Redis, serta mendirikan fondasi web client modern dengan Next.js." },
                  { title: "Frontend Engineer", company: "Creative Digital Studio", period: "2022 - 2024", dotColor: "bg-[#8B949E]", desc: "Membangun layout antarmuka yang sangat padat interaksi, integrasi analytics, penataan layout grid presisi, serta optimasi SEO yang meningkatkan konversi pengguna." },
                  { title: "Sarjana Teknik Informatika", company: "Universitas Teknologi Yogyakarta", period: "2019 - 2022", dotColor: "bg-[#21262D]", desc: "Fokus pada rekayasa perangkat lunak, sistem basis data, jaringan komputer, serta penelitian skripsi tentang efisiensi query basis data." },
                ].map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className={cn("absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full", item.dotColor)} />
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <span className="text-[11px] bg-[#21262D] px-2 py-0.5 rounded text-[#8B949E] font-mono">{item.period}</span>
                    </div>
                    <p className="text-xs text-[#0098FF] mb-1.5">{item.company}</p>
                    <p className="text-xs text-[#8B949E] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeFile === "projects.json" && (
          <div className="space-y-6">
            <div className="border-b border-[#21262D] pb-4">
              <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
              <p className="text-xs text-[#8B949E] font-mono mt-1">src/data/projects.json ➔ RENDER PREVIEW</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  title: "E-Commerce Microservices Engine",
                  scale: "Production Ready Scale",
                  desc: "Platform belanja terdesentralisasi menggunakan arsitektur mikroservis berkecepatan tinggi, sistem verifikasi pembayaran instan, dan deployment yang otomatis menggunakan integrasi Docker.",
                  tags: ["Next.js 15", "Go", "Docker", "PostgreSQL", "Redis"],
                },
                {
                  title: "AI Content Assistant Studio",
                  scale: "SaaS Platform",
                  desc: "Asisten bertenaga kecerdasan buatan untuk membantu kreator menulis artikel, menganalisis struktur tulisan yang ramah optimasi SEO, dan memprediksi retensi audiens web secara instan.",
                  tags: ["React", "FastAPI", "OpenAI API", "Tailwind CSS"],
                },
                {
                  title: "Real-time Developer Dashboard",
                  scale: "Developer Tooling",
                  desc: "Visualizer real-time metrik penggunaan CPU dan RAM server dengan grafik interaktif WebSocket, didukung Redis caching sehingga update chart tidak memberikan beban pada database utama.",
                  tags: ["Svelte", "Node.js", "Socket.io", "Redis"],
                },
              ].map((project, idx) => (
                <div key={idx} className="p-6 rounded-lg bg-[#161B22] border border-[#21262D] flex flex-col gap-3">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white">{project.title}</h3>
                      <span className="text-xs text-[#0098FF] font-mono">{project.scale}</span>
                    </div>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-[#0098FF] hover:underline bg-[#0098FF]/5 px-2.5 py-1 rounded">
                      <span>Open Repo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-xs text-[#8B949E] leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono bg-[#21262D] px-2 py-1 rounded text-[#E6EDF3]">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeFile === "skills.css" && (
          <div className="space-y-6">
            <div className="border-b border-[#21262D] pb-4">
              <h2 className="text-2xl font-bold text-white">Teknologi & Kemampuan</h2>
              <p className="text-xs text-[#8B949E] font-mono mt-1">src/styles/skills.css ➔ RENDER PREVIEW</p>
            </div>

            <div className="space-y-6">
              <div className="p-5 rounded-lg bg-[#161B22] border border-[#21262D]">
                <h3 className="text-sm font-semibold text-white mb-4">🖥️ Front-End Development</h3>
                <div className="space-y-3.5">
                  {[
                    { label: "React.js / Next.js (App Router)", value: "95%" },
                    { label: "Tailwind CSS v4 & Modern CSS Layouts", value: "90%" },
                    { label: "TypeScript (Strict-mode)", value: "88%" },
                  ].map((skill) => (
                    <div key={skill.label}>
                      <div className="flex justify-between text-xs font-mono mb-1 text-[#8B949E]">
                        <span>{skill.label}</span>
                        <span className="text-[#0098FF]">{skill.value}</span>
                      </div>
                      <div className="h-2 w-full bg-[#21262D] rounded-full overflow-hidden">
                        <div className="h-full bg-[#0098FF] rounded-full" style={{ width: skill.value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-lg bg-[#161B22] border border-[#21262D]">
                <h3 className="text-sm font-semibold text-white mb-4">⚙️ Back-End & Devops</h3>
                <div className="space-y-3.5">
                  {[
                    { label: "Node.js / Express / NestJS", value: "85%" },
                    { label: "PostgreSQL & Caching (Redis)", value: "80%" },
                    { label: "Docker & CI/CD Pipeline", value: "78%" },
                  ].map((skill) => (
                    <div key={skill.label}>
                      <div className="flex justify-between text-xs font-mono mb-1 text-[#8B949E]">
                        <span>{skill.label}</span>
                        <span className="text-[#0098FF]">{skill.value}</span>
                      </div>
                      <div className="h-2 w-full bg-[#21262D] rounded-full overflow-hidden">
                        <div className="h-full bg-[#0098FF] rounded-full" style={{ width: skill.value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeFile === "contact.md" && (
          <div className="space-y-6">
            <div className="border-b border-[#21262D] pb-4">
              <h2 className="text-2xl font-bold text-white">Hubungi Saya</h2>
              <p className="text-xs text-[#8B949E] font-mono mt-1">src/contact.md ➔ RENDER PREVIEW</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-5 rounded-lg bg-[#161B22] border border-[#21262D] md:col-span-3 space-y-4">
                <h3 className="text-sm font-semibold text-white">📬 Formulir Kirim Pesan</h3>

                {formSubmitted ? (
                  <div className="space-y-4 py-4 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-white">Pesan Berhasil Terkirim!</h4>
                    <p className="text-xs text-[#8B949E] max-w-[240px] mx-auto">
                      Terima kasih banyak, pesan Anda telah masuk ke log server simulasi kami.
                    </p>
                    <button
                      onClick={onResetForm}
                      className="px-4 py-1.5 bg-[#21262D] text-xs font-semibold rounded text-white hover:bg-[#21262D]/85"
                    >
                      Kirim Ulang Pesan
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onContactSubmit} className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-mono text-[#8B949E] mb-1">NAME</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => onContactChange({ name: e.target.value })}
                        className="w-full bg-[#0E1116] text-[#E6EDF3] border border-[#21262D] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#0098FF] placeholder:text-[#8B949E]"
                        placeholder="Tulis nama lengkap..."
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#8B949E] mb-1">EMAIL</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => onContactChange({ email: e.target.value })}
                        className="w-full bg-[#0E1116] text-[#E6EDF3] border border-[#21262D] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#0098FF] placeholder:text-[#8B949E]"
                        placeholder="alamat@domain.com"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#8B949E] mb-1">MESSAGE</label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => onContactChange({ message: e.target.value })}
                        className="w-full bg-[#0E1116] text-[#E6EDF3] border border-[#21262D] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#0098FF] resize-none placeholder:text-[#8B949E]"
                        placeholder="Tulis isi pesan atau tawaran kerja..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formSending}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0098FF] hover:bg-[#0098FF]/85 text-xs text-white font-semibold rounded transition-colors disabled:opacity-50"
                    >
                      {formSending ? (
                        <span>Mengirimkan...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              <div className="p-5 rounded-lg bg-[#161B22]/50 border border-[#21262D] md:col-span-2 space-y-4">
                <h3 className="text-sm font-semibold text-white">🌐 Social Links</h3>

                <div className="flex flex-col gap-3">
                  {[
                    { label: "GitHub Profile", handle: "github.com/emilsmedia", initials: "GH" },
                    { label: "LinkedIn", handle: "linkedin.com/in/emilsmedia", initials: "LN" },
                    { label: "Surel Bisnis", handle: "business@emilsmedia.com", initials: "ML" },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.handle.startsWith("http") ? link.handle : `mailto:${link.handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-xs text-[#8B949E] hover:text-white transition-all group"
                    >
                      <span className="p-1.5 rounded bg-[#161B22] border border-[#21262D] group-hover:border-white text-white">{link.initials}</span>
                      <div>
                        <p className="font-bold text-white text-[11px]">{link.label}</p>
                        <p className="text-[10px]">{link.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
