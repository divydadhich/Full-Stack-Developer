import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { experience } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4dce5]';

export default function ExperiencePage() {
  const [selected, setSelected] = useState(0);
  const job = experience.roles[selected];

  return (
    <section className="bg-[#35232e] py-10 text-[#fff8f4] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <PageTitle
          eyebrow="Career"
          title={experience.title}
          description="Production experience across real-estate SaaS, REST API design, and responsive React interfaces."
          className="[&_p:first-child]:text-[#e7b9cc]"
        />

        <div className="grid gap-7 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div role="group" aria-label="Choose a role" className="space-y-3">
            {experience.roles.map((role, index) => {
              const isSelected = selected === index;

              return (
                <button
                  key={role.company}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="role-details"
                  onClick={() => setSelected(index)}
                  className={`block w-full rounded-2xl border p-5 text-left transition-colors ${focusRing} ${
                    isSelected
                      ? 'border-[#e8b7c9] bg-[#f4dce5] text-[#402735]'
                      : 'border-white/20 text-stone-100 hover:bg-white/5'
                  }`}
                >
                  <span className="block font-mono text-xs">{role.dates}</span>
                  <span className="mt-2 block text-lg font-semibold">{role.company}</span>
                  <span className="mt-1 block text-sm opacity-85">{role.role}</span>
                </button>
              );
            })}
          </div>

          <article
            id="role-details"
            key={job.company}
            aria-live="polite"
            className="rounded-[1.75rem] border border-white/15 bg-[#4a303d] p-7 shadow-xl motion-safe:animate-panel-reveal md:p-10"
          >
            <p className="font-mono text-xs text-[#dfbdcc]">{job.dates}</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl md:text-5xl">
              {job.role}
            </h2>
            <p className="mt-2 text-lg text-[#edcad8]">{job.company}</p>
            {job.summary && (
              <p className="mt-1 text-sm text-[#d9bac8]">{job.summary}</p>
            )}

            <ul className="mt-7 divide-y divide-white/15 border-t border-white/15">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="py-4 leading-7 text-stone-100">
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
