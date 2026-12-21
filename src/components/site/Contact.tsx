import { Banknote, Clock, CreditCard, MapPin, QrCode, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business, mapsUrl } from "@/config/business";
import { greetingMessage, whatsappUrl } from "@/lib/order";

import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const paymentIcons: Record<string, LucideIcon> = {
  Pix: QrCode,
  Dinheiro: Banknote,
  Cartão: CreditCard,
};

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden py-20 sm:py-28">
      <div className="glow-orb absolute top-0 left-1/2 size-[36rem] -translate-x-1/2 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contato"
          title="Fale com a gente"
          description="Tire dúvidas e faça o seu pedido pelos nossos canais oficiais."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-between gap-8 rounded-3xl bg-gradient-brand p-7 shadow-glow sm:p-9">
            <div>
              <WhatsAppIcon className="size-10" />
              <h3 className="mt-4 text-3xl font-extrabold">Peça pelo WhatsApp</h3>
              <p className="mt-2 text-primary-foreground/85">
                Atendimento {business.hoursSummary.toLowerCase()}.
              </p>
              <p className="mt-4 font-display text-2xl font-bold">{business.whatsapp.display}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="xl" className="rounded-full bg-foreground font-semibold text-background hover:bg-foreground/90">
                <a href={whatsappUrl(greetingMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Chamar no WhatsApp
                </a>
              </Button>
              <Button asChild variant="glass" size="xl" className="bg-background/25">
                <a href={business.instagram.url} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  {business.instagram.handle}
                </a>
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={80} className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <MapPin className="mt-0.5 size-5 text-primary-glow" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-normal">Endereço</h3>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    {business.address.full}
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <Clock className="mt-0.5 size-5 text-primary-glow" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-normal">Horários</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{business.hoursSummary}</p>
                  <p className="text-sm text-muted-foreground">Segunda-feira: fechado</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160} className="rounded-3xl border border-border bg-card p-6">
              <div id="pagamento">
                <h3 className="text-2xl font-bold">Formas de pagamento</h3>
                <ul className="mt-5 grid grid-cols-3 gap-3">
                  {business.payments.map((method) => {
                    const Icon = paymentIcons[method] ?? CreditCard;
                    return (
                      <li key={method} className="flex flex-col items-center gap-2 rounded-2xl bg-secondary px-2 py-5 text-center">
                        <Icon className="size-7 text-primary-glow" aria-hidden="true" />
                        <span className="text-sm font-semibold">{method}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
