import { useState } from "react";
import { Wizard } from "../components/proposal/Wizard";
import { TEMPLATE_LIST, fromTemplate } from "../lib/templates";
import type { TemplateKey } from "../lib/templates";
import { useProposals } from "../lib/store";
import { useNavigate } from "@tanstack/react-router";
import * as LucideIcons from "lucide-react";

export function HomePage() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const navigate = useNavigate();
  const createProposal = useProposals(s => s.create);

  const handleQuickCreate = (key: TemplateKey) => {
    const newP = fromTemplate(key);
    const id = createProposal(newP);
    navigate({ to: "/editor/$id", params: { id } });
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--ink)]">
      <header className="border-b border-[var(--border-soft)] py-6 px-8 flex justify-between items-center bg-[var(--paper)]">
        <div className="font-display font-bold text-xl tracking-tight text-[var(--accent)]">
          Gerador de Propostas Comerciais
        </div>
        <button onClick={() => setIsWizardOpen(true)} className="bg-[var(--accent)] text-black font-bold px-6 py-2 rounded-full text-sm hover:opacity-90">
          Nova Proposta
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold mb-6 tracking-tight">Venda com mais autoridade.</h1>
          <p className="text-xl text-[var(--ink-dim)] max-w-2xl mx-auto">
            Crie propostas comerciais premium em minutos. Sem perder tempo com formatação no Word. Escolha um template abaixo ou use o nosso criador guiado.
          </p>
          <div className="mt-8 flex justify-center items-center gap-6">
            <button onClick={() => setIsWizardOpen(true)} className="bg-[var(--accent)] text-black font-bold px-8 py-3 rounded-full hover:opacity-90 transition-transform hover:scale-105 shadow-xl">
              Usar Criador Guiado
            </button>
          </div>
        </div>

        <div className="paper rounded-3xl p-10 shadow-2xl relative overflow-hidden border border-[var(--border-soft)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)] opacity-5 blur-[100px] rounded-full pointer-events-none" />
          
          <h2 className="text-2xl font-bold font-display mb-8">Templates de Alta Conversão</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {TEMPLATE_LIST.map(t => {
              const Icon = LucideIcons[t.iconKey as keyof typeof LucideIcons] as React.FC<any>;
              return (
                <button
                  key={t.key}
                  onClick={() => handleQuickCreate(t.key as TemplateKey)}
                  className="flex flex-col text-left p-6 rounded-2xl bg-[var(--paper-2)] border border-[var(--border-soft)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all group"
                >
                  <div className="bg-[var(--paper)] w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:text-[var(--accent)]">
                    {Icon && <Icon size={24} />}
                  </div>
                  <div className="font-bold mb-2">{t.label}</div>
                  <div className="text-sm text-[var(--ink-dim)] leading-relaxed">{t.description}</div>
                  <div className="mt-4 text-[var(--accent)] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Usar este →
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </main>

      <Wizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </div>
  );
}
