import { ArrowDown, Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { galleryIsIllustrative, heroPhoto } from "@/config/gallery";
import { products } from "@/config/menu";
import { greetingMessage, whatsappUrl } from "@/lib/order";

import { WhatsAppIcon } from "./icons";

export function Hero() {
  // Com o cardápio publicado, o pedido começa pela escolha dos produtos.
  const hasMenu = products.length > 0;

  return (
    <section id="inicio" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-36 lg:pb-24">
      <div className="glow-orb absolute -top-24 -left-24 size-[28rem]" aria-hidden="true" />
      <div className="glow-orb absolute top-1/2 -right-40 size-[34rem] opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow backdrop-blur-md">
            <MapPin className="size-3.5" aria-hidden="true" />
            {business.address.complement} · {business.address.city}
          </p>

          <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-extrabold text-balance sm:text-6xl lg:text-7xl">
            Seu momento <span className="text-gradient-brand">mais gostoso</span> começa aqui!
          </h1>

          <p className="mx-auto mt-5 max-w-md text-lg text-pretty text-muted-foreground lg:mx-0 lg:text-xl">
            Descubra o sabor e a cremosidade do açaí que combina com você.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild variant="brand" size="xl">
              {hasMenu ? (
                <a href="#cardapio">Faça seu pedido</a>
              ) : (
                <a href={whatsappUrl(greetingMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Faça seu pedido
                </a>
              )}
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#cardapio">
                Conheça nosso cardápio
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-4 text-primary-glow" aria-hidden="true" />
            {business.hoursSummary}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute inset-6 rounded-full bg-primary/50 blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-glow">
            <img
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={1000}
              height={1250}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/80 to-transparent" aria-hidden="true" />
            {galleryIsIllustrative ? (
              <span className="absolute bottom-3 left-4 text-[0.7rem] text-foreground/70">Imagem ilustrativa</span>
            ) : null}
          </div>
          <div className="float-soft absolute -top-4 -right-2 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-glow backdrop-blur-md sm:-right-6">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary-glow">Pagamento</p>
            <p className="mt-0.5 text-sm font-semibold">{business.payments.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
