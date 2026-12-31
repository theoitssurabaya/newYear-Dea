import "./globals.css";
import { Quicksand, Nunito, Caveat } from "next/font/google";
import { Toaster } from "sonner";
import LenisProvider from "@/components/LenisProvider";
import FloatingDecor from "@/components/FloatingDecor";
import Footer from "@/components/Footer";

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
  title: "Selamat Tahun Baru 2027, Dea ❤️",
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
          <FloatingDecor />
          <main className="page-shell">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
