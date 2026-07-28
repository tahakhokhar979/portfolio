import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taha Bashir",
  description: "I'm Taha Bashir",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-screen antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="min-h-screen">
          {children}
        </main>

        <div className="bg-black text-center text-white h-16 flex flex-col item-center justify-center">
        <span className="text-xl md:text-3xl">Call me: <a href="tel:+923346945783">0334-6945783</a></span>
      </div>
      </body>
    </html>
  );
}
