import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shorai.in"),
  title: {
    default: "SHORAI | School Innovation & Future Skills Partner",
    template: "%s | SHORAI School Innovation",
  },
  description:
    "SHORAI helps schools build complete future-ready learning ecosystems through AI, Robotics, STEM, Coding, Innovation Labs, Teacher Enablement and Student Development. Subsidiary of SEG Academy Pvt. Ltd.",
  keywords: [
    "School Innovation",
    "Future Skills for Schools",
    "AI Education",
    "Robotics Education",
    "STEM Education",
    "Coding Education",
    "Innovation Labs",
    "AI and Robotics for Schools",
    "Future-Ready Schools",
    "School Technology Partner",
    "Student Innovation",
    "Teacher Enablement",
    "SEG Academy",
    "SHORAI",
  ],
  authors: [{ name: "SHORAI / SEG Academy Pvt. Ltd." }],
  creator: "SHORAI",
  publisher: "SEG Academy Pvt. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.shorai.in",
    siteName: "SHORAI School Innovation",
    title: "SHORAI | School Innovation & Future Skills Partner",
    description:
      "Transforming schools into future-ready learning ecosystems with AI, Robotics, Coding, and Innovation Labs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHORAI | School Innovation & Future Skills Partner",
    description:
      "Transforming schools into future-ready learning ecosystems with AI, Robotics, Coding, and Innovation Labs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-shorai-dark text-white font-sans antialiased selection:bg-shorai-cyan selection:text-shorai-dark">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-shorai-cyan focus:text-shorai-dark focus:font-bold focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white transition-all"
        >
          Skip to main content
        </a>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
