import type { Metadata } from "next";
import Link from "next/link";
import { cache, Suspense } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingActions } from "@/components/cart/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductSheet } from "@/components/menu/ProductSheet";
import { PromoOffer } from "@/components/menu/PromoOffer";
import { StoreProvider } from "@/components/store/StoreProvider";
import { publicStorefront } from "@/server/storefront";

const promoStorefront = cache(async (id: string) => {
  const storefront = await publicStorefront();
  const banner = storefront.document.bans.find((entry) => entry.productId === id);
  const product = storefront.document.products.find((entry) =>
    entry.id === id && (entry.categoria === "promos" || entry.categoria === "combos" || Boolean(banner)));
  return { ...storefront, product, banner };
});

export async function generateMetadata({ params }: PageProps<"/promo/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { product, banner } = await promoStorefront(id);
  if (!product) return { title: "Promoción no disponible", robots: { index: false, follow: true } };
  const path = `/promo/${product.id}`;
  const image = banner?.image ?? product.imagen;
  return {
    title: product.nombre,
    description: product.descripcion,
    alternates: { canonical: path },
    openGraph: {
      title: product.nombre,
      description: product.descripcion,
      url: path,
      images: [image.endsWith(".svg") ? "/opengraph-image.jpg" : image],
    },
  };
}

async function PromoPageContent({ params }: PageProps<"/promo/[id]">) {
  const { id } = await params;
  const { document, checkout, product } = await promoStorefront(id);
  return (
    <StoreProvider storefront={document} checkout={checkout}>
      <a href="#promo-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Saltar a la promoción</a>
      <Header linkToHome />
      <main id="promo-content" className="site-anchor store-wrap py-8 sm:py-12" tabIndex={-1}>
        {product ? <PromoOffer product={product} /> : (
          <section className="mx-auto max-w-3xl py-9 sm:py-16">
            <h1 className="text-4xl leading-tight font-extrabold text-grape sm:text-5xl">Esta promo no está disponible</h1>
            <p className="mt-3 text-lg text-muted">Revisa la carta para ver las ofertas vigentes.</p>
            <Link href="/#menu" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-brand px-5 font-extrabold text-white hover:bg-brand-dark">Ver la carta</Link>
          </section>
        )}
      </main>
      <Footer operations={document.operations} />
      <ProductSheet />
      <CartDrawer />
      <FloatingActions />
    </StoreProvider>
  );
}

export default function PromoPage(props: PageProps<"/promo/[id]">) {
  return <Suspense fallback={<main className="store-wrap py-12"><p role="status">Cargando la promoción…</p></main>}><PromoPageContent {...props} /></Suspense>;
}
