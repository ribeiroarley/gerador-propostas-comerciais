import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const infoprodutoTemplate: Partial<Proposal> = {
  company: "Sua Agência de Lançamentos",
  accent: "#7075f0",
  theme: "dark-indigo",
  fontPair: "modern",
  
  offer: "Lançamento de Infoproduto",
  proposalDate: todayIso(),
  validityDays: 5,
  consultant: "Seu Nome",
  consultantRole: "Estrategista Chefe",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PROJETO DE CO-PRODUÇÃO",
  coverHeadline: "O caminho para múltiplos 6 dígitos no seu próximo lançamento, sem você precisar operar ferramentas.",
  coverSubtitle: "Nós assumimos 100% da estratégia, tráfego, copy e tecnologia para você focar apenas em dar a melhor aula da sua vida.",
  
  diagnosisText: "Hoje você tem uma audiência engajada, mas não consegue monetizar no nível que merece. Tentar fazer lançamentos sozinho gera estresse, noites sem dormir e falhas técnicas na hora de abrir o carrinho. Esse cenário custa em média R$ 50.000,00 por lançamento em faturamento deixado na mesa. Em 12 meses, isso representa R$ 200.000,00 se fizer 4 lançamentos.",
  monthlyPainCost: 50000,

  methodName: "Lançamento Híbrido Previsível",
  methodIntro: "A maioria tenta copiar fórmulas engessadas da internet e falha porque a audiência já está cega para promessas falsas. O nosso método é diferente: combinamos antecipação orgânica autêntica com um evento de alta conversão, desenhado especificamente para a voz do especialista.",
  methodSteps: [
    { id: "s1", title: "Desenho da Oferta (A Promessa)" },
    { id: "s2", title: "Captação de Leads (Tráfego e Copy)" },
    { id: "s3", title: "Aquecimento Orgânico" },
    { id: "s4", title: "O Evento (CPLs/Masterclass)" },
    { id: "s5", title: "Abertura de Carrinho e Recuperação" },
  ],
  milestones: [
    { id: "m1", title: "Semana 1-3: Planejamento e Criativos" },
    { id: "m2", title: "Semana 4-6: Captação de Leads" },
    { id: "m3", title: "Semana 7: Evento e Carrinho Aberto" },
  ],

  deliverables: [
    { id: "d1", title: "Gestão Integral de Tráfego Pago", desc: "Facebook, Instagram e YouTube Ads.", value: 5000 },
    { id: "d2", title: "Copywriting de Ponta a Ponta", desc: "Páginas, e-mails, anúncios e roteiros.", value: 6000 },
    { id: "d3", title: "Desenvolvimento Web (LPs)", desc: "Página de captura, obrigado e vendas.", value: 3000 },
    { id: "d4", title: "Operação de Ferramentas (Tech)", desc: "Integração ActiveCampaign, Hotmart, etc.", value: 2500 },
    { id: "d5", title: "Equipe de Recuperação de Vendas (WhatsApp)", desc: "Time dedicado nos dias de carrinho aberto.", value: 2000, bonus: true },
  ],

  bioText: "Especialistas nos bastidores de grandes players. Mais de 15 lançamentos de sucesso realizados e ROI médio de 5x.",
  bioCredentials: "Copywriters Formados • Especialistas em Tráfego para Lançamentos",
  metricsLine: "R$ 3M+ faturados para especialistas | 100 mil+ leads captados",
  testimonials: [
    { id: "t1", name: "Aline Silva", company: "Especialista em Finanças", result: "R$ 250k no primeiro lançamento", text: "Eles cuidaram de literalmente tudo. Minha única função foi gravar os vídeos e entregar as aulas ao vivo. Tirou um caminhão das minhas costas." },
  ],

  payMode: "pix",
  cardInstallment: 0,
  cardCount: 0,
  pixValue: 10000,
  pixDiscount: 0,
  boletoInstallment: 0,
  boletoCount: 0,
  
  guaranteeEnabled: true,
  guaranteeText: "Trabalhamos no modelo híbrido: R$ 10k fixos para custos de equipe + 15% de comissão sobre o faturamento. Risco dividido.",
  urgencyReason: "nossa equipe só comporta 1 lançamento por vez no calendário",
  fullPriceText: "Valor normal de uma agência full-service: R$ 25.000 + 30%",

  closingMessage: "Essa proposta foi desenhada sob medida para monetizar sua autoridade. O próximo passo é confirmar de acordo abaixo para bloquearmos a data do seu evento na nossa agenda.",
  ctaText: "Aprovar Projeto de Lançamento",
};
