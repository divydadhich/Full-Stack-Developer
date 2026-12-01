import { useEffect, useRef, useState } from 'react';
import { experience, hero, skills } from '../data/data';
import './portfolio-sections.css';

const poseEntries = Object.entries(hero.poses);
const touchCycle = ['idle_front', 'wave', 'look_left', 'look_right'];

function useAvatarMotion(sectionRef, imageRef, dotRef, ready) {
  const [pose, setPose] = useState('idle_front');

  useEffect(() => {
    if (!ready) return;

    const section = sectionRef.current;
    const image = imageRef.current;
    const dot = dotRef.current;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let frame = 0;
    let timeout = 0;
    let interval = 0;
    let zone = 'idle_front';
    let pointer = null;
    let restPoint = null;
    let dotX = 0;
    let dotY = 0;
    let onScreen = true;

    function reset() {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
      window.cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      restPoint = null;
      zone = 'idle_front';
      dot.hidden = true;
      setPose('idle_front');
    }

    function configure() {
      reset();
      if (!onScreen || document.hidden) return;

      if (!mouse.matches) {
        if (reduced.matches) return;

        let index = 0;
        interval = window.setInterval(() => {
          index = (index + 1) % touchCycle.length;
          setPose(touchCycle[index]);
        }, 2800);
      } else if (!reduced.matches) {
        setPose('wave');
        timeout = window.setTimeout(() => setPose('idle_front'), 1500);
      }
    }

    function updatePose(x, y) {
      const box = image.getBoundingClientRect();

      // Ignore transparent padding around the illustrated character.
      const left = box.left + box.width * 0.18;
      const right = box.right - box.width * 0.18;
      const top = box.top + box.height * 0.08;
      const bottom = box.bottom - box.height * 0.04;
      const buffer = Math.min(14, box.width * 0.025);
      const exitMargin = zone === 'caught' ? buffer : 0;

      let next = 'idle_front';

      if (
        x >= left - exitMargin && x <= right + exitMargin &&
        y >= top - exitMargin && y <= bottom + exitMargin
      ) {
        next = 'caught';
      } else if (x < left - (zone === 'look_left' ? 0 : buffer)) {
        next = 'look_left';
      } else if (x > right + (zone === 'look_right' ? 0 : buffer)) {
        next = 'look_right';
      }

      if (next !== zone) {
        window.clearTimeout(timeout);
        zone = next;
        restPoint = null;
        setPose(next);
      }

      if (next === 'caught') {
        const moved =
          !restPoint || Math.hypot(x - restPoint.x, y - restPoint.y) > 10;

        if (moved) {
          restPoint = { x, y };
          window.clearTimeout(timeout);
          setPose('caught');
          timeout = window.setTimeout(() => setPose('wave'), 1500);
        }
      }
    }

    function renderFrame() {
      frame = 0;
      if (!pointer) return;

      updatePose(pointer.x, pointer.y);
      if (reduced.matches) return;

      const bounds = section.getBoundingClientRect();
      const targetX = pointer.x - bounds.left;
      const targetY = pointer.y - bounds.top;

      if (dot.hidden) {
        dotX = targetX;
        dotY = targetY;
        dot.hidden = false;
      } else {
        dotX += (targetX - dotX) * 0.22;
        dotY += (targetY - dotY) * 0.22;
      }

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;

      if (Math.abs(targetX - dotX) + Math.abs(targetY - dotY) > 0.4) {
        frame = window.requestAnimationFrame(renderFrame);
      }
    }

    function move(event) {
      if (!mouse.matches || !onScreen || document.hidden) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(renderFrame);
    }

    function leave() {
      if (mouse.matches) reset();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (onScreen !== entry.isIntersecting) {
        onScreen = entry.isIntersecting;
        configure();
      }
    });

    observer.observe(section);
    section.addEventListener('mousemove', move, { passive: true });
    section.addEventListener('mouseleave', leave);
    document.addEventListener('visibilitychange', configure);
    mouse.addEventListener('change', configure);
    reduced.addEventListener('change', configure);
    configure();

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      window.clearInterval(interval);
      window.cancelAnimationFrame(frame);
      section.removeEventListener('mousemove', move);
      section.removeEventListener('mouseleave', leave);
      document.removeEventListener('visibilitychange', configure);
      mouse.removeEventListener('change', configure);
      reduced.removeEventListener('change', configure);
    };
  }, [sectionRef, imageRef, dotRef, ready]);

  return pose;
}

export function Hero() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const dotRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function preload() {
      try {
        await Promise.all(
          poseEntries.map(async ([, state]) => {
            const image = new Image();
            image.src = state.image;
            await image.decode();
          })
        );

        if (active) setReady(true);
      } catch {
        // Keep the existing portrait visible if a pose file is missing.
        if (active) setReady(false);
      }
    }

    preload();
    return () => { active = false; };
  }, []);

  const pose = useAvatarMotion(sectionRef, imageRef, dotRef, ready);

  const pill =
    'inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 ' +
    'text-sm font-medium shadow-[0_8px_30px_rgba(92,48,69,0.09)]';

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="divy-stage relative isolate overflow-hidden text-[#30232c]"
    >
      <header className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
        <a
          href="#top"
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
        >
          {hero.firstName} {hero.surname} / {hero.role}
        </a>

        <nav aria-label="Main navigation" className="flex flex-wrap gap-4 sm:gap-7">
          {hero.navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="py-1 text-[10px] font-medium uppercase tracking-[0.18em] hover:text-[#a5446b]"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="divy-arrive relative mx-auto grid max-w-[1360px] items-center gap-3 px-6 pt-10 md:min-h-[min(720px,84svh)] md:grid-cols-[0.87fr_1.13fr] md:gap-0 md:px-12 md:pt-0">
        <div className="relative z-10 md:pb-10">
          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.5rem,9vw,9.5rem)] font-normal leading-[0.87] tracking-[-0.07em]"
          >
            {hero.firstName}
            <span className="mt-1 block text-[#c97595]">{hero.surname}</span>
          </h1>

          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-[#715861]">
            {hero.role}
          </p>

          <div className="mt-6 min-h-12 md:mt-9">
            {ready && pose !== 'look_right' && (
              <a
                href={hero.welcomeHref}
                className={`${pill} ${
                  pose === 'wave'
                    ? 'bg-[#a74970] text-white hover:bg-[#8c385d]'
                    : 'bg-white text-[#58424d]'
                }`}
              >
                {hero.poses[pose].message}
              </a>
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[690px] self-end">
          <div
            ref={imageRef}
            role="img"
            aria-label={hero.avatarAlt}
            className="relative aspect-square w-full"
          >
            {!ready && (
              <img
                src={hero.poses.idle_front.image}
                alt=""
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            )}

            {ready && (
              <div className="divy-breathe absolute inset-0">
                {poseEntries.map(([key, state]) => (
                  <img
                    key={key}
                    src={state.image}
                    alt=""
                    draggable={false}
                    className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-200 motion-reduce:transition-none ${
                      pose === key ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {ready && pose === 'look_right' && (
            <span
              className={`${pill} pointer-events-none absolute right-0 top-0 z-10 max-w-[13rem] bg-white text-[#58424d] md:top-[25%]`}
            >
              {hero.poses.look_right.message}
            </span>
          )}
        </div>
      </div>

      <span
        ref={dotRef}
        hidden
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 motion-reduce:hidden"
      >
        <span className="block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e9a0ba] shadow-[0_0_12px_4px_rgba(232,147,180,0.42)]" />
      </span>
    </section>
  );
}

export function Skills() {
  return (
    <section
      id="services"
      aria-labelledby="skills-title"
      className="scroll-mt-20 overflow-hidden bg-[#ecd8cf] px-6 py-16 text-[#402c29] md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between border-b border-[#402c29]/20 pb-5">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#946b5e]">
              Technical toolkit
            </p>
            <h2 id="skills-title" className="font-serif text-5xl leading-none tracking-tight md:text-7xl">
              {skills.title}
            </h2>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-[#402c29]/15 bg-[#402c29]/15 md:grid-cols-2 lg:grid-cols-6">
          {skills.categories.map((category, index) => (
            <article
              key={category.name}
              className={`group min-h-52 bg-[#f8eee8] p-6 md:p-7 ${
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em]">{category.name}</h3>
              </div>

              <ul className="grid gap-2.5">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-base font-medium text-[#5f4943]"
                  >
                    <span className="h-px w-4 bg-[#b18a7e] motion-safe:transition-all group-hover:w-7" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const timeline = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add('divy-reveal');
          observer.unobserve(target);
        });
      },
      { threshold: 0.15 }
    );

    Array.from(timeline.current.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-20 bg-[#35232e] px-6 py-16 text-[#fff8f4] md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid items-end gap-5 border-b border-[#edf1e8]/20 pb-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#b9cbb5]">
              Professional journey
            </p>
            <h2 id="experience-title" className="font-serif text-5xl leading-none tracking-tight md:text-7xl">
              {experience.title}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#c7d1c4]">
            Production experience across SaaS, voice products and MERN applications.
          </p>
        </div>

        <ol ref={timeline} className="divide-y divide-[#edf1e8]/15 border-y border-[#edf1e8]/15">
          {experience.roles.map((job) => (
            <li
              key={job.company}
              className="grid gap-6 py-8 opacity-100 md:grid-cols-[9rem_1fr] md:gap-10 md:py-10"
            >
              <div>
                <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.12em] text-[#b9cbb5]">
                  {job.dates}
                </p>
              </div>

              <article>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{job.role}</h3>
                <p className="mt-1 font-serif text-xl italic text-[#bed0b9]">{job.company}</p>

                <ul className="mt-5 grid gap-3 text-sm leading-6 text-[#d4dcd1] md:grid-cols-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="border-l border-[#91a98e]/70 pl-4">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}