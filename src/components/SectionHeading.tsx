type SectionHeadingProps = {
  id: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
        <span className="mr-3 inline-block h-6 w-1 rounded-full bg-accent align-[-2px]" aria-hidden="true" />
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
    </div>
  );
}
