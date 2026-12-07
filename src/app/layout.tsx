import type { Metadata } from "next";
import { Archivo, League_Gothic, Roboto_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const leagueGothic = League_Gothic({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const hindSiliguriLocal = localFont({
  src: [
    {
      path: "../../public/fonts/HindSiliguri-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/HindSiliguri-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-bangla-local",
  display: "swap",
});

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://aeclips.github.io"),
  title: "AEclipse Creative Agency — AI Cinema & 3D Commercial Studio | Dhaka",
  description:
    "Story-first 3D & AI commercials delivered in 24–48 hours. Proven by 86,645+ organic views across 77 published videos at BDT 0 ad spend.",
  icons: {
    icon: `${BASE_PATH}/icon.png`,
    shortcut: `${BASE_PATH}/icon.png`,
    apple: `${BASE_PATH}/icon.png`,
  },
  openGraph: {
    title: "AEclipse Creative Agency — AI Cinema Studio",
    description:
      "Smart Business Strategy + AI Video Creation. Watch real commercials and verify live cross-platform traction.",
    type: "website",
    images: [
      {
        url: `${BASE_PATH}/brand/aeclipse-logo-dark.png`,
        width: 2048,
        height: 2048,
        alt: "AEclipse Creative Agency Official Logo",
      },
    ],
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
      className={`${leagueGothic.variable} ${archivo.variable} ${robotoMono.variable} ${hindSiliguriLocal.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
