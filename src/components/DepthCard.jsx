import { useEffect, useRef } from 'react';

/*
 * Restrained 2-axis perspective tilt for mouse pointers.
 * Touch and keyboard users get the same content and links without tilt interference.
 */
export default function DepthCard({ children, className = '', wrapperClassName = '' }) {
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
        { transform: current === 'none' ? 'rotateX(0deg) rotateY(0deg)' : current },
        { transform: `rotateX(${x}deg) rotateY(${y}deg)` },
      ],
      { duration: 200, easing: 'ease-out', fill: 'forwards' }
    );
  }

  function move(event) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const box = event.currentTarget.getBoundingClientRect();

    target.current = {
      x: (0.5 - (event.clientY - box.top) / box.height) * 5,
      y: ((event.clientX - box.left) / box.width - 0.5) * 7,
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
      className={`min-w-0 [perspective:1100px] ${wrapperClassName}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div
        ref={surface}
        className={`rounded-[1.75rem] [transform-style:preserve-3d] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
