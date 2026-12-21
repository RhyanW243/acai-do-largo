import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { CartProvider } from "@/components/site/cart-context";
import { CartSheet } from "@/components/site/CartSheet";
import { Contact } from "@/components/site/Contact";
import { FloatingAction } from "@/components/site/FloatingAction";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Location } from "@/components/site/Location";
import { MenuSection } from "@/components/site/MenuSection";
import { business, weekHours } from "@/config/business";

const title = "Açaí do Largo — Açaí em Currais Novos, RN";
const description =
  "Açaí do Largo, na Praça do Largo em Currais Novos – RN. Aberto de terça a domingo, das 14h às 22h. Faça seu pedido pelo WhatsApp.";

const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Dados estruturados para buscadores, somente com informações confirmadas.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: business.name,
  telephone: `+${business.whatsapp.number}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.street} – ${business.address.complement}`,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    addressCountry: "BR",
  },
  sameAs: [business.instagram.url],
  paymentAccepted: business.payments.join(", "),
  openingHoursSpecification: weekHours.flatMap((day, index) =>
    day.open && day.close
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: SCHEMA_DAYS[index],
            opens: day.open,
            closes: day.close,
          },
        ]
      : [],
  ),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <a
        href="#cardapio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2"
      >
        Ir para o cardápio
      </a>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
      <CartSheet />
      <FloatingAction />
    </CartProvider>
  );
}
