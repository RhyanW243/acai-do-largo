import { describe, expect, it } from "vitest";

import { getOpenStatus } from "@/lib/hours";
import {
  addLine,
  buildOrderMessage,
  countItems,
  orderTotal,
  resolveLines,
  setQuantity,
  whatsappUrl,
  type Catalog,
} from "@/lib/order";

const catalog: Catalog = {
  addOns: [
    { id: "granola", name: "Granola", price: 2 },
    { id: "banana", name: "Banana", price: 1.5 },
  ],
  products: [
    {
      id: "p1",
      categoryId: "tradicional",
      name: "Açaí Teste 300ml",
      description: "",
      price: 10,
      available: true,
      addOnIds: ["granola", "banana"],
    },
    { id: "p2", categoryId: "frutas", name: "Açaí Sem Preço", description: "", price: null, available: true },
  ],
};

describe("pedido", () => {
  it("soma quantidades do mesmo produto com os mesmos adicionais", () => {
    let lines = addLine([], "p1", ["granola", "banana"], 1);
    lines = addLine(lines, "p1", ["banana", "granola"], 2);
    lines = addLine(lines, "p1", [], 1);
    expect(lines).toHaveLength(2);
    expect(countItems(lines)).toBe(4);
  });

  it("remove o item quando a quantidade chega a zero", () => {
    const lines = addLine([], "p1", [], 1);
    expect(setQuantity(lines, lines[0]!.key, 0)).toEqual([]);
  });

  it("calcula o total com adicionais", () => {
    const lines = addLine([], "p1", ["granola", "banana"], 2);
    expect(orderTotal(resolveLines(lines, catalog))).toBe(27);
  });

  it("não mostra total quando algum preço é a consultar", () => {
    const lines = addLine(addLine([], "p1", [], 1), "p2", [], 1);
    expect(orderTotal(resolveLines(lines, catalog))).toBeNull();
    expect(buildOrderMessage({ lines }, catalog)).not.toContain("Total estimado");
  });

  it("monta a mensagem com produtos, quantidades e observações", () => {
    const lines = addLine([], "p1", ["granola"], 2);
    const message = buildOrderMessage(
      { lines, customerName: " Maria ", payment: "Pix", notes: "Sem açúcar" },
      catalog,
    );
    expect(message).toContain("• 2x Açaí Teste 300ml — R$ 24,00");
    expect(message).toContain("Adicionais: Granola");
    expect(message).toContain("*Total estimado:* R$ 24,00");
    expect(message).toContain("*Nome:* Maria");
    expect(message).toContain("*Forma de pagamento:* Pix");
    expect(message).toContain("*Observações:* Sem açúcar");
  });

  it("usa o número oficial do WhatsApp", () => {
    expect(whatsappUrl()).toBe("https://wa.me/5584996374423");
    expect(whatsappUrl("Olá teste")).toBe("https://wa.me/5584996374423?text=Ol%C3%A1%20teste");
  });
});

describe("horário de funcionamento (terça a domingo, 14h às 22h, horário de Currais Novos)", () => {
  // Currais Novos está em UTC-3. 21/12/2026 é uma segunda-feira.
  it("segunda-feira fica fechado", () => {
    expect(getOpenStatus(new Date("2026-12-21T18:00:00Z"))).toEqual({ isOpen: false, dayIndex: 1 });
  });
  it("abre às 14h na terça", () => {
    expect(getOpenStatus(new Date("2026-12-22T16:59:00Z")).isOpen).toBe(false);
    expect(getOpenStatus(new Date("2026-12-22T17:00:00Z"))).toEqual({ isOpen: true, dayIndex: 2 });
  });
  it("fecha às 22h", () => {
    expect(getOpenStatus(new Date("2026-12-28T00:59:00Z"))).toEqual({ isOpen: true, dayIndex: 0 });
    expect(getOpenStatus(new Date("2026-12-28T01:00:00Z")).isOpen).toBe(false);
  });
});
