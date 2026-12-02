import { portfolio } from "@/data/portfolio";

// Tahun statis untuk menjaga prerender tetap statis (Cache Components).
// Perbarui secara manual, atau render di klien bila ingin otomatis.
const year = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row">
        <p>
          © {year} {portfolio.name}. Semua hak dilindungi.
        </p>
        <p>
          Dibuat dengan{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-700 hover:text-slate-900"
          >
            Next.js
          </a>
        </p>
      </div>
    </footer>
  );
}
