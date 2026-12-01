export default function PageTitle({ eyebrow, title, description, className = '' }) {
  return (
    <div className={`mb-10 max-w-3xl motion-safe:animate-divy-enter md:mb-12 ${className}`}>
      {eyebrow && (
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.17em] text-[#854962]">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-[clamp(2.85rem,6.2vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.055em]">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 opacity-85 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
