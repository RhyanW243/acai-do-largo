/**
 * GALERIA DE FOTOS
 * As imagens atuais são ilustrativas. Para trocar pelas fotos reais, substitua os
 * arquivos em src/assets (ou importe novos) e ajuste a lista abaixo.
 */
import g1 from "@/assets/acai-g1.webp";
import g2 from "@/assets/acai-g2.webp";
import g3 from "@/assets/acai-g3.webp";
import g4 from "@/assets/acai-g4.webp";
import hero from "@/assets/acai-hero.webp";

export interface GalleryPhoto {
  src: string;
  alt: string;
  /** "tall" ocupa duas linhas na grade. */
  shape: "square" | "tall";
}

/** Mude para false quando todas as fotos forem reais. */
export const galleryIsIllustrative = true;

export const heroPhoto = { src: hero, alt: "Tigela de açaí com banana, morango e granola" };

export const galleryPhotos: GalleryPhoto[] = [
  { src: g2, alt: "Copo de açaí com morango e kiwi", shape: "tall" },
  { src: g1, alt: "Tigela de açaí com banana, granola e leite em pó vista de cima", shape: "square" },
  { src: g3, alt: "Colher com açaí cremoso e granola", shape: "square" },
  { src: g4, alt: "Tigelas com açaí e acompanhamentos variados", shape: "tall" },
  { src: hero, alt: "Tigela de açaí com frutas e granola", shape: "tall" },
];
