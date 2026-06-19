import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOETIK | Pure Intellect on the Chain",
  description:
    "Your AI doesn't just compute. It comprehends, evolves, and understands the meaning behind every transaction.",
  openGraph: {
    title: "NOETIK | Pure Intellect on the Chain",
    description:
      "Your AI doesn't just compute. It comprehends, evolves, and understands the meaning behind every transaction.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jetbrains.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <div className="greek-watermark nu" aria-hidden="true">ν</div>
        <div className="greek-watermark phi" aria-hidden="true">φ</div>
        <div className="greek-watermark sigma" aria-hidden="true">σ</div>
        <div className="scanline-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}