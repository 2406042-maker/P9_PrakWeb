import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="mx-auto max-w-5xl px-4 py-20 sm:py-28"
    >
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-slate-500">
          Halo, saya
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          {portfolio.name}
        </h1>

        <p className="mt-4 text-xl font-medium text-slate-700 sm:text-2xl">
          {portfolio.role}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {portfolio.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#proyek"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            Lihat Proyek
          </a>
          <a
            href="#kontak"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Social links */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {portfolio.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
