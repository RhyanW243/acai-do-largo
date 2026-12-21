import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { business } from "@/config/business";
import { greetingMessage, whatsappUrl } from "@/lib/order";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#sobre", label: "Sobre" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <a href="#inicio" aria-label={`${business.name} — início`} className="rounded-xl">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brand" size="pill" className="hidden sm:inline-flex">
            <a href={whatsappUrl(greetingMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Pedir no WhatsApp
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="glass" size="icon-lg" className="size-11 lg:hidden" aria-label="Abrir menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[85vw] max-w-sm flex-col border-border bg-surface p-6">
              <SheetHeader className="p-0 text-left">
                <SheetTitle asChild>
                  <div>
                    <Logo />
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">Menu de navegação do site</SheetDescription>
              </SheetHeader>
              <nav aria-label="Navegação do menu" className="mt-6 flex flex-col">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="border-b border-border py-4 font-display text-2xl font-bold transition-colors hover:text-primary-glow"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3">
                <p className="text-sm text-muted-foreground">{business.hoursSummary}</p>
                <Button asChild variant="brand" size="xl" className="w-full">
                  <a href={whatsappUrl(greetingMessage)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    Pedir no WhatsApp
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
