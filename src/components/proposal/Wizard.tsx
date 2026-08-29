import { useState, useRef } from "react";
import { TEMPLATE_LIST, fromTemplate } from "../../lib/templates";
import type { TemplateKey } from "../../lib/templates";
import { useProposals } from "../../lib/store";
import { useNavigate } from "@tanstack/react-router";
import * as LucideIcons from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function Wizard({ isOpen, onClose }: Props) {
  const navigate = useNavigate();
  const createProposal = useProposals(s => s.create);
  
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateKey>("consultoria");
  
  const [company, setCompany] = useState("");
  const [logoDataUrl, setLogoDataUrl] = useState("");
  const [accent, setAccent] = useState("#d9a94a");
  
  const [consultant, setConsultant] = useState("");
  const [consultantRole, setConsultantRole] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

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
        setLogoDataUrl(canvas.toDataURL("image/png"));
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleCreate = (templateKey: TemplateKey) => {
    const newP = fromTemplate(templateKey, {
      company: company || "Sua Empresa",
      logoDataUrl,
      accent,
      consultant: consultant || "Seu Nome",
      consultantRole: consultantRole || "Seu Cargo",
    });
    const id = createProposal(newP);
    onClose();
    navigate({ to: "/editor/$id", params: { id } });
  };

  const handleSkip = () => {
    handleCreate("consultoria");
  };

  return (
    <div className="fixed inset-0 z-50 bg-[var(--app-bg)] flex flex-col justify-center items-center overflow-y-auto py-10">
      <div className="w-full max-w-2xl px-6">
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map(s => (
              <div key={s} className={`h-2 w-12 rounded-full ${step >= s ? "bg-[var(--accent)]" : "bg-[var(--paper-2)]"}`} />
            ))}
          </div>
          <button onClick={onClose} className="text-[var(--ink-dim)] hover:text-white">Fechar (X)</button>
        </div>

        <div className="paper p-8 rounded-2xl shadow-2xl">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-3xl font-display font-bold mb-2">Qual é o seu segmento?</h2>
              <p className="text-[var(--ink-dim)] mb-8">Escolha um template pré-preenchido com copy persuasivo.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TEMPLATE_LIST.map(t => {
                  const Icon = LucideIcons[t.iconKey as keyof typeof LucideIcons] as React.FC<any>;
                  return (
                    <button
                      key={t.key}
                      onClick={() => {
                        setSelectedTemplate(t.key as TemplateKey);
                        setStep(2);
                      }}
                      className="flex gap-4 p-4 rounded-xl border border-[var(--border-soft)] hover:border-[var(--accent)] hover:bg-[var(--paper-2)] text-left transition-all group"
                    >
                      <div className="bg-[var(--paper)] p-3 rounded-lg group-hover:text-[var(--accent)]">
                        {Icon && <Icon size={24} />}
                      </div>
                      <div>
                        <div className="font-bold mb-1">{t.label}</div>
                        <div className="text-xs text-[var(--ink-dim)] leading-relaxed">{t.description}</div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8">
              <h2 className="text-3xl font-display font-bold mb-2">Personalize sua marca</h2>
              <p className="text-[var(--ink-dim)] mb-8">Deixe a proposta com a cara da sua empresa.</p>
              
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-bold">Nome da Empresa</span>
                  <input type="text" value={company} onChange={e => setCompany(e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-3 text-lg" placeholder="Ex: Agência Grow" />
                </label>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold">Logo (Opcional)</span>
                  <div className="flex items-center gap-4">
                    <button onClick={() => fileInputRef.current?.click()} className="bg-[var(--paper-2)] border border-[var(--border-soft)] hover:border-[var(--accent)] rounded p-3 px-6 text-sm">
                      Fazer Upload
                    </button>
                    {logoDataUrl && <img src={logoDataUrl} alt="Logo" className="h-10 object-contain" />}
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" />
                  </div>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-bold">Cor Principal</span>
                  <div className="flex items-center gap-4">
                    <input type="color" value={accent} onChange={e => setAccent(e.target.value)} className="w-12 h-12 rounded cursor-pointer bg-transparent border-0 p-0" />
                    <span className="font-mono text-xl">{accent.toUpperCase()}</span>
                  </div>
                </label>
              </div>

              <div className="flex justify-between mt-12 pt-6 border-t border-[var(--border-soft)]">
                <button onClick={() => setStep(1)} className="text-[var(--ink-dim)] px-4 py-2 hover:text-white">Voltar</button>
                <button onClick={() => setStep(3)} className="bg-[var(--accent)] text-black font-bold px-8 py-3 rounded-full hover:opacity-90">Continuar</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8">
              <h2 className="text-3xl font-display font-bold mb-2">Quem está propondo?</h2>
              <p className="text-[var(--ink-dim)] mb-8">Os dados de quem assinará a proposta.</p>
              
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-bold">Seu Nome</span>
                  <input type="text" value={consultant} onChange={e => setConsultant(e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-3 text-lg" placeholder="Ex: João Silva" />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-bold">Seu Cargo</span>
                  <input type="text" value={consultantRole} onChange={e => setConsultantRole(e.target.value)} className="bg-[var(--paper-2)] border border-[var(--border-soft)] rounded p-3 text-lg" placeholder="Ex: CEO / Diretor Comercial" />
                </label>
              </div>

              <div className="flex justify-between mt-12 pt-6 border-t border-[var(--border-soft)]">
                <button onClick={() => setStep(2)} className="text-[var(--ink-dim)] px-4 py-2 hover:text-white">Voltar</button>
                <button onClick={() => handleCreate(selectedTemplate)} className="bg-[var(--accent)] text-black font-bold px-8 py-3 rounded-full hover:opacity-90">
                  Criar Proposta
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <button onClick={handleSkip} className="text-sm text-[var(--ink-dim)] hover:text-white underline">
            Pular e começar do zero
          </button>
        </div>
      </div>
    </div>
  );
}
