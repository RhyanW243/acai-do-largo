import { business, mapsUrl } from "@/config/business";
import { whatsappUrl } from "@/lib/order";

import { navLinks } from "./Header";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

export function Footer() {
  const linkClass = "text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";
  const titleClass = "font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow";

  return (
    <footer className="border-t border-border bg-surface pb-24 sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Seu momento mais gostoso começa aqui.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp do Açaí do Largo" className="flex size-11 items-center justify-center rounded-full border border-border bg-foreground/5 transition-colors hover:bg-primary">
              <WhatsAppIcon className="size-5" />
            </a>
            <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Açaí do Largo" className="flex size-11 items-center justify-center rounded-full border border-border bg-foreground/5 transition-colors hover:bg-primary">
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className={titleClass}>Navegação</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={titleClass}>Contato</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {business.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Instagram {business.instagram.handle}
              </a>
            </li>
            <li>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {business.address.full}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={titleClass}>Horários</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>Terça a domingo: 14h às 22h</li>
            <li>Segunda-feira: fechado</li>
            <li className="pt-2">Pagamento: {business.payments.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} {business.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
