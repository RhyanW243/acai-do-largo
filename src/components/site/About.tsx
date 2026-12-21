import { CalendarDays, MapPin, MessageCircle } from "lucide-react";

import { business } from "@/config/business";
import { galleryPhotos } from "@/config/gallery";

import { Reveal } from "./Reveal";

const highlights = [
  {
    icon: MapPin,
    title: "Na Praça do Largo",
    text: `${business.address.street}, em ${business.address.city}.`,
  },
  {
    icon: CalendarDays,
    title: "De terça a domingo",
    text: "Aberto das 14h às 22h para a sua pausa da tarde ou da noite.",
  },
  {
    icon: MessageCircle,
    title: "Pedido pelo WhatsApp",
    text: "Fale direto com a gente e faça o seu pedido com praticidade.",
  },
];

export function About() {
  const photo = galleryPhotos[1];

  return (
    <section id="sobre" className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <div className="glow-orb absolute -bottom-40 -left-40 size-[30rem] opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-glow">Sobre nós</p>
          <h2 className="mt-3 text-3xl font-extrabold text-balance sm:text-4xl md:text-5xl">
            O açaí da Praça do Largo, em Currais Novos
          </h2>
          <p className="mt-5 text-lg text-pretty text-muted-foreground">
            O {business.name} é o seu ponto de encontro com o açaí em {business.cityState}. Um
            lugar para fazer uma pausa, reunir quem você gosta e aproveitar um açaí cremoso, do
            jeito que combina com você.
          </p>
          <p className="mt-4 text-lg text-pretty text-muted-foreground">
            Venha nos visitar na Praça do Largo ou chame a gente no WhatsApp — será um prazer
            atender você.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl border border-border bg-card/70 p-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {photo ? (
          <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-8 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              width={1000}
              height={1000}
              className="relative aspect-square w-full rounded-[2rem] border border-border object-cover shadow-glow"
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
