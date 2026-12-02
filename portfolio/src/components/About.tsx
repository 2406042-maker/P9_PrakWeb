import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <h2
          id="tentang-heading"
          className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
        >
          Tentang Saya
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4 text-base leading-relaxed text-slate-600">
            {portfolio.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <p className="text-sm text-slate-500">{portfolio.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {portfolio.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center"
              >
                <div className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
