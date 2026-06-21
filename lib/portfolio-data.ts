export type FileContent = { name: string; icon: string; path: string; raw: string; language: string };

export const FILE_CONTENTS: Record<string, FileContent> = {
  "welcome.md": {
    name: "Welcome.md",
    icon: "markdown",
    path: "src/welcome.md",
    raw: `# Selamat Datang di Portofolio VS Code Saya! 👋

Saya adalah seorang Full-Stack Developer yang berdedikasi membangun aplikasi web modern, cepat, dan fungsional.

## 🚀 Pintasan Cepat (Quick Start)
- Buka berkas [about_me.ts](file://about_me.ts) untuk membaca biografi dan riwayat hidup saya.
- Buka berkas [projects.json](file://projects.json) untuk melihat portofolio proyek terbaik saya.
- Buka berkas [skills.css](file://skills.css) untuk melihat penguasaan teknologi & toolings.
- Buka berkas [contact.md](file://contact.md) untuk menghubungi saya secara langsung.

## 💻 Tips Navigasi
- Gunakan tombol **"Show Preview"** (ikon mata 👁️) di pojok kanan atas editor untuk melihat rendering visual halaman berkas ini!
- Cobalah mengetip sesuatu di **Terminal** terintegrasi di bagian bawah editor. Ketik \`help\` untuk melihat perintah yang tersedia.`,
    language: "markdown"
  },
  "about_me.ts": {
    name: "about_me.ts",
    icon: "typescript",
    path: "src/components/about_me.ts",
    raw: `import { Developer, Experience } from './types';

// Biografi ringkas & data profesional saya
export const developerProfile: Developer = {
  name: "Emil Media",
  role: "Full-Stack Software Engineer",
  location: "Yogyakarta, Indonesia",
  bio: "Seorang pengembang perangkat lunak yang berfokus pada ekosistem web modern (TypeScript, React, Node.js). Berpengalaman 3+ tahun merancang sistem berskala andal.",
  interests: ["Clean Architecture", "UI/UX Microinteractions", "Open Source Contribution", "Cloud Native Scaling"]
};

// Riwayat Pengalaman Kerja & Akademis
export const workHistory: Experience[] = [
  {
    period: "2024 - Sekarang",
    position: "Senior Full-Stack Developer",
    company: "Emils Media Solusindo",
    description: "Mendesain arsitektur mikroservis dan aplikasi front-end Next.js yang performan dan SEO-optimised."
  },
  {
    period: "2022 - 2024",
    position: "Frontend Engineer",
    company: "Creative Digital Studio",
    description: "Mengembangkan UI responsif dan interaktif menggunakan React/Vue serta menstandarisasi 8px grid spacing system."
  },
  {
    period: "2019 - 2022",
    position: "Computer Science Student",
    company: "Universitas Teknologi",
    description: "Mempelajari dasar Algoritma, Rekayasa Perangkat Lunak, dan Struktur Data."
  }
];`,
    language: "typescript"
  },
  "projects.json": {
    name: "projects.json",
    icon: "json",
    path: "src/data/projects.json",
    raw: `{\n  "featured_projects": [\n    {\n      "id": "project-01",\n      "title": "E-Commerce Microservices Engine",\n      "tech_stack": ["Next.js 15", "Go", "Docker", "PostgreSQL"],\n      "description": "Platform e-commerce dengan sistem keranjang real-time, gateway pembayaran instan, dan performa tinggi.",\n      "live_demo_url": "https://github.com",\n      "scale": "Production ready"\n    },\n    {\n      "id": "project-02",\n      "title": "AI Content Assistant Studio",\n      "tech_stack": ["React", "FastAPI", "OpenAI API", "Tailwind CSS"],\n      "description": "SaaS generator artikel SEO yang ditenagai kecerdasan buatan, lengkap dengan analisis plagiarisme instan.",\n      "live_demo_url": "https://github.com",\n      "scale": "SaaS Platform"\n    },\n    {\n      "id": "project-03",\n      "title": "Real-time Developer Dashboard",\n      "tech_stack": ["Svelte", "Node.js", "Socket.io", "Redis"],\n      "description": "Aplikasi dasbor untuk monitoring server jarak jauh dengan refresh rate data di bawah 100ms.",\n      "live_demo_url": "https://github.com",\n      "scale": "Developer Tooling"\n    }\n  ]\n}`,
    language: "json"
  },
  "skills.css": {
    name: "skills.css",
    icon: "css",
    path: "src/styles/skills.css",
    raw: `/* STATISTIK PENGUASAAN TEKNIKAL & SPESIALISASI */\n\n.skills-frameworks {\n  react-js: 95%;\n  next-js-app-router: 92%;\n  tailwind-css-v4: 90%;\n  typescript-strict: 88%;\n  node-js-backend: 85%;\n}\n\n.database-cloud {\n  postgresql-redis: 80%;\n  docker-deployments: 78%;\n  aws-amplify: 70%;\n}\n\n.design-philosophy {\n  spacing-rhythm: 8px-grid;\n  typography: geometric-sans-serif;\n  theme-vibe: dark-mode-native;\n  accessibility: wcag-aa-compliant;\n}`,
    language: "css"
  },
  "contact.md": {
    name: "contact.md",
    icon: "markdown",
    path: "src/contact.md",
    raw: `# Hubungi Saya 📬

Ada proyek menarik atau ingin berkolaborasi? Jangan ragu untuk mengisi formulir kontak di bawah ini atau menghubungi saya lewat jalur sosial!

## 📧 Formulir Kontak Pesan (Interaktif)
*Gunakan tab "Show Preview" untuk mencoba mengisi form pengiriman ini secara real-time!*

- Nama: [Silakan isi di panel Preview]
- Email: [Silakan isi di panel Preview]
- Pesan: [Silakan isi di panel Preview]

## 🌐 Sosial Media & Link Profesional
- Email: business@emilsmedia.com
- GitHub: [github.com/emilsmedia](https://github.com)
- LinkedIn: [linkedin.com/in/emilsmedia](https://linkedin.com)
- Instagram: [@emilsmedia](https://instagram.com)

"Let's build something epic together!"`,
    language: "markdown"
  }
};
