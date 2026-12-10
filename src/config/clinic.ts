/**
 * Configuração central do consultório.
 *
 * IMPORTANTE — dados pendentes de confirmação:
 * - whatsappNumber: informe apenas o número real, em formato internacional,
 *   somente dígitos (ex.: "5571999999999"). Enquanto estiver vazio, os CTAs
 *   exibem um aviso honesto em vez de simular um agendamento.
 * - crm: informe o registro profissional antes da publicação.
 * - address: informe o endereço completo do consultório quando confirmado.
 * - professionalBiography: substitui o texto institucional provisório.
 * - logo / doctorPhoto: caminhos dos arquivos oficiais em /public/images.
 *
 * Nenhum dado fictício deve ser publicado neste site.
 */

export type IconKey =
  | "stethoscope"
  | "clipboard-check"
  | "map-pin"
  | "video"
  | "message-circle"
  | "calendar-check"
  | "shield-check"
  | "ear"
  | "heart-handshake"
  | "user-round"
  | "activity"
  | "zap";

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface ServiceItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconKey;
}

export interface ModalityItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly detail: string;
  readonly icon: IconKey;
  readonly tone: "light" | "dark";
}

export interface PrincipleItem {
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconKey;
}

export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const clinic = {
  doctorName: "Dr. Laerte Lima",
  shortName: "Dr. Laerte Lima",
  specialty: "Dor e Performance",
  city: "Alagoinhas",
  state: "Bahia",
  stateCode: "BA",
  /** Somente dígitos, com DDI + DDD. Ex.: "5571999999999". */
  whatsappNumber: "557582965606",
  whatsappChannels: {
    presencial: {
      number: "557582965606",
      label: "Atendimento Presencial",
      detail: "Consultas em Alagoinhas — BA",
      message:
        "Olá! Gostaria de agendar uma consulta presencial com o Dr. Laerte Lima.",
    },
    online: {
      number: "5575999816556",
      label: "Consultoria Online",
      detail: "Atendimento por videoconferência",
      message:
        "Olá! Gostaria de saber mais sobre a consultoria online com o Dr. Laerte Lima.",
    },
  },
  whatsappMessage:
    "Olá! Gostaria de obter informações sobre as consultas do Dr. Laerte Lima.",
  crm: "BA-54072",
  address: {
    clinicName: "Clínica Imédia — Centro Médico e Diagnóstico",
    street: "Praça Ruy Barbosa, 234",
    district: "Centro",
    city: "Alagoinhas",
    state: "Bahia",
    stateCode: "BA",
    zip: "48000-101",
    mapsUrl: "https://maps.app.goo.gl/3ARvxWEiq7mVwPiw7?g_st=iwb",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Cl%C3%ADnica+Im%C3%A9dia+-+Pra%C3%A7a+Ruy+Barbosa,+234+-+Centro,+Alagoinhas+-+BA,+48000-101&output=embed&hl=pt-BR&z=17",
  },
  clinicPhoto: "/images/local-clinica.webp",
  instagramUrl: "https://www.instagram.com/drlaertelima_?jplx=OHI3bTNpczZ0ZXcy",
  instagramHandle: "@drlaertelima_",
  consultationTypes: ["Consulta médica", "Avaliação médica"] as const,
  professionalBiography: "",
  logo: "",
  doctorPhoto: "/images/hero-portrait.webp",
  aboutPhoto: "/images/sobre.jpg",
  /** Provisório — confirmar o domínio oficial antes da publicação. */
  siteUrl: "https://www.drlaertelima.com.br",
} as const;

export const navItems: readonly NavItem[] = [
  { id: "inicio", label: "Home", href: "#inicio" },
  { id: "atuacoes", label: "Atuações", href: "#atuacoes" },
  { id: "sobre", label: "Sobre", href: "#sobre" },
  { id: "atendimentos", label: "Atendimentos", href: "#atendimentos" },
  { id: "contato", label: "Contato", href: "#contato" },
];

export const services: readonly ServiceItem[] = [
  {
    id: "dor",
    index: "01",
    title: "Avaliação e Manejo da Dor",
    description:
      "Investigação clínica criteriosa para identificar a origem de dores agudas ou crônicas e definir condutas assertivas.",
    icon: "activity",
  },
  {
    id: "performance",
    index: "02",
    title: "Performance Física",
    description:
      "Estratégias médicas voltadas à melhora da capacidade física, disposição, composição corporal e rendimento.",
    icon: "zap",
  },
  {
    id: "recuperacao",
    index: "03",
    title: "Recuperação e Prevenção",
    description:
      "Cuidado direcionado para acelerar o retorno seguro às atividades diárias e esportivas após lesões ou limitações.",
    icon: "shield-check",
  },
  {
    id: "acompanhamento",
    index: "04",
    title: "Acompanhamento Contínuo",
    description:
      "Seguimento próximo presencial ou online para monitorar sua evolução, ajustar condutas e sustentar resultados.",
    icon: "calendar-check",
  },
];

export const processSteps: readonly ProcessStep[] = [
  {
    step: "1° Passo",
    title: "1° Passo",
    description:
      "Entre em contato conosco pelo WhatsApp e agende uma consulta (presencial em Alagoinhas ou telemedicina);",
  },
  {
    step: "2° Passo",
    title: "2° Passo",
    description:
      "Receba todas as orientações sobre data, horário, endereço do consultório ou link da videochamada;",
  },
  {
    step: "3° Passo",
    title: "3° Passo",
    description:
      "Realize sua consulta com escuta atenta, exame clínico criterioso e esclarecimento completo das suas dúvidas;",
  },
  {
    step: "4° Passo",
    title: "4° Passo",
    description:
      "Conte com um plano terapêutico individualizado e acompanhamento próximo para a continuidade do cuidado.",
  },
];

export const modalities: readonly ModalityItem[] = [
  {
    id: "presencial",
    title: "Atendimento presencial",
    description:
      "Consultas em consultório em Alagoinhas, na Bahia, com exame físico completo e avaliação presencial.",
    detail: "Clínica Imédia — Praça Ruy Barbosa, 234, Centro, Alagoinhas — BA.",
    icon: "map-pin",
    tone: "dark",
  },
  {
    id: "online",
    title: "Consultoria online",
    description:
      "Atendimento por videoconferência para quem está em outra cidade ou prefere acompanhar à distância.",
    detail: "Orientações de acesso enviadas após a confirmação pelo WhatsApp.",
    icon: "video",
    tone: "light",
  },
];

export const principles: readonly PrincipleItem[] = [
  {
    index: "01",
    title: "Escuta e contexto",
    description:
      "Cada caso é avaliado considerando sua rotina, seu histórico de dor e suas metas físicas.",
    icon: "user-round",
  },
  {
    index: "02",
    title: "Avaliação criteriosa",
    description:
      "Exame clínico detalhado e revisão de exames para buscar a origem do problema, não apenas o sintoma.",
    icon: "ear",
  },
  {
    index: "03",
    title: "Conduta individualizada",
    description:
      "Decisões práticas e seguras alinhadas ao que realmente funciona para o seu momento.",
    icon: "shield-check",
  },
  {
    index: "04",
    title: "Continuidade",
    description:
      "Acompanhamento próximo da evolução para ajustar o plano e sustentar os resultados.",
    icon: "calendar-check",
  },
];

export const faqs: readonly FaqItem[] = [
  {
    question: "Como faço para agendar uma consulta?",
    answer:
      "O agendamento é realizado pelo WhatsApp. Entre em contato para consultar a disponibilidade, conhecer as modalidades de atendimento e receber as orientações necessárias.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "São oferecidas consultas presenciais em Alagoinhas, Bahia, e consultas online, conforme a adequação de cada caso.",
  },
  {
    question: "Onde o Dr. Laerte Lima atende?",
    answer:
      "O atendimento presencial acontece em Alagoinhas, Bahia. O endereço completo é informado durante o processo de agendamento.",
  },
  {
    question: "Como funciona a consulta online?",
    answer:
      "A consulta acontece por videoconferência, em ambiente reservado. As orientações para acesso são fornecidas após a confirmação do agendamento, respeitando as normas da telemedicina.",
  },
  {
    question: "O que preciso para minha primeira consulta?",
    answer:
      "É importante ter em mãos exames recentes, relatórios médicos e informações sobre medicamentos em uso, quando disponíveis. Isso pode contribuir para uma avaliação mais completa.",
  },
  {
    question: "Ainda tenho dúvidas. Como posso entrar em contato?",
    answer:
      "Você pode conversar diretamente pelo WhatsApp para receber informações sobre o atendimento e o agendamento.",
  },
];

export type WhatsAppModality = "presencial" | "online";

/** Retorna o link do WhatsApp para a modalidade informada ou null quando indisponível. */
export function getWhatsAppUrl(
  modalityOrMessage: WhatsAppModality | string = "presencial",
  customMessage?: string,
): string | null {
  const isModality =
    modalityOrMessage === "presencial" || modalityOrMessage === "online";
  const channel = isModality
    ? clinic.whatsappChannels[modalityOrMessage]
    : clinic.whatsappChannels.presencial;
  const message =
    customMessage ?? (isModality ? channel.message : modalityOrMessage);
  const digits = channel.number.replace(/\D/g, "");

  if (digits.length < 10) {
    return null;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppUrl() !== null;
}

export const specialtyLabel = `${clinic.specialty} · ${clinic.city}, ${clinic.stateCode}`;
