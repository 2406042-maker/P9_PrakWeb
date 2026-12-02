import { portfolio } from "@/data/portfolio";

export default function Contact() {
  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:py-20"
    >
      <h2
        id="kontak-heading"
        className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        Kontak
      </h2>
      <p className="mt-2 max-w-2xl text-slate-600">
        Tertarik berkolaborasi atau sekadar menyapa? Kirim saya pesan, saya akan
        merespons secepatnya.
      </p>

      <div className="mt-8 flex flex-col items-start gap-4">
        <a
          href={`mailto:${portfolio.email}`}
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
        >
          {portfolio.email}
        </a>

        <div className="flex flex-wrap items-center gap-4">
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

        <p className="text-sm text-slate-500">{portfolio.location}</p>
      </div>
    </section>
  );
}
