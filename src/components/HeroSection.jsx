import { lazy, Suspense } from 'react';

const AvatarScene = lazy(() => import('./AvatarScene'));

export default function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-20 bg-[#eee9df] text-[#252d29]">
      <div className="mx-auto grid w-[90%] max-w-7xl items-center gap-6 py-12 md:grid-cols-[1fr_1.1fr] md:py-20">
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[.17em]">Full stack developer · MERN</p>
          <h1 id="hero-title" className="text-[clamp(4rem,8.5vw,8.5rem)] font-semibold leading-[.89] tracking-[-.075em]">
            Divy<br/><em className="font-serif font-normal text-[#586c60]">Dadhich.</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed">I build React interfaces, secure APIs and real-time features for web applications.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
            <a href="#work" className="rounded-full bg-[#26382d] px-6 py-3 text-white hover:bg-[#384f41]">Explore my projects ↘</a>
            <a href="/Divy_MERN_Dev_Resume.pdf" download className="underline underline-offset-4">Download résumé</a>
          </div>
        </div>
        <div className="relative isolate aspect-[1.12] w-full overflow-hidden">
          <img src="/divy-dadhich-portrait.jpg" alt="Divy Dadhich" className="absolute inset-0 mx-auto h-full w-auto rounded-lg object-contain"/>
          <Suspense fallback={null}><AvatarScene/></Suspense>
        </div>
      </div>
    </section>
  );
}



