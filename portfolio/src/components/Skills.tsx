import { portfolio } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:py-20"
    >
      <h2
        id="keahlian-heading"
        className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        Keahlian
      </h2>
      <p className="mt-2 text-slate-600">
        Teknologi dan alat yang saya gunakan sehari-hari.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-200 p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
