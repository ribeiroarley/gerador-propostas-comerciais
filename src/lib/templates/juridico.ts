import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const juridicoTemplate: Partial<Proposal> = {
  company: "Seu Escritório Jurídico",
  accent: "#111111",
  theme: "minimal-mono",
  fontPair: "serif-bold",
  
  offer: "Blindagem e Estruturação Jurídica",
  proposalDate: todayIso(),
  validityDays: 5,
  consultant: "Seu Nome",
  consultantRole: "Sócio Advogado",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PARECER E PROPOSTA DE SERVIÇOS",
  coverHeadline: "O caminho para segurança jurídica integral em 30 dias, sem burocracia desnecessária.",
  coverSubtitle: "Proteção patrimonial e societária projetada para blindar os sócios e viabilizar o crescimento seguro da operação.",
  
  diagnosisText: "Hoje a empresa opera com contratos genéricos e exposição trabalhista severa. O risco de litígio passivo não está precificado e ameaça o patrimônio pessoal dos sócios. Esse cenário custa em média R$ 10.000,00 por mês em passivos ocultos não provisionados. Em 12 meses, isso representa R$ 120.000,00.",
  monthlyPainCost: 10000,

  methodName: "Escudo Societário e Trabalhista",
  methodIntro: "A maioria tenta economizar com modelos de internet e falha porque o juiz invalida cláusulas abusivas ou mal redigidas. O nosso método é diferente: mapeamos o risco real do seu modelo de negócios e construímos uma defesa preventiva antes do litígio acontecer.",
  methodSteps: [
    { id: "s1", title: "Auditoria Contratual" },
    { id: "s2", title: "Revisão de Acordo de Sócios" },
    { id: "s3", title: "Implementação de Compliance" },
    { id: "s4", title: "Treinamento do RH" },
  ],
  milestones: [
    { id: "m1", title: "Semana 1: Levantamento de Passivos" },
    { id: "m2", title: "Semana 2-3: Redação de Instrumentos" },
    { id: "m3", title: "Semana 4: Assinatura e Vigência" },
  ],

  deliverables: [
    { id: "d1", title: "Acordo de Quotistas / Acionistas", desc: "Regras claras de entrada, saída e sucessão.", value: 8000 },
    { id: "d2", title: "Pacote de Contratos Comerciais", desc: "Modelos blindados para fornecedores e clientes.", value: 5000 },
    { id: "d3", title: "Auditoria Trabalhista Preventiva", desc: "Revisão de contratações PJ e CLT.", value: 4000 },
    { id: "d4", title: "Adequação à LGPD (Fase 1)", desc: "Mapeamento de dados e termos de uso.", value: 3000 },
    { id: "d5", title: "Assessoria Ilimitada por 30 dias", desc: "Para dúvidas durante a implementação.", value: 2000, bonus: true },
  ],

  bioText: "Advogados especialistas em Direito Empresarial, com atuação focada na prevenção de litígios e estruturação de negócios escaláveis.",
  bioCredentials: "OAB/SP • Especialistas pela FGV • Atuação Nacional",
  metricsLine: "R$ 50M+ em patrimônio protegido | 100+ acordos de sócios",
  testimonials: [
    { id: "t1", name: "Carlos Almeida", company: "TechSolutions", result: "Risco mitigado 100%", text: "A tranquilidade de saber que o nosso contrato social e comercial nos protege de ponta a ponta não tem preço." },
  ],

  payMode: "pix",
  cardInstallment: 0,
  cardCount: 0,
  pixValue: 18000,
  pixDiscount: 0,
  boletoInstallment: 6000,
  boletoCount: 3,
  
  guaranteeEnabled: false,
  guaranteeText: "",
  urgencyReason: "trabalhamos com agenda restrita para auditorias de alta complexidade",
  fullPriceText: "Valor padrão tabela OAB para estes serviços: R$ 22.000",

  closingMessage: "Essa proposta foi desenhada sob medida para a segurança dos sócios. O próximo passo é um só: confirmar de acordo abaixo para iniciarmos a auditoria.",
  ctaText: "Aprovar Contratação de Serviços Jurídicos",
};
