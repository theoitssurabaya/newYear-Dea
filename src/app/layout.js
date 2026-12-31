import "./globals.css";
import { Quicksand, Nunito, Caveat } from "next/font/google";
import { Toaster } from "sonner";
import LenisProvider from "@/components/LenisProvider";
import FloatingDecor from "@/components/FloatingDecor";
import ClickHearts from "@/components/ClickHearts";
import PinGate from "@/components/PinGate";
import ScrollToTop from "@/components/ScrollToTop";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-handwriting",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://newyear-dea.vercel.app");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "For Dea 💗 · 2027",
  description:
    "Website kecil penuh kenangan dan doa terbaik untuk Dea Kristin Ginting (my princess Dea).",
  openGraph: {
    title: "For Dea 💗 · 2027",
    description: "Buat Dea Kristin Ginting, cuma buat Dea ku yang cantik.",
    images: [
      {
        url: "/images/firstdate/1.jpg",
        width: 1200,
        height: 630,
        alt: "For Dea 2027",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "For Dea 💗 · 2027",
    description: "Buat Dea Kristin Ginting, cuma buat Dea ku yang cantik.",
    images: ["/images/firstdate/1.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${quicksand.variable} ${nunito.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.querySelectorAll('[bis_skin_checked]').forEach(function(el) {
                    el.removeAttribute('bis_skin_checked');
                  });
                  new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName === 'bis_skin_checked') {
                        m.target.removeAttribute('bis_skin_checked');
                      }
                    }
                  }).observe(document.documentElement, {
                    attributes: true,
                    subtree: true,
                    attributeFilter: ['bis_skin_checked']
                  });
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Toaster
          position="bottom-center"
          richColors
          toastOptions={{
            style: {
              borderRadius: "999px",
              fontFamily: "var(--font-body), sans-serif",
            },
          }}
        />
        <LenisProvider>
          <ClickHearts />
          <FloatingDecor />
          <PinGate>
            <main className="page-shell">{children}</main>
            <ScrollToTop />
          </PinGate>
        </LenisProvider>
      </body>
    </html>
  );
}
