import { ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { business } from "@/config/business";
import { addOns, products } from "@/config/menu";
import { buildOrderMessage, formatPrice, greetingMessage, orderTotal, resolveLines, whatsappUrl } from "@/lib/order";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { WhatsAppIcon } from "./icons";
import { QuantityStepper } from "./QuantityStepper";

const catalog = { products, addOns };

export function CartSheet() {
  const { lines, count, isOpen, setOpen, updateQuantity, clear } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [payment, setPayment] = useState<string>("");
  const [notes, setNotes] = useState("");

  const resolved = resolveLines(lines, catalog);
  const total = orderTotal(resolved);
  const message = buildOrderMessage({ lines, customerName, payment, notes }, catalog);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-border bg-surface p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5 text-left">
          <SheetTitle className="font-display text-2xl">Seu pedido</SheetTitle>
          <SheetDescription>Confira os itens e finalize pelo WhatsApp.</SheetDescription>
        </SheetHeader>

        {resolved.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="size-10 text-primary-glow" aria-hidden="true" />
            <p className="text-muted-foreground">Seu pedido está vazio. Escolha os produtos no cardápio.</p>
            <Button asChild variant="glass" size="pill" onClick={() => setOpen(false)}>
              <a href="#cardapio">Ver cardápio</a>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <ul className="space-y-3">
                {resolved.map(({ line, product, addOns: lineAddOns, unitPrice }) => (
                  <li key={line.key} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold">{product.name}</p>
                        {lineAddOns.length > 0 ? (
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            + {lineAddOns.map((a) => a.name).join(", ")}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.key, 0)}
                        className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-foreground"
                        aria-label={`Remover ${product.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <QuantityStepper
                        value={line.quantity}
                        onChange={(q) => updateQuantity(line.key, q)}
                        label={`Quantidade de ${product.name}`}
                      />
                      <p className="font-display font-bold text-primary-glow">
                        {formatPrice(unitPrice === null ? null : unitPrice * line.quantity)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="order-name">Seu nome (opcional)</Label>
                  <Input id="order-name" value={customerName} maxLength={60} autoComplete="given-name" onChange={(e) => setCustomerName(e.target.value)} className="h-11 rounded-xl" />
                </div>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium">Forma de pagamento (opcional)</legend>
                  <div className="flex flex-wrap gap-2">
                    {business.payments.map((method) => (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={payment === method}
                        onClick={() => setPayment(payment === method ? "" : method)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                          payment === method
                            ? "border-transparent bg-primary text-primary-foreground"
                            : "border-border bg-foreground/5 text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="space-y-2">
                  <Label htmlFor="order-notes">Observações</Label>
                  <Textarea id="order-notes" value={notes} maxLength={400} rows={3} placeholder="Ex.: sem granola, colher extra…" onChange={(e) => setNotes(e.target.value)} className="rounded-xl" />
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-border p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {count} {count === 1 ? "item" : "itens"}
                </span>
                <span className="font-display text-xl font-bold">
                  {total === null ? "Total a confirmar" : `Total ${formatPrice(total)}`}
                </span>
              </div>
              <Button asChild variant="brand" size="xl" className="w-full">
                <a href={whatsappUrl(message || greetingMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Enviar pedido pelo WhatsApp
                </a>
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                O pedido só é confirmado pelo atendimento no WhatsApp. Pagamento e forma de
                recebimento são combinados diretamente com a loja.
              </p>
              <button type="button" onClick={clear} className="mx-auto block text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">
                Limpar pedido
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
