import { useCallback, useEffect, useRef, useState } from 'react';
import { hero } from '../data/data';

const poseEntries = Object.entries(hero.poses);

function useAvatarMotion(sectionRef, imageRef, dotRef, ready) {
  const [pose, setPose] = useState('idle_front');
  const [isTouch, setIsTouch] = useState(false);
  const waveTimerRef = useRef(0);

  const triggerWave = useCallback(() => {
    window.clearTimeout(waveTimerRef.current);
    setPose('wave');
    waveTimerRef.current = window.setTimeout(() => {
      setPose('idle_front');
    }, 2400);
  }, []);

  useEffect(() => {
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerType = () => setIsTouch(!mouse.matches);
    syncPointerType();
    mouse.addEventListener('change', syncPointerType);
    return () => mouse.removeEventListener('change', syncPointerType);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const section = sectionRef.current;
    const image = imageRef.current;
    const dot = dotRef.current;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let frame = 0;
    let timeout = 0;
    let zone = 'idle_front';
    let pointer = null;
    let restPoint = null;
    let dotX = 0;
    let dotY = 0;
    let onScreen = true;

    function reset() {
      window.clearTimeout(timeout);
      window.clearTimeout(waveTimerRef.current);
      window.cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      restPoint = null;
      zone = 'idle_front';
      if (dot) dot.hidden = true;
      setPose('idle_front');
    }

    function configure() {
      reset();
      if (!onScreen || document.hidden) return;

      if (mouse.matches && !reduced.matches) {
        setPose('wave');
        timeout = window.setTimeout(() => setPose('idle_front'), 1500);
      }
    }

    function updatePose(x, y) {
      if (!image) return;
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
        x >= left - exitMargin &&
        x <= right + exitMargin &&
        y >= top - exitMargin &&
        y <= bottom + exitMargin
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
      if (!pointer || !section || !dot) return;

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

    if (section) {
      observer.observe(section);
      section.addEventListener('mousemove', move, { passive: true });
      section.addEventListener('mouseleave', leave);
    }
    document.addEventListener('visibilitychange', configure);
    mouse.addEventListener('change', configure);
    reduced.addEventListener('change', configure);
    configure();

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      window.clearTimeout(waveTimerRef.current);
      window.cancelAnimationFrame(frame);
      if (section) {
        section.removeEventListener('mousemove', move);
        section.removeEventListener('mouseleave', leave);
      }
      document.removeEventListener('visibilitychange', configure);
      mouse.removeEventListener('change', configure);
      reduced.removeEventListener('change', configure);
    };
  }, [sectionRef, imageRef, dotRef, ready]);

  return { pose, isTouch, triggerWave };
}

export default function HeroSection() {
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
        if (active) setReady(false);
      }
    }

    preload();
    return () => {
      active = false;
    };
  }, []);

  const { pose, isTouch, triggerWave } = useAvatarMotion(
    sectionRef,
    imageRef,
    dotRef,
    ready
  );

  const pill =
    'inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 ' +
    'text-sm font-medium shadow-[0_8px_30px_rgba(92,48,69,0.09)] transition-colors ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#fffdfd] bg-divy-stage text-[#30232c]"
    >
      <div className="mx-auto grid w-[90%] max-w-[1280px] items-center gap-4 pt-6 motion-safe:animate-divy-enter sm:pt-8 md:min-h-[min(660px,82svh)] md:grid-cols-[0.88fr_1.12fr] md:gap-2 md:pt-4">
        <div className="relative z-10 md:pb-8">
          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.15rem,8.4vw,8.75rem)] font-normal leading-[0.88] tracking-[-0.065em]"
          >
            {hero.firstName}
            <span className="mt-1 block text-[#c97595]">{hero.surname}</span>
          </h1>

          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#715861] sm:mt-5">
            {hero.role}
          </p>

          <div className="mt-5 min-h-12 md:mt-8">
            {isTouch ? (
              pose === 'wave' ? (
                <a
                  href={hero.welcomeHref}
                  className={`${pill} bg-[#a74970] text-white hover:bg-[#8c385d]`}
                >
                  {hero.poses.wave.message} · About me ↗
                </a>
              ) : (
                <button
                  type="button"
                  onClick={triggerWave}
                  className={`${pill} bg-white text-[#58424d] hover:bg-[#fff3f7] active:scale-[0.98]`}
                >
                  {hero.touchPrompt}
                </button>
              )
            ) : (
              ready &&
              pose !== 'look_right' && (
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
              )
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[440px] self-end sm:max-w-[520px] md:max-w-[640px]">
          <div
            ref={imageRef}
            role={isTouch ? 'button' : 'img'}
            tabIndex={isTouch ? 0 : undefined}
            aria-label={
              isTouch ? `${hero.avatarAlt}. ${hero.touchPrompt}` : hero.avatarAlt
            }
            onClick={isTouch ? triggerWave : undefined}
            onKeyDown={
              isTouch
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      triggerWave();
                    }
                  }
                : undefined
            }
            className={`relative aspect-square w-full ${
              isTouch
                ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]'
                : ''
            }`}
          >
            {!ready && (
              <img
                src={hero.poses.idle_front.image}
                alt=""
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            )}

            {ready && (
              <div className="absolute inset-0 origin-bottom motion-safe:animate-divy-breath">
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

          {!isTouch && ready && pose === 'look_right' && (
            <span
              className={`${pill} pointer-events-none absolute right-0 top-2 z-10 max-w-[13rem] bg-white text-[#58424d] md:top-[24%]`}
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
