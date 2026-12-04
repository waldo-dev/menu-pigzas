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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <HowToOrder />
        <Events />
        <Contact />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ProductSheet />
      <CartDrawer />
      <FloatingActions />
      <RevealObserver />
    </>
  );
}
