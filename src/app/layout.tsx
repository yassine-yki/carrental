import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { LocaleProvider } from "@/lib/locale-context";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "CarRental — Location de voitures au Maroc",
  description:
    "Louez la voiture idéale au Maroc. Des véhicules de qualité aux meilleurs prix.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-white antialiased">
        <LocaleProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
