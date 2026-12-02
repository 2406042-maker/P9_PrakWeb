import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="proyek"
      aria-labelledby="proyek-heading"
      className="border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <h2
          id="proyek-heading"
          className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
        >
          Proyek
        </h2>
        <p className="mt-2 text-slate-600">
          Beberapa karya yang pernah saya buat. Ganti dengan proyek Anda sendiri.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex gap-4 text-sm font-medium">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-900 underline-offset-4 hover:underline"
                >
                  Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
                >
                  Kode Sumber
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
