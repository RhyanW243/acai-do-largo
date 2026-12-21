/**
 * DADOS OFICIAIS DO AÇAÍ DO LARGO
 * Edite este arquivo para atualizar endereço, contatos, horários e formas de pagamento.
 * Todo o site lê as informações daqui.
 */

export interface DayHours {
  /** Nome do dia, na ordem de Date.getDay(): 0 = domingo. */
  day: string;
  /** "HH:MM" ou null quando fechado. */
  open: string | null;
  close: string | null;
}

export const business = {
  name: "Açaí do Largo",
  cityState: "Currais Novos – RN",
  address: {
    street: "Avenida Júnior Toscano, 300",
    complement: "Praça do Largo",
    city: "Currais Novos",
    state: "RN",
    full: "Avenida Júnior Toscano, 300 – Praça do Largo, Currais Novos – RN",
  },
  whatsapp: {
    /** Número no formato internacional, somente dígitos. */
    number: "5584996374423",
    display: "(84) 99637-4423",
  },
  instagram: {
    handle: "@acaidolargocn",
    url: "https://www.instagram.com/acaidolargocn/",
  },
  timeZone: "America/Fortaleza",
  hoursSummary: "Terça a domingo, das 14h às 22h",
  payments: ["Pix", "Dinheiro", "Cartão"],
} as const;

export type PaymentMethod = (typeof business.payments)[number];

/** Índice 0 = domingo … 6 = sábado. */
export const weekHours: DayHours[] = [
  { day: "Domingo", open: "14:00", close: "22:00" },
  { day: "Segunda-feira", open: null, close: null },
  { day: "Terça-feira", open: "14:00", close: "22:00" },
  { day: "Quarta-feira", open: "14:00", close: "22:00" },
  { day: "Quinta-feira", open: "14:00", close: "22:00" },
  { day: "Sexta-feira", open: "14:00", close: "22:00" },
  { day: "Sábado", open: "14:00", close: "22:00" },
];

/** Ordem de exibição na tela: começa na terça e termina na segunda. */
export const weekDisplayOrder = [2, 3, 4, 5, 6, 0, 1] as const;

const encodedAddress = encodeURIComponent(business.address.full);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
