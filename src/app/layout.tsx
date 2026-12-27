import "./globals.css";
import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import SeasonProvider from "@/components/seasonal/SeasonProvider";
import { SITE_URL } from "@/lib/site";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kishan Lokhil | DevOps Engineer, SRE & Platform Engineering",
    template: "%s | Kishan Lokhil",
  },
  description:
    "Kishan Lokhil is a DevOps Engineer in India focused on reliable cloud infrastructure, SRE practices, platform engineering, DevSecOps, Kubernetes, and CI/CD automation.",
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    description:
      "Portfolio of Kishan Lokhil, a DevOps Engineer in India focused on SRE, platform engineering, DevSecOps, and cloud automation.",
    siteName: "Kishan Lokhil",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white dark:bg-black">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SeasonProvider>{children}</SeasonProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
