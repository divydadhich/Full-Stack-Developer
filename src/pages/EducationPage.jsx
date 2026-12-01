import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { certifications, education, profile } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

export default function EducationPage() {
  const [selected, setSelected] = useState(0);
  const current = education[selected];

  return (
    <section className="bg-[#fffcfd] py-10 text-[#2d2229] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <PageTitle
          eyebrow="Academic background"
          title={profile.educationTitle}
          description="Formal computer science degree, schooling, and hands-on technical credentials."
        />

        {/* Education: selector above details on mobile; details left & list right on desktop */}
        <div className="grid items-start gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Selector list (mobile: first, desktop: right) */}
          <div
            role="group"
            aria-label="Select an education entry"
            className="order-1 space-y-3 lg:order-2"
          >
            {education.map((entry, index) => {
              const isSelected = selected === index;

              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="education-detail-panel"
                  onClick={() => setSelected(index)}
                  className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-colors ${focusRing} ${
                    isSelected
                      ? 'border-[#b97795] bg-[#f8eaf0] text-[#35232d] shadow-[0_12px_28px_-20px_rgba(67,37,50,0.45)]'
                      : 'border-[#e8d9df] bg-white text-[#4b3a43] hover:border-[#cfb2bf] hover:bg-[#fff7fa]'
                  }`}
                >
                  <div>
                    <span className="block font-mono text-xs text-[#854962]">
                      {entry.date} · {entry.grade}
                    </span>
                    <span className="mt-1.5 block text-lg font-semibold text-[#2d2229]">
                      {entry.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-[#6b5762]">
                      {entry.institution}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      isSelected
                        ? 'bg-[#352730] text-white'
                        : 'border border-[#dfd0d7] text-[#7a626d]'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'View'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Details panel (mobile: second, desktop: left) */}
          <article
            id="education-detail-panel"
            key={current.id}
            aria-live="polite"
            className="order-2 relative overflow-hidden rounded-[1.75rem] border border-[#3d2c36] bg-[#30242d] p-7 text-[#fff8fa] shadow-[0_24px_60px_-32px_rgba(48,35,44,0.55)] motion-safe:animate-panel-reveal md:p-10 lg:order-1"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/10 ring-[18px] ring-white/5"
            />

            <div className="relative flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#e9bbcf]">
                {current.date}
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-mono text-xs text-[#f6e3ec]">
                {current.grade}
              </span>
            </div>

            <h2 className="relative mt-8 font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {current.title}
            </h2>

            <p className="mt-3 text-base font-medium text-[#e7c7d6]">
              {current.institution}
            </p>

            <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-7 text-[#eddee6] sm:text-base">
              {current.summary}
            </p>

            {current.highlights && (
              <ul className="mt-5 space-y-2 border-l-2 border-[#b97795] pl-4 text-sm leading-6 text-[#e4cfd9]">
                {current.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        </div>

        {/* Distinct Certifications & Workshops section */}
        <div className="mt-16 border-t border-[#eadde3] pt-12">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.17em] text-[#854962]">
              Credentials
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#2d2229] sm:text-4xl">
              Certifications &amp; Workshops
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col rounded-[1.5rem] border border-[#ead6de] bg-[#fff8fa] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${
                      cert.type === 'Workshop'
                        ? 'border border-[#d8bfd0] bg-white text-[#75435b]'
                        : 'bg-[#352730] text-white'
                    }`}
                  >
                    {cert.type}
                  </span>
                  <span className="font-mono text-xs text-[#7a5d6a]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl leading-snug text-[#2d2229]">
                  {cert.title}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#854962]">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-6 text-[#5e4d56]">
                  {cert.detail}
                </p>

                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-5 inline-flex w-fit items-center gap-1 border-b border-current pb-0.5 text-sm font-semibold text-[#352730] hover:text-[#944367] ${focusRing}`}
                  >
                    View credential ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
