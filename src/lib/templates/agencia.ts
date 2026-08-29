import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const agenciaTemplate: Partial<Proposal> = {
  company: "Sua Agência",
  accent: "#d9a94a",
  theme: "dark-gold",
  fontPair: "modern",
  
  offer: "Projeto de Aceleração Digital",
  proposalDate: todayIso(),
  validityDays: 7,
  consultant: "Seu Nome",
  consultantRole: "Head de Crescimento",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PROPOSTA EXCLUSIVA",
  coverHeadline: "O caminho para triplicar seu faturamento em 6 meses, sem depender de indicações.",
  coverSubtitle: "Um plano de marketing de performance desenhado sob medida para dominar seu mercado local e atrair clientes de alto valor todos os dias.",
  
  diagnosisText: "Hoje sua empresa tem um excelente produto, mas a aquisição de clientes é imprevisível. Você depende do 'boca a boca' e vê concorrentes inferiores fechando vendas apenas porque aparecem mais na internet. Esse cenário custa em média R$ 20.000,00 por mês em oportunidades perdidas. Em 12 meses, isso representa R$ 240.000,00.",
  monthlyPainCost: 20000,

  methodName: "Máquina de Tração Digital",
  methodIntro: "A maioria tenta fazer anúncios por conta própria ou postar dancinhas e falha porque atrai curiosos em vez de compradores. O nosso método é diferente: criamos funis de vendas de alta conversão focados exclusivamente em quem já está buscando a sua solução.",
  methodSteps: [
    { id: "s1", title: "Auditoria e Setup" },
    { id: "s2", title: "Criação de Oferta Irresistível" },
    { id: "s3", title: "Campanhas de Aquisição" },
    { id: "s4", title: "Otimização de Conversão" },
  ],
  milestones: [
    { id: "m1", title: "Mês 1: Base e Lançamento" },
    { id: "m2", title: "Mês 2-3: Tração e Escala" },
    { id: "m3", title: "Mês 4+: Domínio de Mercado" },
  ],

  deliverables: [
    { id: "d1", title: "Gestão de Tráfego Pago", desc: "Campanhas no Google e Meta Ads otimizadas diariamente.", value: 3000 },
    { id: "d2", title: "Landing Page de Alta Conversão", desc: "Desenvolvimento de página de vendas persuasiva e rápida.", value: 2500 },
    { id: "d3", title: "Design e Copy de Anúncios", desc: "Criativos profissionais renovados quinzenalmente.", value: 1500 },
    { id: "d4", title: "Dashboard de BI em Tempo Real", desc: "Acompanhamento transparente do seu ROI.", value: 1000 },
    { id: "d5", title: "Consultoria de Vendas Integrada", desc: "Orientação para sua equipe fechar mais leads.", value: 2000, bonus: true },
  ],

  bioText: "Especialista em marketing de resposta direta com mais de R$ 5M gerenciados em anúncios e dezenas de negócios escalados com sucesso.",
  bioCredentials: "Meta Business Partner • Google Ads Certified • Especialista em Growth",
  metricsLine: "R$ 5M+ gerenciados | 40+ projetos entregues",
  testimonials: [
    { id: "t1", name: "João Silva", company: "Clínica OdontoPrime", result: "Faturamento 3x em 90 dias", text: "Antes, dependíamos só de indicações. No segundo mês de projeto, dobramos o faturamento e hoje a agenda não para." },
  ],

  payMode: "pix",
  cardInstallment: 997,
  cardCount: 12,
  pixValue: 10000,
  pixDiscount: 10,
  boletoInstallment: 3500,
  boletoCount: 3,
  
  guaranteeEnabled: true,
  guaranteeText: "Garantia de 30 dias de satisfação no setup do projeto.",
  urgencyReason: "trabalhamos com no máximo 3 novos projetos por trimestre",
  fullPriceText: "Valor normal de mercado: R$ 15.000",

  closingMessage: "Essa proposta foi desenhada sob medida para as metas audaciosas que traçamos na nossa reunião. O próximo passo é um só: confirmar de acordo abaixo para darmos o start no seu projeto.",
  ctaText: "Aprovar Projeto de Aceleração",
};
