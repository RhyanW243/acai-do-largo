import { MapPin, Navigation } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { business, mapsEmbedUrl, mapsUrl, weekDisplayOrder, weekHours } from "@/config/business";
import { formatDayHours, getOpenStatus, type OpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Location() {
  // Calculado só no navegador para refletir o momento atual do visitante.
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="localizacao" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Localização e horários"
          title="Estamos na Praça do Largo"
          description="Venha nos visitar em Currais Novos."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="relative h-64 bg-secondary sm:h-80">
              <iframe
                title={`Mapa: ${business.address.full}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0 [filter:invert(0.92)_hue-rotate(200deg)_saturate(0.7)_contrast(0.9)]"
              />
            </div>
            <div className="grid gap-5 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <address className="not-italic">
                  <p className="text-lg font-bold">{business.address.street}</p>
                  <p className="text-muted-foreground">
                    {business.address.complement} · {business.address.city} – {business.address.state}
                  </p>
                </address>
              </div>
              <Button asChild variant="brand" size="xl">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation />
                  Abrir no Google Maps
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="rounded-3xl border border-border bg-card p-6" >
            <div id="horarios" className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-bold">Horários</h3>
              {status ? (
                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                    status.isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  <span className={cn("size-2 rounded-full", status.isOpen ? "bg-primary-foreground" : "bg-muted-foreground")} aria-hidden="true" />
                  {status.isOpen ? "Aberto agora" : "Fechado agora"}
                </span>
              ) : null}
            </div>
            <ul className="mt-5 space-y-1.5">
              {weekDisplayOrder.map((index) => {
                const day = weekHours[index];
                if (!day) return null;
                const isToday = status?.dayIndex === index;
                return (
                  <li
                    key={day.day}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm",
                      isToday ? "bg-secondary font-semibold" : "bg-foreground/[0.03]",
                    )}
                  >
                    <span>
                      {day.day}
                      {isToday ? <span className="ml-2 text-xs font-medium text-primary-glow">hoje</span> : null}
                    </span>
                    <span className={day.open ? "tabular-nums" : "text-muted-foreground"}>{formatDayHours(day)}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
