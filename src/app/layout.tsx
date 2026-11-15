import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { site } from "@/config/site";
import { StoreProvider } from "@/components/store/StoreProvider";
import "./globals.css";

const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "700", "800"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pigzas Pizzería | Pizzas artesanales a la piedra en Puente Alto",
    template: "%s | Pigzas Pizzería",
  },
  description: site.descripcion,
  keywords: ["pizzería Puente Alto", "pizza a la piedra", "pizza delivery Puente Alto", "pizza La Florida", "Pigzas", "pizza 2x1", "pizzas para eventos"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.nombre,
    title: "Pigzas Pizzería · Son Pigzaliciosas 🐷🍕",
    description: site.descripcion,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1b110d",
};

/** Datos estructurados para Google (ficha de restaurante) */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.nombre,
  image: [`${site.url}/opengraph-image.jpg`, `${site.url}/img/instagram/DefYchLTlXF.jpg`],
  logo: `${site.url}/logo.png`,
  url: site.url,
  telephone: "+56935895899",
  servesCuisine: ["Pizza", "Comida rápida"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.direccion.calle,
    addressLocality: site.direccion.comuna,
    addressRegion: site.direccion.region,
    postalCode: site.direccion.codigoPostal,
    addressCountry: site.direccion.pais,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.direccion.lat, longitude: site.direccion.lng },
  areaServed: site.comunasDespacho.map((c) => ({ "@type": "City", name: c })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "13:00", closes: "22:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "13:00", closes: "01:00" },
  ],
  hasMenu: `${site.url}/#menu`,
  acceptsReservations: false,
  sameAs: [site.instagram.url, site.tiktok.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${baloo.variable} ${nunito.variable}`}>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Saltar al menú
        </a>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
