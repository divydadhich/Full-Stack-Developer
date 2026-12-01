import { useEffect } from 'react';
import Navbar from './components/Navbar';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import EducationPage from './pages/EducationPage';
import ExperiencePage from './pages/ExperiencePage';
import HomePage from './pages/HomePage';
import SkillsPage from './pages/SkillsPage';
import WorkPage from './pages/WorkPage';
import { portfolioNav } from './data/data';

const pages = {
  '/': HomePage,
  '/about': AboutPage,
  '/work': WorkPage,
  '/skills': SkillsPage,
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
    <div className="min-h-screen bg-[#fffcfd] font-sans text-[#2d2229] selection:bg-[#f1c9d8]">
      <a
        href="#page-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow-md"
      >
        Skip to content
      </a>

      <Navbar path={path} />

      <main id="page-content" tabIndex={-1}>
        {Page ? (
          <Page />
        ) : (
          <section className="mx-auto w-[90%] max-w-[1280px] py-24">
            <h1 className="font-serif text-5xl">Page not found</h1>
            <a
              href="/"
              className="mt-6 inline-block border-b border-current pb-1 text-sm font-semibold hover:text-[#944367]"
            >
              Return home
            </a>
          </section>
        )}
      </main>
    </div>
  );
}
