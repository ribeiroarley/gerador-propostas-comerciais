import type { Proposal } from "../proposal";
import { agenciaTemplate } from "./agencia";
import { consultoriaTemplate } from "./consultoria";
import { juridicoTemplate } from "./juridico";
import { saudeTemplate } from "./saude";
import { techTemplate } from "./tech";
import { infoprodutoTemplate } from "./infoproduto";

export type TemplateKey = "agencia" | "consultoria" | "juridico" | "saude" | "tech" | "infoproduto";

export const TEMPLATES: Record<TemplateKey, Partial<Proposal>> = {
  agencia: agenciaTemplate,
  consultoria: consultoriaTemplate,
  juridico: juridicoTemplate,
  saude: saudeTemplate,
  tech: techTemplate,
  infoproduto: infoprodutoTemplate,
};

export const TEMPLATE_LIST = [
  { key: "agencia", label: "Agência de Marketing", iconKey: "TrendingUp", description: "Venda de tráfego, social media e performance." },
  { key: "consultoria", label: "Consultoria", iconKey: "Target", description: "Projetos de estruturação e gestão." },
  { key: "juridico", label: "Serviços Jurídicos", iconKey: "Scale", description: "Blindagem, auditoria e defesa preventiva." },
  { key: "saude", label: "Saúde e Clínicas", iconKey: "Stethoscope", description: "Captação de pacientes e marketing médico." },
  { key: "tech", label: "Tecnologia / Software", iconKey: "Code2", description: "Desenvolvimento de sistemas sob medida." },
  { key: "infoproduto", label: "Infoproduto / Curso", iconKey: "Rocket", description: "Lançamentos e co-produção." },
];

export function fromTemplate(key: TemplateKey, overrides?: Partial<Proposal>): Omit<Proposal, "id" | "createdAt" | "updatedAt"> {
  const base = TEMPLATES[key];
  
  if (!base) {
    throw new Error(`Template ${key} não encontrado.`);
  }

  // Preenchemos os dados mínimos necessários para garantir que nada fica undefined.
  // A tipagem Proposal exige todos os campos, então faremos um merge com valores default seguros.
  const defaults: Omit<Proposal, "id" | "createdAt" | "updatedAt"> = {
    company: "",
    accent: "#000000",
    theme: "dark-gold",
    fontPair: "modern",
    clientName: "Nome do Cliente",
    clientCompany: "Empresa do Cliente",
    offer: "Nova Proposta",
    proposalDate: new Date().toISOString().split("T")[0],
    validityDays: 7,
    consultant: "Seu Nome",
    consultantRole: "Seu Cargo",
    sections: [
      { id: "diagnostico", enabled: true },
      { id: "metodo", enabled: true },
      { id: "valuestack", enabled: true },
      { id: "prova", enabled: true },
      { id: "investimento", enabled: true },
      { id: "fechamento", enabled: true },
    ],
    coverEyebrow: "PROPOSTA",
    coverHeadline: "",
    coverSubtitle: "",
    diagnosisText: "",
    monthlyPainCost: 0,
    methodName: "Nosso Método",
    methodIntro: "",
    methodSteps: [],
    milestones: [],
    deliverables: [],
    bioText: "",
    bioCredentials: "",
    metricsLine: "",
    testimonials: [],
    payMode: "pix",
    cardInstallment: 0,
    cardCount: 0,
    pixValue: 0,
    pixDiscount: 0,
    boletoInstallment: 0,
    boletoCount: 0,
    guaranteeEnabled: false,
    guaranteeText: "",
    urgencyReason: "",
    fullPriceText: "",
    closingMessage: "",
    ctaText: "Aprovar Proposta",
  };

  return {
    ...defaults,
    ...base,
    ...overrides,
  } as Omit<Proposal, "id" | "createdAt" | "updatedAt">;
}
