import type { Proposal } from "../proposal";
import { todayIso } from "../proposal";

export const saudeTemplate: Partial<Proposal> = {
  company: "Saúde & Performance",
  accent: "#2ea395",
  theme: "dark-indigo",
  fontPair: "modern",
  
  offer: "Gestão e Captação de Pacientes Particulares",
  proposalDate: todayIso(),
  validityDays: 7,
  consultant: "Seu Nome",
  consultantRole: "Especialista em Marketing Médico",

  sections: [
    { id: "diagnostico", enabled: true },
    { id: "metodo", enabled: true },
    { id: "valuestack", enabled: true },
    { id: "prova", enabled: true },
    { id: "investimento", enabled: true },
    { id: "fechamento", enabled: true },
  ],

  coverEyebrow: "PROJETO CLÍNICA LOTADA",
  coverHeadline: "O caminho para triplicar pacientes particulares em 6 meses, sem depender de convênios.",
  coverSubtitle: "Um ecossistema de marketing médico ético e focado em alto ticket para valorizar sua especialidade.",
  
  diagnosisText: "Hoje a clínica atende um volume exaustivo de planos de saúde, com repasses baixos e glosas constantes. Não há controle sobre a agenda particular. Esse cenário custa em média R$ 30.000,00 por mês em subprecificação do seu tempo. Em 12 meses, isso representa R$ 360.000,00.",
  monthlyPainCost: 30000,

  methodName: "Autoridade Ética e Previsibilidade",
  methodIntro: "A maioria tenta fazer posts genéricos no Instagram e falha porque o paciente de alto padrão busca soluções específicas, não apenas entretenimento. O nosso método é diferente: focamos na jornada de busca do paciente no Google e em funis educacionais que não ferem o CRM.",
  methodSteps: [
    { id: "s1", title: "Posicionamento e Marca Pessoal" },
    { id: "s2", title: "Dominância de Buscas Locais" },
    { id: "s3", title: "Secretária Que Converte" },
    { id: "s4", title: "Fidelização e LTV" },
  ],
  milestones: [
    { id: "m1", title: "Mês 1: Posicionamento e Setup" },
    { id: "m2", title: "Mês 2: Lançamento de Campanhas Google" },
    { id: "m3", title: "Mês 3: Treinamento de Atendimento" },
  ],

  deliverables: [
    { id: "d1", title: "Estratégia de Google Ads Médico", desc: "Campanhas precisas para suas principais patologias.", value: 3500 },
    { id: "d2", title: "Páginas de Tratamento (Landing Pages)", desc: "Uma página por procedimento de alto ticket.", value: 3000 },
    { id: "d3", title: "Revisão e Treinamento da Recepção", desc: "Script de vendas para converter curiosos em pacientes.", value: 2000 },
    { id: "d4", title: "Conteúdo para Redes Sociais (30 posts)", desc: "Foco em educação e autoridade, 100% ético.", value: 1500 },
    { id: "d5", title: "Ensaio Fotográfico Profissional", desc: "Para elevar a percepção de valor da clínica.", value: 2000, bonus: true },
  ],

  bioText: "Agência especializada exclusivamente na área da saúde, compreendendo profundamente as normas dos conselhos e o perfil do paciente VIP.",
  bioCredentials: "Especialistas em Marketing Médico • Certificação Google Health",
  metricsLine: "100+ médicos assessorados | 5x aumento médio em particulares",
  testimonials: [
    { id: "t1", name: "Dra. Fernanda Lima", company: "Instituto Lima de Dermatologia", result: "Fila de espera de 2 meses", text: "Antes eu atendia 40 convênios por dia e chegava em casa esgotada. Hoje atendo 10 particulares com o triplo da receita." },
  ],

  payMode: "cartao",
  cardInstallment: 950,
  cardCount: 12,
  pixValue: 10000,
  pixDiscount: 10,
  boletoInstallment: 0,
  boletoCount: 0,
  
  guaranteeEnabled: true,
  guaranteeText: "Se não gerarmos novos agendamentos no primeiro mês de tráfego, devolvemos o fee.",
  urgencyReason: "trabalhamos com exclusividade de especialidade por região",
  fullPriceText: "Valor normal de mercado: R$ 12.000",

  closingMessage: "Essa proposta foi desenhada sob medida para elevar o padrão da clínica. O próximo passo é um só: confirmar de acordo abaixo para mudarmos seu perfil de pacientes.",
  ctaText: "Aprovar Projeto Clínica Lotada",
};
