import type { Locale } from "@/lib/i18n";

export interface SocialLink {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "x" | "instagram";
  enabled: boolean;
}

export interface SkillGroup {
  category: Record<Locale, string>;
  items: {
    name: string;
    icon: string;
  }[];
}

export interface ExperienceItem {
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  company: string;
  summary: Record<Locale, string>;
}

export const siteConfig = {
  displayName: "hanifisty",
  features: {
    /** Ubah ke `false` jika ingin menyembunyikan seluruh halaman & menu proyek. */
    showProjects: true,
  },
  role: {
    id: "DevOps & IT Support",
    en: "DevOps & IT Support",
  },
  location: {
    id: "Indonesia",
    en: "Indonesia",
  },
  focus: {
    id: "Automasi CI/CD, Docker, Linux VPS, Jaringan & Troubleshooting IT",
    en: "CI/CD Automation, Docker, Linux VPS, Networking & IT Troubleshooting",
  },
  shortBio: {
    id: "Saya adalah praktisi DevOps dan IT Support yang berfokus menjaga infrastruktur server, automasi deployment, keamanan jaringan, serta dukungan teknis pengguna agar operasional berjalan stabil dan minim downtime.",
    en: "I'm a DevOps & IT Support specialist focused on keeping server infrastructure reliable, automating deployments, securing networks, and resolving technical issues with minimal downtime.",
  },
  fullBio: {
    id: [
      "Di bidang DevOps dan IT Support, saya menggabungkan pengelolaan infrastruktur modern (Linux, Docker, CI/CD, reverse proxy, dan monitoring) dengan pendekatan troubleshooting yang cepat dan terstruktur untuk pengguna akhir.",
      "Saya terbiasa menangani setup server VPS dari nol, hardening keamanan, backup otomatis, hingga dokumentasi SOP serta penyelesaian kendala perangkat keras, sistem operasi, dan jaringan kantor.",
    ],
    en: [
      "Working across DevOps and IT Support, I combine modern infrastructure management (Linux, Docker, CI/CD, reverse proxies, and monitoring) with structured, responsive end-user troubleshooting.",
      "I handle VPS provisioning, security hardening, automated backups, SOP documentation, and day-to-day hardware, OS, and office network support.",
    ],
  },
  /** Email publik untuk tautan mailto fallback; pengiriman form memakai env server. */
  publicEmail: "hanifisty7@gmail.com",
  /**
   * Ubah `enabled` ke `true` dan isi `href` ketika tautan sosial media siap dipublikasikan.
   */
  socials: [
    {
      name: "GitHub",
      href: "",
      icon: "github",
      enabled: false,
    },
    {
      name: "LinkedIn",
      href: "",
      icon: "linkedin",
      enabled: false,
    },
    {
      name: "X / Twitter",
      href: "",
      icon: "x",
      enabled: false,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/hanifisty/",
      icon: "instagram",
      enabled: true,
    },
  ] satisfies SocialLink[],
  avatarUrl: "/images/avatar.svg",
};

export const skillGroups: SkillGroup[] = [
  {
    category: { id: "DevOps & Infrastruktur", en: "DevOps & Infrastructure" },
    items: [
      { name: "Linux (Ubuntu/Debian)", icon: "linux" },
      { name: "Docker & Compose", icon: "docker" },
      { name: "Nginx & Caddy", icon: "nginx" },
      { name: "CI/CD (GitHub Actions)", icon: "actions" },
      { name: "Bash & PowerShell", icon: "terminal" },
    ],
  },
  {
    category: { id: "Monitoring & Keamanan", en: "Monitoring & Security" },
    items: [
      { name: "Uptime & Log Monitoring", icon: "activity" },
      { name: "Firewall & SSL/TLS", icon: "lock" },
      { name: "Backup & Recovery", icon: "backup" },
      { name: "VPS & Cloud Admin", icon: "server" },
      { name: "Git & Version Control", icon: "git" },
    ],
  },
  {
    category: { id: "IT Support & Jaringan", en: "IT Support & Networking" },
    items: [
      { name: "Hardware & OS Troubleshooting", icon: "wrench" },
      { name: "TCP/IP, DNS & VPN", icon: "network" },
      { name: "Helpdesk & Ticketing SLA", icon: "support" },
      { name: "Endpoint & Access Security", icon: "shield" },
      { name: "Database Maintenance", icon: "database" },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: { id: "2024 — Sekarang", en: "2024 — Present" },
    role: { id: "DevOps & IT Support Specialist", en: "DevOps & IT Support Specialist" },
    company: "Independen / Klien Bisnis",
    summary: {
      id: "Mengelola deployment berbasis Docker di Linux VPS, membangun pipeline CI/CD, pemantauan uptime server, serta menyediakan dukungan teknis jaringan dan workstation tim.",
      en: "Managing Docker deployments on Linux VPS, CI/CD pipelines, server uptime monitoring, and hands-on workstation & network support.",
    },
  },
  {
    period: { id: "2022 — 2024", en: "2022 — 2024" },
    role: { id: "IT Support & System Administrator", en: "IT Support & System Administrator" },
    company: "Operasional Perusahaan",
    summary: {
      id: "Menangani insiden L1/L2, manajemen akun & akses pengguna, konfigurasi router/VPN kantor, serta pemeliharaan server internal dan rutinitas backup.",
      en: "Handled L1/L2 incident resolution, user access provisioning, office router/VPN setup, and internal server & backup maintenance.",
    },
  },
  {
    period: { id: "2021 — 2022", en: "2021 — 2022" },
    role: { id: "Junior IT Helpdesk", en: "Junior IT Helpdesk" },
    company: "Tim Layanan Teknis",
    summary: {
      id: "Melakukan instalasi perangkat keras/lunak, pemecahan masalah koneksi dan printer/periferal, serta menyusun panduan troubleshooting untuk pengguna.",
      en: "Performed hardware/software setup, connectivity and peripheral troubleshooting, and user-facing support documentation.",
    },
  },
];
