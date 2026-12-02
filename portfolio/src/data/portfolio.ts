export type Social = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  demo: string;
  github: string;
};

/**
 * Semua teks portofolio ada di sini.
 * Ganti nilai placeholder di bawah dengan informasi Anda sendiri.
 */
export const portfolio = {
  /** Nama yang tampil di navbar, hero, dan footer */
  name: "Chipta Dhera Aditya",

  /** Peran / profesi */
  role: "Pengembang Web",

  /** Kalimat pengantar singkat di bagian hero */
  tagline:
    "Saya membangun situs web dan aplikasi yang cepat, rapi, dan mudah digunakan. Ganti teks ini dengan pengenalan singkat tentang diri Anda.",

  /** Paragraf bagian Tentang Saya */
  about: [
    "Halo! Saya seorang pengembang web yang senang mengubah ide menjadi produk digital yang nyata. Saya fokus pada pengalaman pengguna yang bersih dan kode yang mudah dirawat.",
    "Saya bekerja dengan Next.js, React, TypeScript, dan Tailwind CSS untuk membangun situs web modern — mulai dari portofolio sederhana hingga aplikasi web yang lebih kompleks.",
  ],

  /** Email kontak */
  email: "email@example.com",

  /** Lokasi (opsional) */
  location: "Kota Anda, Indonesia",

  /** Tautan media sosial — ganti URL placeholder dengan milik Anda */
  socials: [
    { label: "GitHub", href: "https://github.com/username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/username" },
    { label: "Instagram", href: "https://instagram.com/username" },
  ] satisfies Social[],

  /** Angka ringkas di bagian Tentang Saya */
  stats: [
    { value: "3+", label: "Tahun Pengalaman" },
    { value: "20+", label: "Proyek Selesai" },
    { value: "15+", label: "Klien Puas" },
    { value: "10+", label: "Teknologi Dikuasai" },
  ],

  /** Keahlian, dikelompokkan per kategori */
  skills: [
    {
      category: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "Supabase", "REST API", "Prisma"],
    },
    {
      category: "Tools & Lainnya",
      items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "npm"],
    },
  ],

  /** Daftar proyek. Ganti dengan karya nyata Anda. */
  projects: [
    {
      title: "Proyek Pertama Anda",
      description:
        "Deskripsi singkat proyek. Jelaskan masalah yang diselesaikan dan peran Anda. Ganti dengan proyek nyata Anda.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      demo: "https://example.com",
      github: "https://github.com/username/proyek",
    },
    {
      title: "Aplikasi Web",
      description:
        "Contoh kartu proyek kedua. Tambahkan tautan demo dan repositori kode sumber proyek Anda.",
      tech: ["React", "Node.js", "PostgreSQL"],
      demo: "https://example.com",
      github: "https://github.com/username/aplikasi-web",
    },
    {
      title: "Situs Portofolio",
      description:
        "Contoh kartu proyek ketiga. Portofolio ini sendiri bisa menjadi salah satu proyek Anda.",
      tech: ["Next.js", "Tailwind CSS"],
      demo: "https://example.com",
      github: "https://github.com/username/portfolio",
    },
  ] satisfies Project[],
} as const;
