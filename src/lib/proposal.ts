export type ThemeId = "dark-gold" | "dark-indigo" | "light-editorial" | "minimal-mono";
export type FontPairId = "modern" | "editorial" | "classic" | "tech" | "minimal" | "serif-bold";
export type PayMode = "cartao" | "pix" | "boleto";
export type SectionId = "diagnostico" | "metodo" | "valuestack" | "prova" | "investimento" | "fechamento";

export interface MethodStep {
  id: string;
  title: string;
}

export interface Milestone {
  id: string;
  title: string;
}

export interface Deliverable {
  id: string;
  title: string;
  desc: string;
  value: number;
  bonus?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  result: string;
  text: string;
}

export interface Proposal {
  id: string;
  createdAt: string;
  updatedAt: string;

  // Marca
  company: string;
  logoDataUrl?: string;
  accent: string;
  theme: ThemeId;
  fontPair: FontPairId;

  // Cliente
  clientName: string;
  clientCompany: string;

  // Proposta
  offer: string;
  proposalDate: string; // ISO
  validityDays: number;
  consultant: string;
  consultantRole: string;

  // Seções
  sections: { id: SectionId; enabled: boolean }[];

  // Capa
  coverEyebrow: string;
  coverHeadline: string;
  coverSubtitle: string;

  // Diagnóstico
  diagnosisText: string;
  monthlyPainCost: number;

  // Método
  methodName: string;
  methodIntro: string;
  methodSteps: MethodStep[];
  milestones: Milestone[];

  // Value Stack
  deliverables: Deliverable[];

  // Prova
  bioText: string;
  bioCredentials: string;
  metricsLine: string;
  testimonials: Testimonial[];

  // Investimento
  payMode: PayMode;
  cardInstallment: number;
  cardCount: number;
  pixValue: number;
  pixDiscount: number;
  boletoInstallment: number;
  boletoCount: number;
  guaranteeEnabled: boolean;
  guaranteeText: string;
  urgencyReason: string;
  fullPriceText: string;

  // Fechamento
  closingMessage: string;
  ctaText: string;
}

// Utils
export function fmtBRL(n: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(n);
}

export function fmtDateLong(iso: string): string {
  if (!iso) return "";
  // Ajuste de fuso horário não necessário se ISO for data apenas, mas vamos garantir o parse correto
  // Adiciona T00:00:00 se for YYYY-MM-DD
  const dateObj = iso.includes("T") ? new Date(iso) : new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(dateObj);
}

export function todayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export function valueStackSum(p: Proposal): number {
  return p.deliverables.reduce((acc, curr) => acc + (curr.value || 0), 0);
}

export function realPrice(p: Proposal): number {
  if (p.payMode === "cartao") {
    return (p.cardInstallment || 0) * (p.cardCount || 1);
  }
  if (p.payMode === "boleto") {
    return (p.boletoInstallment || 0) * (p.boletoCount || 1);
  }
  // Pix
  const desc = p.pixDiscount || 0;
  return (p.pixValue || 0) * (1 - desc / 100);
}

export function pricePerDay(p: Proposal): number {
  const total = realPrice(p);
  return total / 365;
}
