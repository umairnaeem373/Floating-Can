import type { Metadata } from "next";
import { Chivo, Ultra } from "next/font/google";
import "./globals.css";

const ultra = Ultra({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ultra",
  display: "swap",
});

const chivo = Chivo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-chivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mari Baba",
  description: "REFRESH, ENERGIZE, REVITALIZE, EXPERIENCE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ultra.variable} ${chivo.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
