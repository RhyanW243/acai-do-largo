import { business } from "@/config/business";
import type { AddOn, Product } from "@/config/menu";

export interface Catalog {
  products: Product[];
  addOns: AddOn[];
}

export interface CartLine {
  /** Identifica produto + combinação de adicionais. */
  key: string;
  productId: string;
  addOnIds: string[];
  quantity: number;
}

export interface OrderDetails {
  lines: CartLine[];
  customerName?: string;
  payment?: string;
  notes?: string;
}

export const MAX_QUANTITY = 50;

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(value: number | null): string {
  // Intl usa espaço não separável; trocamos por espaço comum para mensagens e telas.
  return value === null ? "Consulte" : brl.format(value).replace(/\u00a0/g, " ");
}

function lineKey(productId: string, addOnIds: string[]): string {
  return [productId, ...[...addOnIds].sort()].join("|");
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(0, Math.floor(quantity)));
}

export function addLine(
  lines: CartLine[],
  productId: string,
  addOnIds: string[],
  quantity: number,
): CartLine[] {
  const key = lineKey(productId, addOnIds);
  const existing = lines.find((l) => l.key === key);
  if (existing) {
    return setQuantity(lines, key, existing.quantity + quantity);
  }
  const qty = clampQuantity(quantity);
  return qty > 0 ? [...lines, { key, productId, addOnIds: [...addOnIds].sort(), quantity: qty }] : lines;
}

/** Quantidade zero (ou menor) remove o item. */
export function setQuantity(lines: CartLine[], key: string, quantity: number): CartLine[] {
  const qty = clampQuantity(quantity);
  return qty === 0
    ? lines.filter((l) => l.key !== key)
    : lines.map((l) => (l.key === key ? { ...l, quantity: qty } : l));
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export interface ResolvedLine {
  line: CartLine;
  product: Product;
  addOns: AddOn[];
  /** Preço de uma unidade com adicionais; null se algum valor for "Consulte". */
  unitPrice: number | null;
}

/** Junta os itens do pedido com o cardápio; ignora produtos que não existem mais. */
export function resolveLines(lines: CartLine[], catalog: Catalog): ResolvedLine[] {
  const resolved: ResolvedLine[] = [];
  for (const line of lines) {
    const product = catalog.products.find((p) => p.id === line.productId);
    if (!product) continue;
    const addOns = line.addOnIds
      .map((id) => catalog.addOns.find((a) => a.id === id))
      .filter((a): a is AddOn => !!a);
    const prices = [product.price, ...addOns.map((a) => a.price)];
    const unitPrice = prices.some((p) => p === null)
      ? null
      : prices.reduce<number>((sum, p) => sum + (p ?? 0), 0);
    resolved.push({ line, product, addOns, unitPrice });
  }
  return resolved;
}

/** Total do pedido; null quando algum item tem preço a consultar. */
export function orderTotal(resolved: ResolvedLine[]): number | null {
  let total = 0;
  for (const r of resolved) {
    if (r.unitPrice === null) return null;
    total += r.unitPrice * r.line.quantity;
  }
  return total;
}

export function buildOrderMessage(order: OrderDetails, catalog: Catalog): string {
  const resolved = resolveLines(order.lines, catalog);
  const out: string[] = [`Olá, ${business.name}! Gostaria de fazer um pedido:`, ""];
  for (const r of resolved) {
    const price = r.unitPrice === null ? "" : ` — ${formatPrice(r.unitPrice * r.line.quantity)}`;
    out.push(`• ${r.line.quantity}x ${r.product.name}${price}`);
    if (r.addOns.length > 0) {
      out.push(`   Adicionais: ${r.addOns.map((a) => a.name).join(", ")}`);
    }
  }
  const total = orderTotal(resolved);
  out.push("");
  if (total !== null) out.push(`*Total estimado:* ${formatPrice(total)}`);
  const name = order.customerName?.trim();
  if (name) out.push(`*Nome:* ${name}`);
  if (order.payment) out.push(`*Forma de pagamento:* ${order.payment}`);
  const notes = order.notes?.trim();
  if (notes) out.push(`*Observações:* ${notes}`);
  return out.join("\n").trim();
}

/** Link do WhatsApp oficial, com mensagem opcional já preenchida. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${business.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const greetingMessage = "Olá! Vim pelo site e gostaria de fazer um pedido.";
