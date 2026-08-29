import type { Proposal } from "../../lib/proposal";
import { fmtBRL, fmtDateLong, valueStackSum, pricePerDay, addDaysIso } from "../../lib/proposal";
import { SectionHeader } from "./SectionHeader";
import { ShieldCheck, User } from "lucide-react";
import React from "react";

interface Props {
  p: Proposal;
}

export function ProposalPreview({ p }: Props) {
  const getLightTextOnAccent = (hex: string) => {
    // Cálculo simples de contraste
    const color = hex.charAt(0) === '#' ? hex.substring(1, 7) : hex;
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#000000' : '#ffffff';
  };

  const accentText = getLightTextOnAccent(p.accent);

  const renderCover = () => (
    <div className="a4-page paper-radial flex flex-col justify-between">
      <div>
        <div className="mb-16">
          {p.logoDataUrl ? (
            <img src={p.logoDataUrl} alt={p.company} className="max-h-12 max-w-[200px] object-contain" />
          ) : (
            <span className="wordmark text-2xl text-[var(--accent)]">{p.company}</span>
          )}
        </div>
        <div className="max-w-[160mm]">
          <span className="chip-accent mb-6 tracking-wide uppercase text-xs">
            {p.coverEyebrow}
          </span>
          <h1 className="text-[52px] font-display font-bold leading-[1.1] mb-6">
            {p.coverHeadline}
          </h1>
          <p className="text-xl text-[var(--ink-dim)] leading-relaxed max-w-[140mm]">
            {p.coverSubtitle}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-8 border-t border-[var(--border-soft)] pt-8 mt-12 text-sm">
        <div>
          <span className="block text-[var(--ink-dim)] mb-1 uppercase tracking-wider text-[10px]">Preparado para</span>
          <span className="font-bold block">{p.clientName}</span>
          <span className="text-[var(--ink-dim)]">{p.clientCompany}</span>
        </div>
        <div>
          <span className="block text-[var(--ink-dim)] mb-1 uppercase tracking-wider text-[10px]">Pela Empresa</span>
          <span className="font-bold block">{p.consultant}</span>
          <span className="text-[var(--ink-dim)]">{p.consultantRole}</span>
        </div>
        <div>
          <span className="block text-[var(--ink-dim)] mb-1 uppercase tracking-wider text-[10px]">Data</span>
          <span className="font-bold block">{fmtDateLong(p.proposalDate)}</span>
        </div>
        <div>
          <span className="block text-[var(--ink-dim)] mb-1 uppercase tracking-wider text-[10px]">Válida até</span>
          <span className="font-bold block">{fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}</span>
        </div>
      </div>
    </div>
  );

  const renderDiagnosis = () => (
    <div className="a4-page flex flex-col justify-center">
      <SectionHeader number="01" title="Diagnóstico" />
      <div className="text-lg leading-relaxed text-[var(--ink)] mb-12 whitespace-pre-wrap max-w-[150mm]">
        {p.diagnosisText}
      </div>
      {p.monthlyPainCost > 0 && (
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="paper p-6 rounded-2xl flex flex-col items-center text-center">
            <span className="text-sm text-[var(--ink-dim)] uppercase tracking-wider mb-2">Custo Mensal Estimado</span>
            <span className="text-3xl font-mono font-bold">{fmtBRL(p.monthlyPainCost)}</span>
          </div>
          <div className="paper p-6 rounded-2xl flex flex-col items-center text-center">
            <span className="text-sm text-[var(--ink-dim)] uppercase tracking-wider mb-2">Projeção em 6 Meses</span>
            <span className="text-3xl font-mono font-bold text-[var(--ink-dim)]">{fmtBRL(p.monthlyPainCost * 6)}</span>
          </div>
          <div className="paper p-6 rounded-2xl flex flex-col items-center text-center border-[var(--accent)] border-2 relative">
            <div className="absolute -top-3 bg-[var(--accent)] px-3 py-1 rounded-full text-xs font-bold" style={{ color: accentText }}>
              Risco Anual
            </div>
            <span className="text-sm text-[var(--ink-dim)] uppercase tracking-wider mb-2 mt-2">Custo em 12 Meses</span>
            <span className="text-3xl font-mono font-bold text-[var(--accent)]">{fmtBRL(p.monthlyPainCost * 12)}</span>
          </div>
        </div>
      )}
    </div>
  );

  const renderMethod = () => (
    <div className="a4-page flex flex-col justify-center">
      <SectionHeader number="02" title={p.methodName} />
      <div className="text-lg leading-relaxed text-[var(--ink-dim)] mb-12 max-w-[150mm]">
        {p.methodIntro}
      </div>
      
      <div className="mb-16">
        <h3 className="text-sm uppercase tracking-widest text-[var(--ink-dim)] mb-6">Pilares do Método</h3>
        <div className="flex flex-wrap gap-4">
          {p.methodSteps.map((s, i) => (
            <div key={s.id} className="chip">
              <span className="text-[var(--accent)] mr-2 font-mono">{(i + 1).toString().padStart(2, '0')}</span>
              {s.title}
            </div>
          ))}
        </div>
      </div>

      {p.milestones.length > 0 && (
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--ink-dim)] mb-6">Timeline de Execução</h3>
          <div className="flex items-center w-full">
            {p.milestones.map((m, i) => (
              <React.Fragment key={m.id}>
                <div className="flex flex-col items-center text-center max-w-[120px] flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-[var(--accent)] mb-3" />
                  <span className="text-sm font-medium leading-tight">{m.title}</span>
                </div>
                {i < p.milestones.length - 1 && (
                  <div className="h-px bg-[var(--accent)] flex-grow opacity-50 mb-8 mx-2" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderValueStack = () => {
    const mainItems = p.deliverables.filter(d => !d.bonus);
    const bonusItems = p.deliverables.filter(d => d.bonus);
    const totalValue = valueStackSum(p);

    return (
      <div className="a4-page flex flex-col justify-center">
        <SectionHeader number="03" title="Value Stack" />
        
        <div className="flex flex-col gap-5 mb-8">
          {mainItems.map(d => (
            <div key={d.id} className="flex items-end text-lg">
              <div className="flex-shrink-0 max-w-[110mm]">
                <div className="gold-check font-bold">{d.title}</div>
                {d.desc && <div className="text-sm text-[var(--ink-dim)] ml-6 mt-1">{d.desc}</div>}
              </div>
              <div className="dot-lead mx-4"></div>
              <div className="font-mono flex-shrink-0 text-right w-32">{fmtBRL(d.value)}</div>
            </div>
          ))}
        </div>

        {bonusItems.length > 0 && (
          <div className="mt-8 flex flex-col gap-4">
            <h3 className="text-sm uppercase tracking-widest text-[var(--accent)] font-bold mb-2">Bônus Inclusos</h3>
            {bonusItems.map(d => (
              <div key={d.id} className="bonus-card p-4 rounded-xl flex items-center justify-between">
                <div>
                  <div className="font-bold flex items-center gap-2">
                    <span className="text-xl">🎁</span> {d.title}
                  </div>
                  {d.desc && <div className="text-sm text-[var(--ink-dim)] mt-1 ml-8">{d.desc}</div>}
                </div>
                <div className="text-right">
                  <div className="text-sm text-[var(--ink-dim)] line-through">{fmtBRL(d.value)}</div>
                  <div className="text-[var(--accent)] font-bold text-sm">Incluso nesta proposta</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-8 border-t border-[var(--border-soft)] flex justify-between items-center">
          <span className="text-lg text-[var(--ink-dim)]">Valor total se contratado separadamente:</span>
          <span className="text-2xl font-mono text-[var(--ink-dim)] line-through">{fmtBRL(totalValue)}</span>
        </div>
      </div>
    );
  };

  const renderProof = () => (
    <div className="a4-page flex flex-col justify-center">
      <SectionHeader number="04" title="Quem Propõe" />
      
      <div className="flex gap-8 mb-12">
        <div className="w-24 h-24 rounded-full bg-[var(--paper-2)] border border-[var(--border-soft)] flex items-center justify-center flex-shrink-0 text-[var(--accent)]">
          <User size={40} />
        </div>
        <div>
          <h3 className="text-2xl font-bold font-display">{p.consultant}</h3>
          <p className="text-[var(--accent)] mb-4">{p.consultantRole}</p>
          <p className="text-[var(--ink-dim)] leading-relaxed max-w-[120mm]">{p.bioText}</p>
          <p className="text-sm font-mono mt-4 text-[var(--ink-dim)]">{p.bioCredentials}</p>
        </div>
      </div>

      <div className="chip-accent justify-center w-full py-4 text-lg mb-12 font-bold tracking-wide">
        {p.metricsLine}
      </div>

      {p.testimonials.length > 0 && (
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--ink-dim)] mb-6">Resultados Gerados</h3>
          <div className="grid grid-cols-1 gap-6">
            {p.testimonials.map(t => (
              <div key={t.id} className="paper p-6 rounded-2xl relative">
                <div className="absolute top-4 right-6 text-4xl text-[var(--border-soft)] font-serif">"</div>
                <p className="text-[var(--ink)] italic mb-4 pr-8">"{t.text}"</p>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-[var(--ink-dim)]">{t.company}</div>
                  </div>
                  <div className="text-[var(--accent)] font-bold text-sm bg-[var(--paper-2)] px-3 py-1 rounded-full border border-[var(--accent)]">
                    {t.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderInvestment = () => {
    const totalValue = valueStackSum(p);
    let investText = "";
    if (p.payMode === "cartao") investText = `${p.cardCount}x de ${fmtBRL(p.cardInstallment)}`;
    else if (p.payMode === "boleto") investText = `${p.boletoCount}x de ${fmtBRL(p.boletoInstallment)}`;
    else investText = `${fmtBRL(p.pixValue * (1 - p.pixDiscount / 100))} à vista no Pix`;

    return (
      <div className="a4-page paper-radial flex flex-col justify-center text-center">
        <div className="text-sm uppercase tracking-widest text-[var(--ink-dim)] mb-4">Investimento</div>
        
        <div className="mb-8">
          <span className="text-[var(--ink-dim)] text-xl line-through">{fmtBRL(totalValue)}</span>
          <span className="block text-sm text-[var(--ink-dim)] mt-1">{p.fullPriceText}</span>
        </div>

        <div className="invest-card rounded-3xl p-12 max-w-[140mm] mx-auto mb-8 shadow-2xl">
          <h2 className="text-4xl font-bold font-mono text-white mb-2">{investText}</h2>
          {p.payMode === "pix" && p.pixDiscount > 0 && (
            <div className="text-[var(--accent)] font-medium mt-2">Inclui {p.pixDiscount}% de desconto</div>
          )}
        </div>

        <div className="flex justify-center mb-12">
          <span className="chip-accent text-lg px-6 py-2">
            Menos de {fmtBRL(pricePerDay(p))} por dia
          </span>
        </div>

        <div className="flex gap-6 max-w-[150mm] mx-auto">
          {p.guaranteeEnabled && (
            <div className="flex-1 paper p-6 rounded-2xl flex flex-col items-center text-center border-[var(--border-soft)]">
              <ShieldCheck size={32} className="text-[var(--accent)] mb-4" />
              <div className="font-bold mb-2">Garantia</div>
              <div className="text-sm text-[var(--ink-dim)]">{p.guaranteeText}</div>
            </div>
          )}
          <div className="flex-1 paper p-6 rounded-2xl flex flex-col items-center text-center border-[var(--border-soft)]">
            <div className="font-bold mb-2 text-[var(--accent)] text-xl">⏱</div>
            <div className="font-bold mb-2">Válida até {fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}</div>
            <div className="text-sm text-[var(--ink-dim)]">{p.urgencyReason}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderClosing = () => (
    <div className="a4-page paper-radial flex flex-col justify-between">
      <div className="mt-20">
        <SectionHeader number="06" title="Próximos Passos" />
        <p className="text-2xl leading-relaxed max-w-[140mm] mb-12">
          {p.closingMessage}
        </p>
        <div 
          className="inline-block px-10 py-5 rounded-full text-xl font-bold transition-transform transform hover:scale-105 shadow-xl"
          style={{ backgroundColor: p.accent, color: accentText }}
        >
          {p.ctaText}
        </div>
      </div>

      <div className="mb-10">
        <div className="flex justify-between max-w-[160mm] mx-auto gap-12 mt-20">
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full border-b border-[var(--ink)] mb-4"></div>
            <span className="font-bold">{p.consultant}</span>
            <span className="text-sm text-[var(--ink-dim)]">{p.company}</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full border-b border-[var(--ink)] mb-4"></div>
            <span className="font-bold">{p.clientName}</span>
            <span className="text-sm text-[var(--ink-dim)]">De Acordo</span>
          </div>
        </div>
        
        <div className="text-center text-sm text-[var(--ink-dim)] mt-16 pt-8 border-t border-[var(--border-soft)]">
          Proposta emitida em {fmtDateLong(p.proposalDate)}. Válida até {fmtDateLong(addDaysIso(p.proposalDate, p.validityDays))}.
        </div>
      </div>
    </div>
  );

  const sectionMap: Record<string, () => React.ReactNode> = {
    diagnostico: renderDiagnosis,
    metodo: renderMethod,
    valuestack: renderValueStack,
    prova: renderProof,
    investimento: renderInvestment,
    fechamento: renderClosing,
  };

  return (
    <div 
      id="print-root" 
      data-theme={p.theme} 
      data-font={p.fontPair} 
      style={{ "--accent": p.accent } as React.CSSProperties}
      className="bg-[var(--app-bg)] w-full flex flex-col items-center py-10 gap-10"
    >
      {renderCover()}
      {p.sections.filter(s => s.enabled).map(s => {
        const renderFunc = sectionMap[s.id];
        return renderFunc ? <React.Fragment key={s.id}>{renderFunc()}</React.Fragment> : null;
      })}
    </div>
  );
}
