import { useEffect, useRef, useState } from 'react';
import { portfolioNav } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

export default function Navbar({ path }) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const panelRef = useRef(null);

  function closeMenu({ returnFocus = false } = {}) {
    setOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu({ returnFocus: true });
      }
    }

    function onPointerDown(event) {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target)
      ) {
        closeMenu({ returnFocus: true });
      }
    }

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const isHome = path === '/';

  return (
    <header
      className={`relative z-30 border-b text-[#30232c] ${
        isHome
          ? 'border-[#eadde3]/70 bg-[#fffafd]/90 backdrop-blur-sm'
          : 'border-[#eadfe3] bg-[#fffafb]'
      }`}
    >
      <div className="mx-auto flex min-h-[68px] w-[90%] max-w-[1280px] items-center justify-between gap-4 py-3">
        <a
          href="/"
          className={`w-fit font-serif text-xl tracking-tight sm:text-2xl ${focusRing}`}
        >
          Divy Dadhich<span className="text-[#ac5378]">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex lg:gap-7">
          {portfolioNav.map((item) => {
            const active = path === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`border-b-2 py-1.5 text-sm transition-colors ${focusRing} ${
                  active
                    ? 'border-[#ac5378] font-semibold text-[#783651]'
                    : 'border-transparent text-[#5d4a54] hover:text-[#2d2229]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => {
            if (open) {
              closeMenu({ returnFocus: true });
            } else {
              setOpen(true);
            }
          }}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dfd0d7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#352730] transition-colors hover:border-[#ac5378] hover:bg-[#fff4f8] md:hidden ${focusRing}`}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true" className="text-sm leading-none">
            {open ? '✕' : '☰'}
          </span>
        </button>
      </div>

      {/* Mobile navigation panel */}
      {open && (
        <div
          id="mobile-nav-panel"
          ref={panelRef}
          className="absolute inset-x-0 top-full z-40 border-b border-[#eadfe3] bg-[#fffafb] shadow-[0_20px_40px_-24px_rgba(48,35,44,0.35)] motion-safe:animate-panel-reveal md:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto w-[90%] max-w-[1280px] py-4">
            <ul className="grid gap-1">
              {portfolioNav.map((item) => {
                const active = path === item.href;

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => closeMenu({ returnFocus: false })}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors ${focusRing} ${
                        active
                          ? 'bg-[#f6e2ea] font-semibold text-[#6f304a]'
                          : 'text-[#42323b] hover:bg-[#fff1f6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#854962]">
                          Current
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
