import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://onewaycar.in"),
  title: {
    default: "OneWayCar — Intercity Cabs at One-Way Prices",
    template: "%s | OneWayCar"
  },
  description: "Book reliable one-way and outstation cabs across India. Transparent fares, verified drivers and 24×7 support.",
  keywords: ["one way cab", "outstation taxi", "intercity cab", "cab booking India"],
  openGraph: { title: "OneWayCar — Go farther, pay one-way", description: "Comfortable intercity travel with transparent pricing.", type: "website" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
