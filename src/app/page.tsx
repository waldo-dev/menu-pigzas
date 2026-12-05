import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { MenuSection } from "@/components/menu/MenuSection";
import { Events } from "@/components/sections/Events";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { ProductSheet } from "@/components/menu/ProductSheet";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingActions } from "@/components/cart/FloatingActions";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { StoreProvider } from "@/components/store/StoreProvider";
import { publicStorefront } from "@/server/storefront";
import { Suspense } from "react";

async function Storefront() {
  const { document, checkout } = await publicStorefront();
  const { operations, sections, faqs, copy } = document;
  return (
    <StoreProvider storefront={document} checkout={checkout}>
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Saltar al menú
      </a>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        {sections.howTo && <HowToOrder title={copy.orderTitle} description={copy.orderDescription} />}
        {sections.events && <Events phone={operations.whatsapp} title={copy.eventTitle} description={copy.eventDescription} />}
        {sections.contact && <Contact operations={operations} />}
        {sections.faq && <Faq entries={faqs} phone={operations.whatsapp} />}
        {sections.closing && <FinalCta phone={operations.whatsapp} title={copy.closingTitle} description={copy.closingDescription} />}
      </main>
      <Footer operations={operations} />
      <ProductSheet />
      <CartDrawer />
      <FloatingActions />
      <RevealObserver />
    </StoreProvider>
  );
}

export default function Home() {
  return <Suspense fallback={<main className="store-wrap py-12"><p role="status">Cargando la carta de Pigzas…</p></main>}><Storefront /></Suspense>;
}
