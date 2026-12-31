import "./globals.css";
import { Quicksand, Nunito, Caveat } from "next/font/google";
import { Toaster } from "sonner";
import LenisProvider from "@/components/LenisProvider";
import FloatingDecor from "@/components/FloatingDecor";
import ClickHearts from "@/components/ClickHearts";
import PinGate from "@/components/PinGate";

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
};

export const metadata = {
  title: "For Dea 💗 · 2027",
  description:
    "Website kecil penuh kenangan dan doa terbaik untuk Dea Kristin Ginting (my princess Dea).",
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
          </PinGate>
        </LenisProvider>
      </body>
    </html>
  );
}
