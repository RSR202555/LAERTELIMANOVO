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
  | "user-round";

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
  specialty: "Clínica Médica",
  city: "Alagoinhas",
  state: "Bahia",
  stateCode: "BA",
  /** Somente dígitos, com DDI + DDD. Ex.: "5571999999999". */
  whatsappNumber: "",
  whatsappMessage:
    "Olá! Gostaria de obter informações sobre as consultas do Dr. Laerte Lima.",
  crm: "",
  address: {
    street: "",
    district: "",
    city: "Alagoinhas",
    state: "BA",
    zip: "",
  },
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
    id: "consultorio",
    index: "01",
    title: "Consultório",
    description:
      "Ambiente confortável para um atendimento individualizado. No consultório temos tempo para lhe ouvir com toda atenção.",
    icon: "user-round",
  },
  {
    id: "telemedicina",
    index: "02",
    title: "Telemedicina",
    description:
      "A telemedicina é uma evolução nos cuidados. Atendimento de qualidade a qualquer distância por videoconferência.",
    icon: "video",
  },
  {
    id: "avaliacao-medica",
    index: "03",
    title: "Avaliação médica",
    description:
      "Análise clínica completa para investigar sintomas, revisar exames e definir condutas com rigor científico.",
    icon: "clipboard-check",
  },
  {
    id: "acompanhamento",
    index: "04",
    title: "Acompanhamento",
    description:
      "Seguimento contínuo após a consulta para monitorar sua evolução, ajustar condutas e promover qualidade de vida.",
    icon: "heart-handshake",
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
      "Consultas no consultório, em Alagoinhas, na Bahia, com a proximidade do atendimento frente a frente.",
    detail: "O endereço completo é informado no momento do agendamento.",
    icon: "map-pin",
    tone: "dark",
  },
  {
    id: "online",
    title: "Atendimento online",
    description:
      "Consultas por videochamada para quem está fora da cidade ou prefere o atendimento à distância.",
    detail: "A plataforma e as orientações de acesso são combinadas no agendamento.",
    icon: "video",
    tone: "light",
  },
];

export const principles: readonly PrincipleItem[] = [
  {
    index: "01",
    title: "Atenção individualizada",
    description:
      "Cada paciente é único. O tempo da consulta é dedicado a compreender o seu caso, sem pressa e sem generalizações.",
    icon: "user-round",
  },
  {
    index: "02",
    title: "Escuta",
    description:
      "Ouvir com atenção é o primeiro passo do cuidado. As suas dúvidas e o seu contexto fazem parte da avaliação.",
    icon: "ear",
  },
  {
    index: "03",
    title: "Responsabilidade",
    description:
      "Condutas e orientações são apresentadas com clareza, dentro do que é seguro e adequado para cada situação.",
    icon: "shield-check",
  },
  {
    index: "04",
    title: "Acompanhamento",
    description:
      "O cuidado não termina na consulta. O acompanhamento organiza os próximos passos e dá continuidade ao tratamento.",
    icon: "calendar-check",
  },
];

export const faqs: readonly FaqItem[] = [
  {
    question: "Como faço para agendar uma consulta?",
    answer:
      "O agendamento é feito pelo WhatsApp, canal oficial de contato do consultório. Ao iniciar a conversa, você recebe as orientações sobre disponibilidade, modalidade e próximos passos.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "As duas modalidades estão disponíveis: consultas presenciais em Alagoinhas, na Bahia, e consultas online por videochamada.",
  },
  {
    question: "Onde o Dr. Laerte atende?",
    answer:
      "O atendimento presencial acontece em Alagoinhas, Bahia. O endereço completo do consultório é informado no momento do agendamento.",
  },
  {
    question: "Como funciona a consulta online?",
    answer:
      "A consulta online acontece por videochamada. A plataforma e as orientações de acesso são combinadas no momento do agendamento.",
  },
  {
    question: "Como obtenho informações sobre o atendimento?",
    answer:
      "Pelo WhatsApp. Você pode tirar dúvidas sobre modalidades, disponibilidade, preparo para a consulta e demais orientações.",
  },
];

/** Retorna o link do WhatsApp ou null quando o número ainda não foi configurado. */
export function getWhatsAppUrl(message: string = clinic.whatsappMessage): string | null {
  const digits = clinic.whatsappNumber.replace(/\D/g, "");

  if (digits.length < 10) {
    return null;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppUrl() !== null;
}

export const specialtyLabel = `${clinic.specialty} · ${clinic.city}, ${clinic.stateCode}`;
