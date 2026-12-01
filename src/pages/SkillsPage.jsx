import PageTitle from '../components/PageTitle';
import { skills } from '../data/data';

const levelBadgeStyles = {
  Production: 'border-[#dcc6d0] bg-white text-[#4c3641]',
  Applied: 'border-[#a74970] bg-[#a74970] text-white',
  Familiar: 'border-[#d8c4ce] bg-[#fff5f9] text-[#6d4f5d]',
  Foundational: 'border-[#d8c4ce] bg-[#fff5f9] text-[#6d4f5d]',
  Exploring: 'border-[#dfc8d3] bg-[#f8ecf1] text-[#7a4b60]',
};

export default function SkillsPage() {
  return (
    <section className="bg-[#fff8fa] py-10 text-[#2d2229] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <PageTitle
          eyebrow="Technical toolkit"
          title={skills.title}
          description={skills.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((category) => (
            <article
              key={category.name}
              className="flex flex-col rounded-[1.5rem] border border-[#ead6de] bg-white p-6 shadow-[0_16px_40px_-32px_rgba(67,37,50,0.35)]"
            >
              <div className="border-b border-[#f0e3e8] pb-4">
                <h2 className="font-serif text-2xl tracking-tight text-[#2d2229]">
                  {category.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#5e4d56]">
                  {category.summary}
                </p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item) => {
                  const showLevel =
                    category.name === 'AI' || item.level !== 'Production';

                  return (
                    <li
                      key={item.name}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
                        levelBadgeStyles[item.level] || levelBadgeStyles.Production
                      }`}
                    >
                      <span>{item.name}</span>
                      {showLevel && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                            item.level === 'Applied'
                              ? 'bg-white/20 text-white'
                              : 'bg-black/5 text-[#6d4658]'
                          }`}
                        >
                          {item.level}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
