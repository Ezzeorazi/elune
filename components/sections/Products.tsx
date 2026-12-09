import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProductGrid from "@/components/sections/ProductGrid";
import { getProducts } from "@/lib/data";
import { groupProducts } from "@/lib/productGroups";
import ChristmasLights from "@/components/christmas/ChristmasLights";
import { FloatingOrnaments } from "@/components/christmas/Ornaments";

function BlockHeader({
  eyebrow,
  title,
  text,
  festive = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  festive?: boolean;
}) {
  return (
    <ScrollReveal className="text-center mb-12 md:mb-16">
      <span className="font-sans text-xs tracking-[0.4em] text-soft-gold uppercase mb-4 block">
        {eyebrow}
      </span>
      <h2 className={`font-serif text-4xl md:text-6xl ${festive ? "text-shimmer" : "text-dark"}`}>{title}</h2>
      <p className="font-sans text-taupe text-base max-w-xl mx-auto leading-relaxed mt-6">
        {text}
      </p>
      <div className="w-16 h-px bg-soft-gold mx-auto mt-6" />
    </ScrollReveal>
  );
}

export default async function Products() {
  const products = (await getProducts()).filter((p) => p.published);
  const { christmas, events, rest } = groupProducts(products);
  const eventsBlock = events.length ? events : rest.slice(0, 4);

  return (
    <section id="productos" className="bg-cream">
      {christmas.length > 0 && (
        <div id="navidad" className="relative pb-24 md:pb-32 bg-warm-beige/25 scroll-mt-20 overflow-hidden">
          <ChristmasLights className="mb-14 md:mb-20" />
          <FloatingOrnaments />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
            <BlockHeader
              eyebrow="Edición especial · Navidad 2026"
              title="Colección Navidad"
              festive
              text="Jabones artesanales con diseños navideños, listos para regalar: intercambios, regalos empresariales y detalles para toda la familia."
            />
            <ProductGrid products={christmas.slice(0, 4)} festive />
            {christmas.length > 4 && (
              <ScrollReveal className="text-center mt-12">
                <Link
                  href="/productos#navidad"
                  className="inline-block font-sans text-sm tracking-[0.2em] uppercase text-cream bg-dark px-8 py-3 hover:bg-soft-gold transition-colors duration-500"
                >
                  Ver toda la colección navideña
                </Link>
              </ScrollReveal>
            )}
          </div>
        </div>
      )}

      <div id="eventos" className="py-24 md:py-32 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <BlockHeader
            eyebrow="Regalos y eventos"
            title="Jabones personalizados"
            text="Souvenirs, regalos empresariales y detalles para bodas y celebraciones. Personalizamos aromas, colores, empaque y etiqueta con tu nombre o tu marca."
          />
          <ProductGrid products={eventsBlock} />
          <ScrollReveal className="text-center mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#contacto"
              className="inline-block font-sans text-sm tracking-[0.2em] uppercase text-cream bg-dark px-8 py-3 hover:bg-soft-gold transition-colors duration-500"
            >
              Cotizar mi evento
            </Link>
            <Link
              href="/productos"
              className="inline-block font-sans text-sm tracking-[0.25em] uppercase text-taupe border border-taupe/40 px-8 py-3 hover:border-soft-gold hover:text-soft-gold transition-colors duration-300"
            >
              Ver todos los productos
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
