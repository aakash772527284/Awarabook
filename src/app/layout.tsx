import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Awarabook | Your Trip. Your Budget. Your Choice.",
  description:
    "Awarabook is an Indian travel agency offering customizable mountain and heritage road trips with Indian tourist vehicles — Ertiga, Dzire, Innova Crysta, Scorpio-N, and Force Tempo Traveller.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montez&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <BootstrapClient />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
