import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhishek Kumar | Full Stack Developer",
  description: "Portfolio of Abhishek Kumar — Full Stack Developer focused on MERN, backend development, data analytics and emerging AI technologies.",
  metadataBase: new URL("https://github.com/CodebyAbhishek123"),
  openGraph: {
    title: "Abhishek Kumar | Full Stack Developer",
    description: "Portfolio of Abhishek Kumar — Full Stack Developer focused on MERN, backend development, data analytics and emerging AI technologies.",
    url: "https://github.com/CodebyAbhishek123",
    siteName: "Abhishek Kumar Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar | Full Stack Developer",
    description: "Portfolio of Abhishek Kumar — Full Stack Developer focused on MERN, backend development, data analytics and emerging AI technologies.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth`}>
      <body className="min-h-screen bg-[#030303] text-zinc-100 antialiased overflow-x-hidden">
        <SmoothScroll>
          <div className="noise-overlay" />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
