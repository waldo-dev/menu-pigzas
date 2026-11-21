import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { Anatomia } from "@/components/sections/Anatomia";
import { TrustBar } from "@/components/sections/TrustBar";
import { Promos } from "@/components/sections/Promos";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { MenuSection } from "@/components/menu/MenuSection";
import { Events } from "@/components/sections/Events";
import { Community } from "@/components/sections/Community";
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
        <Ticker />
        <Anatomia />
        <Promos />
        <TrustBar />
        <MenuSection />
        <HowToOrder />
        <Events />
        <Community />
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
