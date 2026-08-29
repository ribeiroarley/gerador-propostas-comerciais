import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Props {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function Group({ title, children, defaultOpen = false }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--border-soft)] last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 px-4 hover:bg-[var(--paper-2)] transition-colors text-left"
      >
        <span className="font-bold text-[var(--ink)] tracking-wide text-sm uppercase">{title}</span>
        {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
      </button>
      {isOpen && <div className="p-4 pt-0 flex flex-col gap-4">{children}</div>}
    </div>
  );
}
