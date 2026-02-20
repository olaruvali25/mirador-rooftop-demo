import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mirador-rooftop.ro"),
  title:
    "Mirador Rooftop Bar Bucuresti | Vederi panoramice, igloo-uri si seri premium",
  description:
    "Mirador Rooftop Bar Bucuresti: rooftop bar si rooftop restaurant cu muzica live, cocktailuri premium, seri romantice si evenimente exclusiviste in inima orasului.",
  keywords: [
    "rooftop bar Bucuresti",
    "rooftop restaurant Bucuresti",
    "bar cu muzica live Bucuresti",
    "restaurant romantic Bucuresti",
    "rooftop Valentines dinner Bucuresti",
    "petrecere rooftop Bucuresti",
    "cocktail bar premium Bucuresti",
  ],
  openGraph: {
    title: "Mirador Rooftop Bar Bucuresti",
    description:
      "Descopera experienta Mirador: terasa rooftop, igloo-uri cozy, cocktailuri fine si seri elegante cu muzica live.",
    url: "https://mirador-rooftop.ro",
    siteName: "Mirador Rooftop Bar",
    locale: "ro_RO",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["BarOrPub", "Restaurant"],
  name: "Mirador Rooftop Bar Bucuresti",
  description:
    "Rooftop bar premium in Bucuresti cu muzica live, cocktailuri fine, cine romantice si evenimente private.",
  servesCuisine: ["International", "Fine Dining"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Strada Smardan 14",
    addressLocality: "Bucuresti",
    postalCode: "030167",
    addressCountry: "RO",
  },
  url: "https://mirador-rooftop.ro",
  telephone: "+40 721 000 777",
  sameAs: ["https://www.instagram.com/mirador.rooftop"],
  priceRange: "$$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${manrope.variable} ${cormorant.variable}`}>
        <Script id="sanitize-extension-attrs" strategy="beforeInteractive">
          {`(() => {
            try {
              const attrNames = ["bis_skin_checked", "bis_register"];
              const clearAttrs = (node) => {
                if (!node || !node.getAttributeNames) return;
                for (const name of node.getAttributeNames()) {
                  if (attrNames.includes(name) || name.startsWith("__processed_")) {
                    node.removeAttribute(name);
                  }
                }
              };

              const clearTree = (root) => {
                clearAttrs(root);
                if (!root || !root.querySelectorAll) return;
                for (const el of root.querySelectorAll("*")) clearAttrs(el);
              };

              clearTree(document.documentElement);

              const observer = new MutationObserver((mutations) => {
                for (const mutation of mutations) {
                  if (mutation.type === "attributes" && mutation.target) {
                    clearAttrs(mutation.target);
                  }
                  if (mutation.type === "childList") {
                    for (const node of mutation.addedNodes) {
                      if (node.nodeType === 1) clearTree(node);
                    }
                  }
                }
              });

              observer.observe(document.documentElement, {
                attributes: true,
                childList: true,
                subtree: true,
              });

              window.addEventListener("load", () => {
                setTimeout(() => observer.disconnect(), 3000);
              });
            } catch {}
          })();`}
        </Script>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
