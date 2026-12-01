import DepthCard from '../components/DepthCard';
import PageTitle from '../components/PageTitle';
import { profile, projects } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

export default function WorkPage() {
  return (
    <section className="bg-[#fffcfd] py-10 text-[#2d2229] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <PageTitle
          eyebrow="Selected work"
          title={profile.projectsTitle}
          description="Production platforms and responsive web applications built across React, Node.js, Express, and MongoDB."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => {
            const isFeatured = project.id === 'featured';

            return (
              <DepthCard
                key={project.id}
                wrapperClassName="h-full"
                className={`h-full border p-7 shadow-[0_20px_50px_-34px_rgba(48,35,44,0.35)] md:p-10 ${
                  isFeatured
                    ? 'border-[#3d2c36] bg-[#30242d] text-[#fff8fa]'
                    : 'border-[#ebcdd9] bg-[#f8eaf0] text-[#35232d]'
                }`}
              >
                <article id={project.id} className="flex h-full flex-col items-start">
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                      isFeatured ? 'text-[#e7b9cc]' : 'text-[#854962]'
                    }`}
                  >
                    {project.category}
                  </p>

                  <h2 className="my-6 font-serif text-5xl tracking-tighter md:text-6xl">
                    {project.name}
                    <em className="font-normal">{project.accent}</em>
                  </h2>

                  <p
                    className={`leading-7 ${
                      isFeatured ? 'text-[#f2e4eb]' : 'text-[#4f3b45]'
                    }`}
                  >
                    {project.description}
                  </p>

                  {project.highlights && (
                    <ul
                      className={`mt-5 space-y-2 border-l-2 pl-4 text-sm leading-6 ${
                        isFeatured
                          ? 'border-[#b97795] text-[#e7d6df]'
                          : 'border-[#b97795] text-[#5c4652]'
                      }`}
                    >
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <ul className="my-6 flex flex-wrap gap-2">
                    {project.stack.split(' · ').map((tech) => (
                      <li
                        key={tech}
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          isFeatured
                            ? 'border-white/20 bg-white/5 text-[#f6e6ee]'
                            : 'border-[#cfb2bf] bg-white/70 text-[#4c3742]'
                        }`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-auto inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors ${focusRing} ${
                      isFeatured
                        ? 'bg-[#f6deea] text-[#39232f] hover:bg-white'
                        : 'bg-[#352730] text-white hover:bg-[#643d50]'
                    }`}
                  >
                    {project.action}
                  </a>
                </article>
              </DepthCard>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eadde3] bg-[#fff7fa] px-6 py-5">
          <p className="text-sm text-[#5e4d56]">
            Want to see the roles and day-to-day engineering behind these products?
          </p>
          <a
            href="/experience"
            className={`inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold text-[#352730] transition-colors hover:text-[#944367] ${focusRing}`}
          >
            View experience ↗
          </a>
        </div>
      </div>
    </section>
  );
}
