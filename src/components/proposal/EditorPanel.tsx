import { FileDown, ArrowLeft, Plus, X, ArrowUp, ArrowDown } from "lucide-react";
import { Group } from "./Group";
import type { Proposal, ThemeId, FontPairId } from "../../lib/proposal";
import { useProposals } from "../../lib/store";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";

interface Props {
  proposal: Proposal;
  onExportPdf: () => void;
}

export function EditorPanel({ proposal, onExportPdf }: Props) {
  const update = useProposals((s) => s.update);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof Proposal, value: any) => {
    update(proposal.id, { [field]: value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        if (width > 480) {
          height = Math.round((height * 480) / width);
          width = 480;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/png");
        handleChange("logoDataUrl", dataUrl);
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const moveSection = (index: number, direction: "up" | "down") => {
    const newSections = [...proposal.sections];
    if (direction === "up" && index > 0) {
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      handleChange("sections", newSections);
    } else if (direction === "down" && index < newSections.length - 1) {
      [newSections[index + 1], newSections[index]] = [newSections[index], newSections[index + 1]];
      handleChange("sections", newSections);
    }
  };

  const toggleSection = (index: number) => {
    const newSections = [...proposal.sections];
    newSections[index].enabled = !newSections[index].enabled;
    handleChange("sections", newSections);
  };

  return (
    <div className="w-full lg:w-[380px] flex-shrink-0 bg-[var(--paper)] border-r border-[var(--border-soft)] flex flex-col h-screen overflow-y-auto">
      <div className="sticky top-0 bg-[var(--paper)] z-10 border-b border-[var(--border-soft)] p-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-[var(--ink-dim)] hover:text-[var(--accent)]">
            <ArrowLeft size={18} />
            <span className="text-sm">Voltar</span>
          </Link>
          <span className="text-xs text-[var(--ink-dim)]">Auto-salvo</span>
        </div>
        <button
          onClick={onExportPdf}
          className="w-full flex justify-center items-center gap-2 bg-[var(--accent)] text-black font-bold py-3 rounded-lg hover:opacity-90"
        >
          <FileDown size={20} />
          Exportar PDF
        </button>
      </div>

      <Group title="A · Sua marca" defaultOpen>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Empresa
          <input type="text" value={proposal.company} onChange={e => handleChange("company", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        
        <div className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Logo
          <div className="flex gap-2">
            <button onClick={() => fileInputRef.current?.click()} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] flex-1">
              Upload Logo
            </button>
            {proposal.logoDataUrl && (
              <button onClick={() => handleChange("logoDataUrl", "")} className="bg-red-900/30 text-red-500 rounded p-2">Remover</button>
            )}
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" />
          </div>
        </div>

        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Cor Principal (Accent)
          <div className="flex gap-2 items-center">
            <input type="color" value={proposal.accent} onChange={e => handleChange("accent", e.target.value)} className="w-10 h-10 rounded cursor-pointer bg-transparent border-0 p-0" />
            <span className="font-mono">{proposal.accent.toUpperCase()}</span>
          </div>
        </label>

        <div className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Tema
          <div className="grid grid-cols-2 gap-2">
            {["dark-gold", "dark-indigo", "light-editorial", "minimal-mono"].map(t => (
              <button key={t} onClick={() => handleChange("theme", t as ThemeId)} className={`p-2 rounded border text-xs ${proposal.theme === t ? "border-[var(--accent)] bg-[var(--paper-2)]" : "border-[var(--border-soft)] hover:bg-[var(--paper-2)]"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 text-sm text-[var(--ink-dim)] mt-2">
          Fonte
          <div className="grid grid-cols-2 gap-2">
            {["modern", "editorial", "classic", "tech", "minimal", "serif-bold"].map(f => (
              <button key={f} onClick={() => handleChange("fontPair", f as FontPairId)} className={`p-2 rounded border text-xs capitalize ${proposal.fontPair === f ? "border-[var(--accent)] bg-[var(--paper-2)]" : "border-[var(--border-soft)] hover:bg-[var(--paper-2)]"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </Group>

      <Group title="B · Cliente">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Nome do Cliente
          <input type="text" value={proposal.clientName} onChange={e => handleChange("clientName", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Empresa do Cliente
          <input type="text" value={proposal.clientCompany} onChange={e => handleChange("clientCompany", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
      </Group>

      <Group title="C · Proposta">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Oferta / Título
          <input type="text" value={proposal.offer} onChange={e => handleChange("offer", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Data da Proposta
          <input type="date" value={proposal.proposalDate} onChange={e => handleChange("proposalDate", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Validade (dias)
          <input type="number" min="1" value={proposal.validityDays} onChange={e => handleChange("validityDays", parseInt(e.target.value) || 1)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Nome do Consultor
          <input type="text" value={proposal.consultant} onChange={e => handleChange("consultant", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Cargo do Consultor
          <input type="text" value={proposal.consultantRole} onChange={e => handleChange("consultantRole", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
      </Group>

      <Group title="D · Seções">
        {proposal.sections.map((sec, i) => (
          <div key={sec.id} className="flex items-center justify-between p-2 bg-[var(--paper-2)] rounded border border-[var(--border-soft)]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={sec.enabled} onChange={() => toggleSection(i)} className="accent-[var(--accent)]" />
              <span className="capitalize">{sec.id}</span>
            </label>
            <div className="flex gap-1">
              <button onClick={() => moveSection(i, "up")} disabled={i === 0} className="p-1 hover:bg-[var(--paper)] disabled:opacity-30"><ArrowUp size={16} /></button>
              <button onClick={() => moveSection(i, "down")} disabled={i === proposal.sections.length - 1} className="p-1 hover:bg-[var(--paper)] disabled:opacity-30"><ArrowDown size={16} /></button>
            </div>
          </div>
        ))}
      </Group>

      <Group title="1. Capa">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Eyebrow (Texto acima do título)
          <input type="text" value={proposal.coverEyebrow} onChange={e => handleChange("coverEyebrow", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Headline (Sugerido máx ~90 chars)
          <textarea rows={3} value={proposal.coverHeadline} onChange={e => handleChange("coverHeadline", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
          <div className="text-right text-xs">{proposal.coverHeadline.length}/90</div>
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Subtítulo
          <textarea rows={3} value={proposal.coverSubtitle} onChange={e => handleChange("coverSubtitle", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
        </label>
      </Group>

      <Group title="2. Diagnóstico">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Texto de Diagnóstico
          <textarea rows={5} value={proposal.diagnosisText} onChange={e => handleChange("diagnosisText", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Custo da Dor Mensal (R$ 0 para desativar cards)
          <input type="number" min="0" value={proposal.monthlyPainCost} onChange={e => handleChange("monthlyPainCost", parseFloat(e.target.value) || 0)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
      </Group>

      <Group title="3. Método">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Nome do Método
          <input type="text" value={proposal.methodName} onChange={e => handleChange("methodName", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)] mb-4">
          Introdução
          <textarea rows={4} value={proposal.methodIntro} onChange={e => handleChange("methodIntro", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
        </label>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold">Pilares (Máx 5)</span>
            {proposal.methodSteps.length < 5 && (
              <button onClick={() => handleChange("methodSteps", [...proposal.methodSteps, { id: crypto.randomUUID(), title: "Novo Pilar" }])} className="text-[var(--accent)]"><Plus size={16}/></button>
            )}
          </div>
          {proposal.methodSteps.map((step, i) => (
            <div key={step.id} className="flex gap-2 mb-2">
              <input type="text" value={step.title} onChange={e => {
                const arr = [...proposal.methodSteps];
                arr[i].title = e.target.value;
                handleChange("methodSteps", arr);
              }} className="flex-1 bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] text-sm" />
              <button onClick={() => handleChange("methodSteps", proposal.methodSteps.filter(s => s.id !== step.id))} className="text-red-500"><X size={16}/></button>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold">Timeline (Máx 4)</span>
            {proposal.milestones.length < 4 && (
              <button onClick={() => handleChange("milestones", [...proposal.milestones, { id: crypto.randomUUID(), title: "Nova Etapa" }])} className="text-[var(--accent)]"><Plus size={16}/></button>
            )}
          </div>
          {proposal.milestones.map((m, i) => (
            <div key={m.id} className="flex gap-2 mb-2">
              <input type="text" value={m.title} onChange={e => {
                const arr = [...proposal.milestones];
                arr[i].title = e.target.value;
                handleChange("milestones", arr);
              }} className="flex-1 bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] text-sm" />
              <button onClick={() => handleChange("milestones", proposal.milestones.filter(x => x.id !== m.id))} className="text-red-500"><X size={16}/></button>
            </div>
          ))}
        </div>
      </Group>

      <Group title="4. Value Stack">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold">Entregáveis (Máx 6)</span>
          {proposal.deliverables.length < 6 && (
            <button onClick={() => handleChange("deliverables", [...proposal.deliverables, { id: crypto.randomUUID(), title: "Novo", desc: "", value: 0 }])} className="text-[var(--accent)]"><Plus size={16}/></button>
          )}
        </div>
        {proposal.deliverables.map((d, i) => (
          <div key={d.id} className="bg-[var(--paper-2)] p-3 rounded mb-3 border border-[var(--border-soft)] relative">
            <button onClick={() => handleChange("deliverables", proposal.deliverables.filter(x => x.id !== d.id))} className="absolute top-2 right-2 text-red-500"><X size={16}/></button>
            <input type="text" placeholder="Título" value={d.title} onChange={e => {
              const arr = [...proposal.deliverables]; arr[i].title = e.target.value; handleChange("deliverables", arr);
            }} className="w-[90%] bg-transparent border-b border-[var(--border-soft)] text-sm outline-none p-1 mb-2 font-bold" />
            <input type="text" placeholder="Descrição curta" value={d.desc} onChange={e => {
              const arr = [...proposal.deliverables]; arr[i].desc = e.target.value; handleChange("deliverables", arr);
            }} className="w-full bg-[var(--paper)] border border-[var(--border-soft)] text-xs rounded p-1 mb-2" />
            <div className="flex gap-2 items-center text-xs">
              R$ <input type="number" min="0" value={d.value} onChange={e => {
                const arr = [...proposal.deliverables]; arr[i].value = parseFloat(e.target.value) || 0; handleChange("deliverables", arr);
              }} className="flex-1 bg-[var(--paper)] border border-[var(--border-soft)] rounded p-1" />
              <label className="flex items-center gap-1 ml-2 cursor-pointer">
                <input type="checkbox" checked={!!d.bonus} onChange={e => {
                  const arr = [...proposal.deliverables]; arr[i].bonus = e.target.checked; handleChange("deliverables", arr);
                }} className="accent-[var(--accent)]" /> Bônus
              </label>
            </div>
          </div>
        ))}
      </Group>

      <Group title="5. Prova">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Bio do Consultor
          <textarea rows={3} value={proposal.bioText} onChange={e => handleChange("bioText", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Credenciais
          <input type="text" value={proposal.bioCredentials} onChange={e => handleChange("bioCredentials", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)] mb-4">
          Linha de Métricas
          <input type="text" value={proposal.metricsLine} onChange={e => handleChange("metricsLine", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>

        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold">Depoimentos (Máx 3)</span>
          {proposal.testimonials.length < 3 && (
            <button onClick={() => handleChange("testimonials", [...proposal.testimonials, { id: crypto.randomUUID(), name: "", company: "", result: "", text: "" }])} className="text-[var(--accent)]"><Plus size={16}/></button>
          )}
        </div>
        {proposal.testimonials.map((t, i) => (
          <div key={t.id} className="bg-[var(--paper-2)] p-3 rounded mb-3 border border-[var(--border-soft)] relative">
            <button onClick={() => handleChange("testimonials", proposal.testimonials.filter(x => x.id !== t.id))} className="absolute top-2 right-2 text-red-500"><X size={16}/></button>
            <input type="text" placeholder="Nome" value={t.name} onChange={e => {
              const arr = [...proposal.testimonials]; arr[i].name = e.target.value; handleChange("testimonials", arr);
            }} className="w-[90%] bg-transparent border-b border-[var(--border-soft)] text-sm outline-none p-1 mb-1 font-bold" />
            <input type="text" placeholder="Empresa" value={t.company} onChange={e => {
              const arr = [...proposal.testimonials]; arr[i].company = e.target.value; handleChange("testimonials", arr);
            }} className="w-full bg-[var(--paper)] border border-[var(--border-soft)] text-xs rounded p-1 mb-1" />
            <input type="text" placeholder="Resultado (ex: 3x faturamento)" value={t.result} onChange={e => {
              const arr = [...proposal.testimonials]; arr[i].result = e.target.value; handleChange("testimonials", arr);
            }} className="w-full bg-[var(--paper)] border border-[var(--border-soft)] text-xs rounded p-1 mb-1 text-[var(--accent)]" />
            <textarea placeholder="Texto" rows={2} value={t.text} onChange={e => {
              const arr = [...proposal.testimonials]; arr[i].text = e.target.value; handleChange("testimonials", arr);
            }} className="w-full bg-[var(--paper)] border border-[var(--border-soft)] text-xs rounded p-1 resize-none" />
          </div>
        ))}
      </Group>

      <Group title="6. Investimento">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)] mb-4">
          Modo de Pagamento
          <div className="flex gap-4 mt-1">
            <label className="flex items-center gap-1 cursor-pointer"><input type="radio" name="payMode" checked={proposal.payMode === "pix"} onChange={() => handleChange("payMode", "pix")} className="accent-[var(--accent)]" /> Pix</label>
            <label className="flex items-center gap-1 cursor-pointer"><input type="radio" name="payMode" checked={proposal.payMode === "cartao"} onChange={() => handleChange("payMode", "cartao")} className="accent-[var(--accent)]" /> Cartão</label>
            <label className="flex items-center gap-1 cursor-pointer"><input type="radio" name="payMode" checked={proposal.payMode === "boleto"} onChange={() => handleChange("payMode", "boleto")} className="accent-[var(--accent)]" /> Boleto</label>
          </div>
        </label>

        {proposal.payMode === "pix" && (
          <div className="flex gap-2 mb-4">
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Valor Cheio
              <input type="number" min="0" value={proposal.pixValue} onChange={e => handleChange("pixValue", parseFloat(e.target.value) || 0)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Desconto %
              <input type="number" min="0" max="100" value={proposal.pixDiscount} onChange={e => handleChange("pixDiscount", parseFloat(e.target.value) || 0)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
          </div>
        )}

        {proposal.payMode === "cartao" && (
          <div className="flex gap-2 mb-4">
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Nº Parcelas
              <input type="number" min="1" value={proposal.cardCount} onChange={e => handleChange("cardCount", parseInt(e.target.value) || 1)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Valor Parcela
              <input type="number" min="0" value={proposal.cardInstallment} onChange={e => handleChange("cardInstallment", parseFloat(e.target.value) || 0)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
          </div>
        )}

        {proposal.payMode === "boleto" && (
          <div className="flex gap-2 mb-4">
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Nº Parcelas
              <input type="number" min="1" value={proposal.boletoCount} onChange={e => handleChange("boletoCount", parseInt(e.target.value) || 1)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
            <label className="flex-1 flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
              Valor Parcela
              <input type="number" min="0" value={proposal.boletoInstallment} onChange={e => handleChange("boletoInstallment", parseFloat(e.target.value) || 0)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
            </label>
          </div>
        )}

        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)] mb-4">
          Texto de Preço Cheio (Âncora)
          <input type="text" value={proposal.fullPriceText} onChange={e => handleChange("fullPriceText", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
        
        <label className="flex items-center gap-2 text-sm text-[var(--ink-dim)] mb-2 cursor-pointer">
          <input type="checkbox" checked={proposal.guaranteeEnabled} onChange={e => handleChange("guaranteeEnabled", e.target.checked)} className="accent-[var(--accent)]" /> 
          Ativar Garantia
        </label>
        {proposal.guaranteeEnabled && (
          <textarea rows={2} value={proposal.guaranteeText} onChange={e => handleChange("guaranteeText", e.target.value)} className="w-full bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none mb-4" />
        )}

        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Motivo da Urgência
          <input type="text" value={proposal.urgencyReason} onChange={e => handleChange("urgencyReason", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
      </Group>

      <Group title="7. Fechamento">
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Mensagem de Fechamento
          <textarea rows={4} value={proposal.closingMessage} onChange={e => handleChange("closingMessage", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)] resize-none" />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--ink-dim)]">
          Texto do Botão CTA
          <input type="text" value={proposal.ctaText} onChange={e => handleChange("ctaText", e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-2 text-[var(--ink)]" />
        </label>
      </Group>

    </div>
  );
}
