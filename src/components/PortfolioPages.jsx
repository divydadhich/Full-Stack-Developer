import { useEffect, useRef, useState } from 'react';
import {
  aboutDetails,
  education,
  experience,
  portfolioNav,
  profile,
  projects,
} from '../data/data';

const shell = 'mx-auto w-[90%] max-w-6xl';
const label = 'font-mono text-xs uppercase tracking-[0.14em]';
const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500';

const lightButton =
  `inline-flex items-center justify-center rounded-full border border-stone-300 ` +
  `bg-white px-5 py-3 text-sm font-medium text-stone-900 transition-colors ` +
  `hover:border-rose-300 hover:bg-rose-50 ${focus}`;

const darkButton =
  `inline-flex items-center justify-center rounded-full bg-[#352730] px-5 py-3 ` +
  `text-sm font-medium text-white transition-colors hover:bg-[#643d50] ${focus}`;

export function PageNav({ path }) {
  return (
    <header className="border-b border-[#eadfe3] bg-[#fffafb] text-[#352730]">
      <div
        className={`${shell} flex flex-col gap-3 py-4 lg:min-h-[74px] lg:flex-row lg:items-center lg:justify-between`}
      >
        <a
          href="/"
          className={`w-fit font-serif text-2xl tracking-tight ${focus}`}
        >
          Divy Dadhich<span className="text-[#ac5378]">.</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5"
        >
          {portfolioNav.map((item) => {
            const active = path === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`border-b-2 py-1.5 text-sm transition-colors ${focus} ${
                  active
                    ? 'border-[#ac5378] font-semibold text-[#783651]'
                    : 'border-transparent text-stone-600 hover:text-stone-950'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function PageTitle({ title, description }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.98] tracking-[-0.065em]">
        {title}
      </h1>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-7 opacity-85 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

/*
 * The card follows the mouse in two axes. Keyboard and touch users get
 * the same content and links. Reduced-motion mode keeps the card still.
 * Tailwind supplies all layout, color, spacing, shadows, and typography.
 */
function DepthCard({ children, className = '' }) {
  const surface = useRef(null);
  const frame = useRef(0);
  const animation = useRef(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function clearMotion() {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      animation.current?.cancel();
      animation.current = null;
    }

    motion.addEventListener('change', clearMotion);
    return () => {
      motion.removeEventListener('change', clearMotion);
      clearMotion();
    };
  }, []);

  function animateTo(x, y) {
    const element = surface.current;
    if (!element?.animate) return;

    const current = getComputedStyle(element).transform;
    animation.current?.cancel();
    animation.current = element.animate(
      [
        { transform: current },
        { transform: `rotateX(${x}deg) rotateY(${y}deg)` },
      ],
      { duration: 180, easing: 'ease-out', fill: 'forwards' },
    );
  }

  function move(event) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const box = event.currentTarget.getBoundingClientRect();

    target.current = {
      x: (0.5 - (event.clientY - box.top) / box.height) * 7,
      y: ((event.clientX - box.left) / box.width - 0.5) * 9,
    };

    if (frame.current) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      animateTo(target.current.x, target.current.y);
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    if (animation.current) animateTo(0, 0);
  }

  return (
    <div
      className="h-full min-w-0 [perspective:1100px]"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div
        ref={surface}
        className={`h-full rounded-[1.75rem] [transform-style:preserve-3d] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <section className="bg-[#fcf8f5] py-14 text-[#30272c] md:py-20">
      <div className={shell}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <h1 className={`${label} text-[#85455f]`}>{profile.aboutTitle}</h1>

            <h2 className="mt-6 max-w-3xl font-serif text-[clamp(3rem,5.6vw,6rem)] leading-[1.02] tracking-[-0.055em]">
              {aboutDetails.headline}
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-700">
              {aboutDetails.introduction}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/work" className={darkButton}>Explore my projects ↗</a>
              <a href="/experience" className={lightButton}>My experience</a>
            </div>
          </div>

          <DepthCard className="border border-[#e3d7db] bg-[#eadde1] p-3 shadow-[0_22px_55px_-32px_rgba(67,37,50,0.5)]">
            <figure className="overflow-hidden rounded-[1.25rem] bg-white">
              <img
                src="/divy-dadhich-portrait.jpg"
                alt="Divy Dadhich"
                width="768"
                height="805"
                className="aspect-[5/4] w-full object-cover object-[center_28%]"
              />
              <figcaption className="p-5">
                <p className="font-serif text-3xl">Divy Dadhich</p>
                <p className="mt-1 text-sm text-stone-600">
                  {aboutDetails.role}
                </p>
              </figcaption>
            </figure>
          </DepthCard>
        </div>

        <div className="mt-16 border-t border-stone-300 pt-9">
          <h2 className="font-serif text-4xl tracking-tight">How I work</h2>
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {aboutDetails.approach.map((item) => (
              <article key={item.title} className="border-l-2 border-[#c992a6] pl-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-7 text-stone-700">{item.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-9 max-w-3xl text-sm leading-7 text-stone-600">
            {aboutDetails.aiInterests}
          </p>
        </div>
      </div>
    </section>
  );
}

export function WorkPage() {
  return (
    <section className="bg-[#f7f5ef] py-14 text-stone-900 md:py-20">
      <div className={shell}>
        <PageTitle title={profile.projectsTitle} />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <DepthCard
              key={project.id}
              className={`${project.color} border border-black/10 p-7 md:p-10`}
            >
              <article id={project.id} className="flex h-full flex-col items-start">
                <p className={label}>{project.category}</p>

                <h2 className="my-8 font-serif text-6xl tracking-tighter md:text-7xl">
                  {project.name}<em>{project.accent}</em>
                </h2>

                <p className="leading-7">{project.description}</p>

                <ul className="my-6 flex flex-wrap gap-2">
                  {project.stack.split(' · ').map((tech) => (
                    <li key={tech} className="rounded-full border border-black/20 px-3 py-1 text-xs">
                      {tech}
                    </li>
                  ))}
                </ul>

                <a href={project.href} className={`${darkButton} mt-auto`}>
                  {project.action}
                </a>
              </article>
            </DepthCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperiencePage() {
  const [selected, setSelected] = useState(0);
  const job = experience.roles[selected];

  return (
    <section className="bg-[#35232e] py-14 text-[#fff8f4] md:py-20">
      <div className={shell}>
        <PageTitle
          title={experience.title}
          description="My work across production SaaS applications, API development, and responsive React interfaces."
        />

        <div className="grid gap-7 lg:grid-cols-[0.82fr_1.3fr] lg:gap-12">
          <div role="group" aria-label="Choose a role" className="space-y-3">
            {experience.roles.map((role, index) => (
              <button
                key={role.company}
                type="button"
                aria-pressed={selected === index}
                aria-controls="role-details"
                onClick={() => setSelected(index)}
                className={`block w-full rounded-2xl border p-5 text-left transition-colors ${focus} ${
                  selected === index
                    ? 'border-[#e8b7c9] bg-[#f4dce5] text-[#402735]'
                    : 'border-white/20 text-stone-100 hover:bg-white/5'
                }`}
              >
                <span className="block font-mono text-xs">{role.dates}</span>
                <span className="mt-2 block text-lg font-semibold">{role.company}</span>
                <span className="mt-1 block text-sm opacity-80">{role.role}</span>
              </button>
            ))}
          </div>

          <article
            id="role-details"
            aria-live="polite"
            className="rounded-[1.75rem] border border-white/15 bg-[#4a303d] p-7 shadow-xl md:p-10"
          >
            <p className="font-mono text-xs text-[#dfbdcc]">{job.dates}</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
              {job.role}
            </h2>
            <p className="mt-2 text-lg text-[#edcad8]">{job.company}</p>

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

export function EducationPage() {
  const [degree, ...remaining] = education;

  return (
    <section className="bg-[#f1e7d8] py-14 text-[#44372d] md:py-20">
      <div className={shell}>
        <PageTitle title={profile.educationTitle} />

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <DepthCard className="relative overflow-hidden border border-[#7b6049] bg-[#6e5542] p-8 text-white shadow-xl md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/15 ring-[20px] ring-white/5"
            />

            <p className="font-mono text-xs text-[#eedfc9]">{degree.date}</p>
            <h2 className="relative mt-16 max-w-sm font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              {degree.title}
            </h2>
            <p className="mt-5 border-t border-white/25 pt-5 text-[#f4e8d8]">
              {degree.detail}
            </p>
          </DepthCard>

          <div className="divide-y divide-[#d1c2ae] border-y border-[#d1c2ae]">
            {remaining.map((entry) => (
              <article
                key={entry.title}
                className="grid gap-2 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-5"
              >
                <p className="font-mono text-xs leading-6 text-[#806d5c]">
                  {entry.date || 'Credentials'}
                </p>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">{entry.title}</h2>
                  <p className="mt-1 whitespace-pre-line text-sm leading-7 text-[#41564b]">
                    {entry.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [notice, setNotice] = useState('');
  const emailRef = useRef(null);
  const links = profile.contactLinks.filter((link) => !link.href.startsWith('#'));

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice('Email address copied.');
    } catch {
      const selection = window.getSelection();
      if (selection && emailRef.current) {
        const range = document.createRange();
        range.selectNodeContents(emailRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setNotice('Select and copy the email address above.');
    }
  }

  return (
    <section className="bg-[#fff8fa] py-14 text-[#392c33] md:py-20">
      <div className={shell}>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <PageTitle title="Get in touch." description={profile.availability} />

            <p className={`${label} text-[#80576b]`}>Availability</p>
            <p className="mt-2 text-xl">{aboutDetails.availability}</p>

            <p className="mt-6 max-w-lg leading-7 text-stone-600">
              Hiring for a role? Send me the job title, team location, and the
              kind of product I’d be working on.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-[#ead6de] bg-white p-6 shadow-[0_20px_60px_-32px_rgba(91,54,71,0.35)] md:p-9">
            <p className={`${label} text-[#80576b]`}>Email</p>

            <a
              ref={emailRef}
              href={`mailto:${profile.email}`}
              className={`mt-3 block break-all text-xl font-medium tracking-tight hover:underline sm:text-2xl ${focus}`}
            >
              {profile.email}
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className={darkButton}>
                Write an email ↗
              </a>
              <button type="button" onClick={copyEmail} className={lightButton}>
                Copy email
              </button>
            </div>

            <p role="status" className="mt-2 min-h-5 text-sm text-[#80576b]">
              {notice}
            </p>

            <div className="mt-4 divide-y divide-[#eee3e7] border-t border-[#eee3e7]">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  download={link.download}
                  className={`block py-3 text-sm text-stone-700 hover:text-[#8d3c60] hover:underline ${focus}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}