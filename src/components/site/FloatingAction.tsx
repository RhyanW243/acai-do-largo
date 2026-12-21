import { ShoppingBag } from "lucide-react";

import { greetingMessage, whatsappUrl } from "@/lib/order";

import { useCart } from "./cart-context";
import { WhatsAppIcon } from "./icons";

const base =
  "fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-gradient-brand font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6";

/** Botão flutuante: abre o pedido quando há itens, senão leva ao WhatsApp. */
export function FloatingAction() {
  const { count, setOpen } = useCart();

  if (count > 0) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={`${base} h-14 px-5`}>
        <ShoppingBag className="size-5" aria-hidden="true" />
        Ver pedido
        <span className="flex size-6 items-center justify-center rounded-full bg-background text-xs text-foreground">
          {count}
        </span>
      </button>
    );
  }

  return (
    <a
      href={whatsappUrl(greetingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Açaí do Largo no WhatsApp"
      className={`${base} size-14 justify-center`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
