import { Plus, Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { addOns, categories, products, type Category, type Product } from "@/config/menu";
import { formatPrice, whatsappUrl } from "@/lib/order";

import { useCart } from "./cart-context";
import { WhatsAppIcon } from "./icons";
import { LogoMark } from "./Logo";
import { QuantityStepper } from "./QuantityStepper";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProductCard({ product, onOrder }: { product: Product; onOrder: (product: Product) => void }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <LogoMark className="size-16 opacity-60" />
          </div>
        )}
        {!product.available ? (
          <span className="absolute top-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            Indisponível
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="font-display text-xl font-bold text-primary-glow">{formatPrice(product.price)}</p>
          <Button variant="brand" size="pill" disabled={!product.available} onClick={() => onOrder(product)}>
            <Plus />
            Pedir
          </Button>
        </div>
      </div>
    </article>
  );
}

function ProductDialogBody({ product, onDone }: { product: Product; onDone: () => void }) {
  const { add, setOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const options = addOns.filter((a) => product.addOnIds?.includes(a.id));

  const toggle = (id: string, checked: boolean) =>
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">{product.name}</DialogTitle>
        <DialogDescription>{product.description || "Escolha a quantidade."}</DialogDescription>
      </DialogHeader>

      {options.length > 0 ? (
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-semibold">Adicionais</legend>
          {options.map((option) => (
            <div key={option.id} className="flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
              <Checkbox
                id={`addon-${option.id}`}
                checked={selected.includes(option.id)}
                onCheckedChange={(checked) => toggle(option.id, checked === true)}
              />
              <Label htmlFor={`addon-${option.id}`} className="flex-1 cursor-pointer">
                {option.name}
              </Label>
              <span className="text-sm text-muted-foreground">
                {option.price === null ? "Consulte" : `+ ${formatPrice(option.price)}`}
              </span>
            </div>
          ))}
        </fieldset>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">Quantidade</span>
        <QuantityStepper value={quantity} onChange={setQuantity} label={`Quantidade de ${product.name}`} />
      </div>

      <DialogFooter>
        <Button
          variant="brand"
          size="xl"
          className="w-full"
          onClick={() => {
            add(product.id, selected, quantity);
            onDone();
            setOpen(true);
          }}
        >
          Adicionar ao pedido
        </Button>
      </DialogFooter>
    </>
  );
}

function EmptyCategory({ category }: { category: Category }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-input bg-card/60 px-6 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary-glow">
        <Sparkles className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl font-bold">Cardápio em atualização</h3>
      <p className="mt-2 text-muted-foreground">
        Os produtos e preços de <strong className="text-foreground">{category.name}</strong> serão
        publicados aqui em breve. Enquanto isso, fale com a gente pelo WhatsApp.
      </p>
      <Button asChild variant="brand" size="xl" className="mt-6">
        <a
          href={whatsappUrl(`Olá! Vim pelo site e gostaria de saber as opções de ${category.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Consultar pelo WhatsApp
        </a>
      </Button>
    </div>
  );
}

export function MenuSection() {
  const [ordering, setOrdering] = useState<Product | null>(null);
  const firstCategory = categories[0]?.id ?? "tradicional";

  return (
    <section id="cardapio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cardápio"
          title="Escolha o açaí que combina com você"
          description="Navegue pelas categorias, monte o seu pedido e finalize pelo WhatsApp."
        />

        <Reveal className="mt-10">
          <Tabs defaultValue={firstCategory}>
            <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
              <TabsList className="flex h-auto w-max gap-2 bg-transparent p-0 sm:mx-auto sm:w-fit sm:flex-wrap sm:justify-center">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="rounded-full border border-border bg-foreground/5 px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[state=active]:border-transparent data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((category) => {
              const items = products.filter((p) => p.categoryId === category.id);
              return (
                <TabsContent key={category.id} value={category.id} className="mt-8">
                  {items.length > 0 ? (
                    <>
                      <p className="mb-6 text-center text-muted-foreground">{category.description}</p>
                      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((product) => (
                          <ProductCard key={product.id} product={product} onOrder={setOrdering} />
                        ))}
                      </div>
                    </>
                  ) : (
                    <EmptyCategory category={category} />
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        </Reveal>
      </div>

      <Dialog open={ordering !== null} onOpenChange={(open) => !open && setOrdering(null)}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border-border sm:max-w-md">
          {ordering ? (
            <ProductDialogBody key={ordering.id} product={ordering} onDone={() => setOrdering(null)} />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
