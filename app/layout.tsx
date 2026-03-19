import type { Metadata } from "next";
import { Lora, Nunito_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joel Brook — Software Engineer",
  description: "Computer Science student at Northeastern University. Software engineer specializing in full-stack development, cloud services, and building innovative applications.",
  keywords: ["portfolio", "web development", "software engineering", "computer science", "northeastern university", "full-stack developer"],
  authors: [{ name: "Joel Brook" }],
  openGraph: {
    title: "Joel Brook — Software Engineer",
    description: "Computer Science student at Northeastern University. Software engineer specializing in full-stack development, cloud services, and building innovative applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${lora.variable} ${nunitoSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
