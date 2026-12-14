
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Playfair_Display } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zuhra Ro'mol | Nafis ro'mollar va romol bokslar",
    template: "%s | Zuhra Ro'mol",
  },
  description:
    "Zuhra Ro'mol — nafis va zamonaviy ro'mollar, turli rang va matolardagi ro'mollar hamda yaqinlaringiz uchun maxsus sovg'a boxlari. O'z uslubingizga mos ro'molni biz bilan tanlang.",
  icons: {
    icon: "/logo-vkladka.png",
  },
  openGraph: {
    title: "Zuhra Ro'mol | Nafislik har bir detalda",
    description:
      "Zamonaviy ro'mollar va nafis sovg'a boxlari. O'zingizga mos kolleksiyani kashf eting.",
    type: "website",
    locale: "uz_UZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${playfairDisplay.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-primary selection:bg-accent/25 selection:text-primary">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
