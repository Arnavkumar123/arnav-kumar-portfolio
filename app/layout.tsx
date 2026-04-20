import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { CustomCursor } from "@/components/custom-cursor";
import { Preloader } from "@/components/preloader";
import { site } from "@/utils/site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://arnavkumar.dev"),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description:
    "A premium developer portfolio for Arnav Kumar, a software developer based in Patna, Bihar, India.",
  keywords: [
    "Arnav Kumar",
    "Software Developer",
    "Portfolio",
    "Next.js",
    "Flutter",
    "Patna",
    "Bihar",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: "https://arnavkumar.dev",
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
  },
  alternates: {
    canonical: "https://arnavkumar.dev",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bg text-text antialiased noise">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
