import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Instrument_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Giffari Zakawaly - Frontend Developer Portfolio",
  description:
    "Frontend Developer dengan spesialisasi React & TypeScript.",
  keywords: [
    "Giffari Zakawaly",
    "Giffari Zakawaly Portfolio",
    "Frontend Developer",
    "Frontend Developer Indonesia",
    "Portfolio",
    "React Developer",
    "Web Developer Indonesia",
    "Giffari",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Giffari Zakawaly", url: "https://giffariz.com" }],
  creator: "Giffari Zakawaly",
  metadataBase: new URL("https://giffariz.com"),
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Giffari Zakawaly - Frontend Developer Portfolio",
    description:
      "Frontend Developer dengan spesialisasi React & TypeScript.",
    url: "https://giffariz.com",
    siteName: "Giffari Zakawaly - Frontend Developer Portfolio",
    images: [
      {
        url: "/pic/og.webp",
        width: 1200,
        height: 630,
        alt: "Giffari Zakawaly - Frontend Developer Portfolio",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Giffari Zakawaly - Frontend Developer Portfolio",
    description:
      "Frontend Developer dengan spesialisasi React & TypeScript.",
    images: ["/pic/og.webp"],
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
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSans.variable}`}
    >
      <body className="font-body antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
