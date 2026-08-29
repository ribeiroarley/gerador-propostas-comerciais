interface Props {
  number: string;
  title: string;
}

export function SectionHeader({ number, title }: Props) {
  return (
    <div className="mb-12">
      <div className="font-mono text-sm tracking-widest text-[var(--ink-dim)] uppercase mb-2 flex items-center gap-4">
        <span className="text-[var(--accent)] font-bold">{number}</span>
        <div className="h-px bg-[var(--border-soft)] flex-grow" />
      </div>
      <h2 className="text-4xl font-display font-bold leading-tight">
        {title}
      </h2>
    </div>
  );
}
