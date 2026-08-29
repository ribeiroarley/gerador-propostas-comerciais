import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const consultoriaTemplate: Partial<Proposal> = {
  company: "Sua Consultoria",
  accent: "#2d3a8c",
  theme: "light-editorial",
  fontPair: "editorial",
  
  offer: "Reestruturação Estratégica",
  proposalDate: todayIso(),
  validityDays: 10,
  consultant: "Seu Nome",
  consultantRole: "Consultor Sênior",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PLANO DE CONSULTORIA",
  coverHeadline: "O caminho para previsibilidade financeira em 90 dias, sem demissões em massa.",
  coverSubtitle: "Mapeamento profundo e implementação de processos maduros para escalar sua operação com margem e paz mental.",
  
  diagnosisText: "Hoje sua operação gira em torno do dono. Decisões demoradas, falta de processos claros e gargalos de comunicação geram perda de eficiência. Esse cenário custa em média R$ 15.000,00 por mês em retrabalho e horas extras. Em 12 meses, isso representa R$ 180.000,00.",
  monthlyPainCost: 15000,

  methodName: "Operação Enxuta e Escalável",
  methodIntro: "A maioria tenta adotar ferramentas caras de gestão e falha porque a cultura e os processos base estão quebrados. O nosso método é diferente: focamos nas pessoas e nos gargalos críticos primeiro, mapeando a rota de menor esforço e maior impacto financeiro.",
  methodSteps: [
    { id: "s1", title: "Diagnóstico e Imersão" },
    { id: "s2", title: "Mapeamento de Processos" },
    { id: "s3", title: "Design do Novo Modelo" },
    { id: "s4", title: "Implementação Assistida" },
    { id: "s5", title: "Treinamento e Follow-up" },
  ],
  milestones: [
    { id: "m1", title: "Semana 1-2: Radiografia da Empresa" },
    { id: "m2", title: "Semana 3-6: Desenho de Processos" },
    { id: "m3", title: "Semana 7-12: Go-live e Ajustes" },
  ],

  deliverables: [
    { id: "d1", title: "Relatório de Diagnóstico Profundo", desc: "Visão 360º de falhas, riscos e oportunidades.", value: 5000 },
    { id: "d2", title: "Sessões Semanais de Alinhamento", desc: "Reuniões táticas de 2h com a diretoria.", value: 4000 },
    { id: "d3", title: "Playbook da Empresa Documentado", desc: "SOPs claros para as funções chave.", value: 6000 },
    { id: "d4", title: "Dashboards de Indicadores (KPIs)", desc: "Visibilidade em tempo real da operação.", value: 3000 },
    { id: "d5", title: "Mapeamento de Perfil Comportamental", desc: "Análise do time gerencial.", value: 2000, bonus: true },
  ],

  bioText: "Especialista em Gestão e Estratégia Corporativa, ajudando empresas familiares e fundadores a profissionalizarem seus negócios.",
  bioCredentials: "MBA em Gestão • Conselheiro Certificado • Black Belt",
  metricsLine: "Mais de R$ 10M economizados | 20+ empresas reestruturadas",
  testimonials: [
    { id: "t1", name: "Mariana Costa", company: "Distribuidora MC", result: "Aumento de 20% na margem", text: "Estávamos no escuro. A consultoria nos deu o mapa para cortar custos inúteis e focar no que dá lucro." },
  ],

  payMode: "boleto",
  cardInstallment: 1500,
  cardCount: 12,
  pixValue: 15000,
  pixDiscount: 5,
  boletoInstallment: 5200,
  boletoCount: 3,
  
  guaranteeEnabled: false,
  guaranteeText: "",
  urgencyReason: "trabalhamos com no máximo 2 consultorias simultâneas",
  fullPriceText: "Valor dos serviços somados: R$ 20.000",

  closingMessage: "Essa proposta foi desenhada sob medida para organizar a casa. O próximo passo é um só: confirmar de acordo abaixo para darmos início à imersão.",
  ctaText: "Aprovar Consultoria Estratégica",
};
