import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

// Its capital I has serifs, so "Ilyes" cannot be misread as "llyes".
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
});

// Runs before first paint so a saved dark theme never flashes white.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

const SITE_URL = "https://ilyes-jaouedi.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ilyes Jaouedi | Machine Learning & Radar Perception Researcher",
  alternates: { canonical: "/" },
  description:
    "PhD candidate at L2S, CentraleSupélec, with FORVIA. Machine learning and signal processing for radar and camera perception: 3D radar imaging, vision foundation models and optimal-transport sensor fusion for ADAS.",
  keywords: [
    "Ilyes Jaouedi",
    "camera radar fusion",
    "optimal transport",
    "ADAS",
    "CentraleSupélec",
    "L2S",
    "machine learning",
    "sensor fusion",
    "radar machine learning",
    "vision foundation models",
  ],
  authors: [{ name: "Ilyes Jaouedi" }],
  openGraph: {
    title: "Ilyes Jaouedi | Machine Learning & Radar Perception Researcher",
    description:
      "PhD candidate at L2S, CentraleSupélec, with FORVIA: machine learning and signal processing for radar and camera perception.",
    url: SITE_URL,
    siteName: "Ilyes Jaouedi",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "profile",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={schibsted.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
