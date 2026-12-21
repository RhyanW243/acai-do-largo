import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { galleryIsIllustrative, galleryPhotos } from "@/config/gallery";
import { cn } from "@/lib/utils";

import { InstagramIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  return (
    <section id="galeria" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Galeria"
          title="Para comer com os olhos"
          description={
            galleryIsIllustrative
              ? "Imagens ilustrativas. As fotos reais dos nossos produtos chegam em breve."
              : "Um pouco do que você encontra no Açaí do Largo."
          }
        />

        <div className="mt-10 grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
          {galleryPhotos.map((photo, index) => (
            <Reveal
              key={photo.src + index}
              delay={index * 60}
              className={cn(
                "group overflow-hidden rounded-3xl border border-border bg-card",
                photo.shape === "tall" && "row-span-2",
                index === 0 && "lg:col-span-2",
              )}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Reveal>
          ))}
          <Reveal className="col-span-2 flex flex-col items-start justify-center rounded-3xl bg-gradient-brand p-6 sm:col-span-1 sm:row-span-2 lg:col-span-1 lg:row-span-1">
            <p className="font-display text-xl leading-tight font-bold">Veja mais no Instagram</p>
            <Button asChild variant="glass" size="pill" className="mt-3 bg-background/25">
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                {business.instagram.handle}
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
