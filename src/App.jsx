import { useEffect } from 'react';
import { Hero, Skills } from './components/PortfolioSections';
import {
  AboutPage,
  ContactPage,
  EducationPage,
  ExperiencePage,
  PageNav,
  WorkPage,
} from './components/PortfolioPages';
import {
  aboutDetails,
  education,
  experience,
  portfolioNav,
  profile,
  projects,
  skills,
} from './data/data';
function HomePage() {
  const degree = education[0];

  const shell = 'mx-auto w-[89%] max-w-[1280px]';

  const eyebrow =
    'font-mono text-[11px] font-medium uppercase tracking-[0.17em]';

  const display =
    'font-serif font-normal leading-[0.95] tracking-[-0.065em]';

  const textLink =
    'group inline-flex w-fit items-center gap-2 border-b border-current ' +
    'pb-1 text-sm font-semibold transition-colors hover:text-[#944367] ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

  const arrow =
    'inline-block motion-safe:transition-transform motion-safe:duration-300 ' +
    'motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5';

  const projectPreview = {
    featured: {
      contribution: 'Property listings, lead tracking, and AI interior previews.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS S3'],
    },
    vani: {
      contribution: 'Responsive web screens connected to the APIs behind a voice app.',
      technologies: ['React', 'Express', 'REST APIs'],
    },
  };

  return (
    <div className="min-w-0 overflow-x-clip bg-[#fffcfd] text-[#2d2229] selection:bg-[#f1c9d8]">
      {/* Keep the working cursor-reactive avatar exactly as it is. */}
      <Hero />

      {/* ABOUT — a short editorial introduction. */}
      <section
        aria-labelledby="home-about-title"
        className="border-y border-[#eadde3] bg-[#fff8fa]"
      >
        <div
          className={`${shell} grid min-w-0 gap-7 py-14 md:grid-cols-[0.62fr_1.38fr] md:gap-12 md:py-20`}
        >
          <div>
            <h2
              id="home-about-title"
              className={`${eyebrow} flex items-center gap-3 text-[#854962]`}
            >
              <span aria-hidden="true" className="h-px w-9 bg-[#b2748d]" />
              About me
            </h2>

            <p className="mt-3 text-sm text-[#77656e]">
              {aboutDetails.availability}
            </p>
          </div>

          <div>
            <p className="max-w-[22ch] font-serif text-[clamp(2.3rem,4.6vw,5rem)] leading-[1.04] tracking-[-0.055em]">
              I build the interface
              <em className="font-normal text-[#9c526f]"> and the API behind it.</em>
            </p>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#695962]">
              I’m a MERN developer with 1+ year of production experience.
              My work ranges from property dashboards and lead tracking to
              real-time updates and AI-powered interior previews.
            </p>

            <a href="/about" className={`${textLink} mt-6`}>
              More about me
              <span aria-hidden="true" className={arrow}>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* WORK — two intentionally different project covers. */}
      <section
        aria-labelledby="home-work-title"
        className={`${shell} py-16 md:py-24`}
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
          <h2
            id="home-work-title"
            className={`${display} text-[clamp(3.3rem,7vw,7rem)]`}
          >
            Selected <em className="font-normal text-[#9c526f]">work.</em>
          </h2>

          <a href="/work" className={textLink}>
            All projects
            <span aria-hidden="true" className={arrow}>↗</span>
          </a>
        </div>

        <div className="grid min-w-0 gap-5 lg:grid-cols-[1.14fr_0.86fr]">
          {projects.slice(0, 2).map((project) => {
            const isXoto = project.id === 'featured';
            const preview = projectPreview[project.id];

            return (
              <a
                key={project.id}
                href={`/work#${project.id}`}
                aria-label={`View ${project.name}${project.accent} project details`}
                className={`group relative isolate flex min-h-[310px] min-w-0 flex-col
                  overflow-hidden rounded-[1.5rem] p-6 sm:p-8 lg:min-h-[395px]
                  lg:p-10 focus-visible:outline focus-visible:outline-2
                  focus-visible:outline-offset-4 focus-visible:outline-[#944367]
                  motion-safe:transition-[transform,box-shadow] motion-safe:duration-500
                  motion-safe:hover:[transform:perspective(1200px)_rotateX(1.5deg)_translateY(-4px)]
                  motion-safe:hover:shadow-[0_22px_50px_-30px_rgba(61,31,46,0.5)]
                  ${isXoto
                    ? 'bg-[#30242d] text-[#fff8fa]'
                    : 'border border-[#ebcdd9] bg-[#f6e2ea] text-[#402536]'
                  }`}
              >
                {/* Abstract print motifs: a building grid and a voice waveform. */}
                {isXoto ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-7 top-7 -z-10
                      grid h-52 w-44 rotate-[-14deg] grid-cols-4 gap-2 opacity-40
                      [transform:perspective(520px)_rotateY(-28deg)_rotateZ(12deg)]
                      motion-safe:transition-transform motion-safe:duration-700
                      motion-safe:group-hover:[transform:perspective(520px)_rotateY(-14deg)_rotateZ(8deg)]
                      md:h-64 md:w-60"
                  >
                    {Array.from({ length: 28 }, (_, i) => (
                      <span key={i} className="border border-[#c08da6]" />
                    ))}
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-10 -z-10
                      flex h-32 w-44 -rotate-12 items-center justify-end gap-2
                      opacity-45 motion-safe:transition-transform motion-safe:duration-700
                      motion-safe:group-hover:-rotate-6 sm:w-52"
                  >
                    {[
                      'h-5', 'h-9', 'h-16', 'h-24', 'h-14', 'h-28',
                      'h-20', 'h-12', 'h-24', 'h-16', 'h-8', 'h-4',
                    ].map((height, i) => (
                      <span
                        key={i}
                        className={`${height} w-1.5 shrink-0 rounded-full bg-[#b56d90]`}
                      />
                    ))}
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <p className={`${eyebrow} max-w-[75%]`}>{project.category}</p>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full
                      border border-current text-lg motion-safe:transition-transform
                      motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </div>

                <div className="mt-auto pt-16">
                  <h3
                    className={`${display} text-[clamp(3.5rem,6vw,6.2rem)]`}
                  >
                    {project.name}
                    <em className="font-normal">{project.accent}</em>
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-6 sm:text-base">
                    {preview?.contribution || project.description}
                  </p>

                  <p
                    className={`mt-6 border-t pt-4 font-mono text-[11px] leading-5
                      ${isXoto ? 'border-white/20 text-[#ebd6e0]' : 'border-[#cdaaba] text-[#694c5c]'}`}
                  >
                    {preview?.technologies.join(' / ') || project.stack}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* SKILLS — one clean index, rather than another grid of cards. */}
      <section
        aria-labelledby="home-skills-title"
        className="border-y border-[#eadde3] bg-[#f8eff3]"
      >
        <div
          className={`${shell} grid gap-8 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20`}
        >
          <div>
            <h2
              id="home-skills-title"
              className={`${display} text-[clamp(2.9rem,5.2vw,5.5rem)]`}
            >
              My toolkit<span className="text-[#ac6583]">.</span>
            </h2>
            <a href="/skills" className={`${textLink} mt-5`}>
              Explore all skills
              <span aria-hidden="true" className={arrow}>↗</span>
            </a>
          </div>

          <dl className="border-t border-[#d9c5cf]">
            {skills.categories.map((category) => (
              <div
                key={category.name}
                className="grid gap-1 border-b border-[#d9c5cf] py-3
                  sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-5"
              >
                <dt className="text-sm font-semibold">{category.name}</dt>
                <dd className="text-sm leading-6 text-[#695561]">
                  {category.items.slice(0, 3).join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EXPERIENCE — role and employer are visible without opening anything. */}
      <section
        aria-labelledby="home-experience-title"
        className={`${shell} grid gap-9 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24`}
      >
        <div>
          <h2
            id="home-experience-title"
            className={`${display} text-[clamp(2.9rem,5.2vw,5.5rem)]`}
          >
            Experience<span className="text-[#ac6583]">.</span>
          </h2>
          <a href="/experience" className={`${textLink} mt-5`}>
            View contributions
            <span aria-hidden="true" className={arrow}>↗</span>
          </a>
        </div>

        <ol className="border-t border-[#dfd2d9]">
          {experience.roles.slice(0, 2).map((job) => (
            <li key={job.company} className="border-b border-[#dfd2d9]">
              <a
                href="/experience"
                className="group grid grid-cols-[1fr_auto] items-center gap-5 py-5
                  focus-visible:outline-offset-4 md:py-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#86536c]">{job.dates}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#695962]">{job.company}</p>
                </div>
                <span aria-hidden="true" className={`${arrow} text-xl`}>↗</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* EDUCATION — the degree is enough for the home page. */}
      {degree && (
        <section
          aria-labelledby="home-education-title"
          className="border-y border-[#e5d9df] bg-[#faf4f6]"
        >
          <div
            className={`${shell} grid gap-5 py-10 md:grid-cols-[0.55fr_1.2fr_auto] md:items-center md:gap-8`}
          >
            <h2 id="home-education-title" className={`${eyebrow} text-[#854962]`}>
              Education
            </h2>

            <div>
              <p className="font-serif text-2xl tracking-tight md:text-3xl">
                {degree.title}
              </p>
              <p className="mt-1 text-sm leading-6 text-[#695962]">
                {degree.detail} · {degree.date}
              </p>
            </div>

            <a href="/education" className={textLink}>
              Credentials
              <span aria-hidden="true" className={arrow}>↗</span>
            </a>
          </div>
        </section>
      )}

      {/* CONTACT — a bold closing section in the hero's color family. */}
      <footer className="bg-[#30232c] text-[#fff8fa]">
        <div className={`${shell} py-14 md:py-20`}>
          <div className="grid gap-7 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className={`${eyebrow} text-[#e9bbcf]`}>Contact</p>

              <h2
                className={`${display} mt-5 text-[clamp(3.5rem,7.6vw,8rem)]`}
              >
                Get in <em className="font-normal text-[#e7adc5]">touch.</em>
              </h2>
            </div>

            <div className="md:justify-self-end">
              <p className="max-w-sm text-base leading-7 text-[#eddee6]">
                Open to full-stack and React developer opportunities worldwide.
              </p>

              <a
                href="/contact"
                className="group mt-5 inline-flex items-center gap-4 rounded-full
                  bg-[#f6deea] px-6 py-3 text-sm font-semibold text-[#39232f]
                  transition-colors hover:bg-white focus-visible:outline-offset-4"
              >
                Contact me
                <span aria-hidden="true" className={arrow}>↗</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-sm text-[#eddeE6] underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>

            <a
              href="#top"
              className="text-sm text-[#eddee6] underline-offset-4 hover:underline"
              onClick={(event) => {
                event.preventDefault();
                const reducedMotion = window.matchMedia(
                  '(prefers-reduced-motion: reduce)'
                ).matches;

                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? 'auto' : 'smooth',
                });
              }}
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
const pages = {
  '/': HomePage,
  '/about': AboutPage,
  '/work': WorkPage,
  '/skills': Skills,
  '/experience': ExperiencePage,
  '/education': EducationPage,
  '/contact': ContactPage,
};

const oldLinks = {
  '#about': '/about',
  '#work': '/work',
  '#featured': '/work#featured',
  '#vani': '/work#vani',
  '#services': '/skills',
  '#skills': '/skills',
  '#experience': '/experience',
  '#education': '/education',
  '#contact': '/contact',
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const Page = Object.hasOwn(pages, path) ? pages[path] : null;
  const title = portfolioNav.find((item) => item.href === path)?.label;

  useEffect(() => {
    document.title = `${title || 'Page not found'} · Divy Dadhich`;

    function handleHash() {
      const hash = window.location.hash;

      if (path === '/' && Object.hasOwn(oldLinks, hash)) {
        window.location.replace(oldLinks[hash]);
        return;
      }

      if (path === '/work' && hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      }
    }

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [path, title]);

  return (
    <div className="min-h-screen bg-[#fffcfd] font-sans text-[#2d2229]">
      <a
        href="#page-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:p-3"
      >
        Skip to content
      </a>

      {path !== '/' && <PageNav path={path} />}

      <main id="page-content" tabIndex={-1}>
        {Page ? (
          <Page />
        ) : (
          <section className="mx-auto w-[90%] max-w-6xl py-24">
            <h1 className="font-serif text-5xl">Page not found</h1>
            <a href="/" className="mt-6 inline-block underline underline-offset-4">
              Return home
            </a>
          </section>
        )}
      </main>
    </div>
  );
}