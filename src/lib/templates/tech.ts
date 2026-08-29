import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const techTemplate: Partial<Proposal> = {
  company: "Sua Tech House",
  accent: "#ffffff",
  theme: "minimal-mono",
  fontPair: "tech",
  
  offer: "Desenvolvimento de Software Sob Medida",
  proposalDate: todayIso(),
  validityDays: 14,
  consultant: "Seu Nome",
  consultantRole: "Tech Lead",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PROPOSTA DE DESENVOLVIMENTO",
  coverHeadline: "O caminho para a transformação digital da sua operação em 12 semanas, sem falhas de escopo.",
  coverSubtitle: "Um software robusto, escalável e feito sob medida para eliminar processos manuais e blindar seus dados.",
  
  diagnosisText: "Hoje a empresa depende de planilhas conectadas de forma frágil e softwares de prateleira que não se comunicam. O processo trava conforme a empresa cresce. Esse cenário custa em média R$ 25.000,00 por mês em erros humanos e horas ociosas de equipe. Em 12 meses, isso representa R$ 300.000,00.",
  monthlyPainCost: 25000,

  methodName: "Desenvolvimento Ágil Previsível",
  methodIntro: "A maioria tenta contratar freelancers baratos ou agências não especializadas e falha porque o escopo se perde e o código fica impossível de manter. O nosso método é diferente: focamos na arquitetura limpa desde o dia 1, com entregas quinzenais funcionais para você testar.",
  methodSteps: [
    { id: "s1", title: "Discovery e Prototipagem" },
    { id: "s2", title: "Definição de Arquitetura e BD" },
    { id: "s3", title: "Sprints de Desenvolvimento" },
    { id: "s4", title: "QA Automático e Homologação" },
    { id: "s5", title: "Deploy e Manutenção Assistida" },
  ],
  milestones: [
    { id: "m1", title: "Sprint 1-2: Base e Autenticação" },
    { id: "m2", title: "Sprint 3-4: Core Business Logic" },
    { id: "m3", title: "Sprint 5-6: Integrações e Relatórios" },
  ],

  deliverables: [
    { id: "d1", title: "Aplicação Web Responsiva (Frontend)", desc: "Feita em React e perfeitamente fluida.", value: 15000 },
    { id: "d2", title: "API Segura e Escalável (Backend)", desc: "Arquitetura serverless e banco de dados isolado.", value: 20000 },
    { id: "d3", title: "Painel Administrativo", desc: "Controle total sobre usuários e regras de negócio.", value: 5000 },
    { id: "d4", title: "Documentação do Sistema (Swagger/Git)", desc: "Código-fonte 100% de sua propriedade.", value: 3000 },
    { id: "d5", title: "2 Meses de Suporte Pós-Deploy", desc: "Garantia contra bugs e ajustes finos.", value: 4000, bonus: true },
  ],

  bioText: "Boutique de software especializada em sistemas web complexos. Nós não fazemos sites institucionais, nós construímos produtos digitais de alta performance.",
  bioCredentials: "Engenheiros Sêniores • AWS Select Partner • Código Limpo",
  metricsLine: "99.9% de Uptime | 50+ sistemas críticos em produção",
  testimonials: [
    { id: "t1", name: "Roberto Dias", company: "Logística RD", result: "Redução de 40% no tempo de operação", text: "Tínhamos 5 pessoas só digitando dados de um sistema para o outro. Agora o sistema próprio faz tudo em segundos." },
  ],

  payMode: "pix",
  cardInstallment: 0,
  cardCount: 0,
  pixValue: 35000,
  pixDiscount: 0,
  boletoInstallment: 12000,
  boletoCount: 3,
  
  guaranteeEnabled: true,
  guaranteeText: "Garantia incondicional de 15 dias após a primeira entrega (Sprint 1).",
  urgencyReason: "nossa squad técnica só inicia 1 novo projeto por mês",
  fullPriceText: "Soma das etapas individuais: R$ 47.000",

  closingMessage: "Essa proposta foi desenhada sob medida para automatizar sua rotina e prepará-lo para a escala. O próximo passo é confirmar de acordo abaixo para o kickoff com a engenharia.",
  ctaText: "Aprovar Desenvolvimento de Software",
};
