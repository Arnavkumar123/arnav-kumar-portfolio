import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { CustomCursor } from "@/components/custom-cursor";
import { Preloader } from "@/components/preloader";
import { SiteEffects } from "@/components/site-effects";
import { site } from "@/utils/site-data";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description:
    "A premium personal portfolio for Ananya Mohanty, an aspiring software developer building polished digital experiences.",
  keywords: [
    "Ananya Mohanty",
    "Aspiring Software Developer",
    "Portfolio",
    "Next.js",
    "Flutter",
    "React",
    "Three.js",
    "GSAP",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.title}`,
    description: site.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bg text-text antialiased">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <SiteEffects />
        {children}
      </body>
    </html>
  );
}
