import DepthCard from '../components/DepthCard';
import { aboutDetails, hero, profile } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

export default function AboutPage() {
  return (
    <section className="bg-[#fffcfd] py-10 text-[#2d2229] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <div className="grid items-center gap-8 lg:grid-cols-[1.22fr_0.78fr] lg:gap-12">
          <div className="motion-safe:animate-divy-enter">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.17em] text-[#854962]">
              {profile.aboutTitle}
            </p>

            <h1 className="mt-4 max-w-[19ch] font-serif text-[clamp(2.2rem,4.1vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.045em] text-[#2d2229]">
              {aboutDetails.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#5e4d56] sm:text-lg sm:leading-8">
              {aboutDetails.introduction}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/work"
                className={`inline-flex items-center justify-center rounded-full bg-[#352730] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#643d50] ${focusRing}`}
              >
                Explore my projects ↗
              </a>
              <a
                href="/experience"
                className={`inline-flex items-center justify-center rounded-full border border-[#dcc9d1] bg-white px-6 py-3 text-sm font-medium text-[#352730] transition-colors hover:border-[#ac5378] hover:bg-[#fff4f8] ${focusRing}`}
              >
                My experience
              </a>
            </div>
          </div>

          <DepthCard
            wrapperClassName="mx-auto w-full max-w-[400px] lg:max-w-none"
            className="border border-[#eadde3] bg-[#f8eaf0] p-3 shadow-[0_22px_55px_-32px_rgba(67,37,50,0.42)]"
          >
            <figure className="overflow-hidden rounded-[1.25rem] bg-[#fff9fb]">
              <div className="relative flex items-end justify-center bg-[radial-gradient(circle_at_50%_46%,#f4d7e4_0%,#fdf1f6_58%,#fff9fb_86%)] px-4 pt-5">
                <img
                  src={hero.poses.idle_front.image}
                  alt={hero.avatarAlt}
                  width="640"
                  height="640"
                  className="h-60 w-full object-contain object-bottom sm:h-72 lg:h-[300px]"
                />
              </div>
              <figcaption className="border-t border-[#efe2e8] bg-white px-5 py-4">
                <p className="font-serif text-2xl text-[#2d2229] sm:text-3xl">
                  Divy Dadhich
                </p>
                <p className="mt-0.5 text-sm text-[#6d5963]">
                  {aboutDetails.role}
                </p>
              </figcaption>
            </figure>
          </DepthCard>
        </div>

        <div className="mt-14 border-t border-[#eadde3] pt-10 md:mt-16">
          <h2 className="font-serif text-3xl tracking-tight text-[#2d2229] sm:text-4xl">
            How I work
          </h2>

          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {aboutDetails.approach.map((item) => (
              <article
                key={item.title}
                className="border-l-2 border-[#c992a6] pl-5"
              >
                <h3 className="text-lg font-semibold text-[#2d2229]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5e4d56] sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-2xl border border-[#eadde3] bg-[#fff7fa] px-5 py-4 text-sm leading-7 text-[#5e4d56]">
            {aboutDetails.aiInterests}
          </p>
        </div>
      </div>
    </section>
  );
}
