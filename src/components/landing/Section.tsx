export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-20 py-14">
      <p className="text-amber font-mono text-xs tracking-widest uppercase">{eyebrow}</p>
      <h2 id={`${id}-t`} className="mb-6 text-2xl font-bold sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
