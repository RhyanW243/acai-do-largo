/**
 * CARDÁPIO DO AÇAÍ DO LARGO
 *
 * O cardápio oficial ainda não foi enviado, por isso as listas `products` e `addOns`
 * estão vazias e o site mostra "Cardápio em atualização".
 *
 * Para publicar o cardápio, basta preencher as listas abaixo. Exemplo de formato
 * (NÃO é um produto real):
 *
 *   import fotoExemplo from "@/assets/minha-foto.webp";
 *
 *   export const addOns: AddOn[] = [
 *     { id: "exemplo-adicional", name: "Nome do adicional", price: 0 },
 *   ];
 *
 *   export const products: Product[] = [
 *     {
 *       id: "exemplo-produto",
 *       categoryId: "tradicional",
 *       name: "Nome do produto",
 *       description: "Descrição do produto.",
 *       price: 0,               // em reais; use null para "Consulte"
 *       image: fotoExemplo,     // opcional
 *       available: true,        // false = aparece como indisponível
 *       addOnIds: ["exemplo-adicional"], // opcional
 *     },
 *   ];
 */

export type CategoryId = "tradicional" | "frutas" | "especiais" | "combinacoes" | "adicionais";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface AddOn {
  id: string;
  name: string;
  /** Preço em reais; null quando o valor deve ser consultado. */
  price: number | null;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  /** Preço em reais; null quando o valor deve ser consultado. */
  price: number | null;
  image?: string;
  available: boolean;
  /** Adicionais que o cliente pode escolher para este produto. */
  addOnIds?: string[];
}

export const categories: Category[] = [
  { id: "tradicional", name: "Açaí tradicional", description: "O açaí puro, do seu jeito." },
  { id: "frutas", name: "Açaí com frutas", description: "Açaí acompanhado de frutas." },
  { id: "especiais", name: "Açaí especiais", description: "As receitas especiais da casa." },
  { id: "combinacoes", name: "Combinações", description: "Combinações prontas para pedir." },
  {
    id: "adicionais",
    name: "Adicionais e acompanhamentos",
    description: "Complementos para montar o seu açaí.",
  },
];

/** Preencha com os adicionais oficiais. */
export const addOns: AddOn[] = [];

/** Preencha com os produtos oficiais. */
export const products: Product[] = [];
