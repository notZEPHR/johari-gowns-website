import type { Metadata } from "next";
import {Fraunces, Geist, Geist_Mono, Jost, MonteCarlo} from "next/font/google";
import "./globals.css";
import TanstackProvider from "@/components/providers/tanstack-providers";
import {Toaster} from "sonner";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jost",
  display: "swap",
})

const monteCarlo = MonteCarlo({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-monte-carlo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Johari Gowns",
  description:
      "Discover timeless wedding gowns at Johari Gowns, a private bridal atelier offering" +
      "personalized fittings and elegant bridal and prom dress collections. Book your private" +
      "appointment today.",
  icons: {
    icon: "/images/logo.png",
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jost.variable} ${monteCarlo.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <TanstackProvider>
          {children}
          <Toaster position="top-right" duration={5000} richColors />
        </TanstackProvider>
      </body>
    </html>
  );
}
