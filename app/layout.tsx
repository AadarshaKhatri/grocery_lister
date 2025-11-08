import type { Metadata } from "next";
import {  Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";



const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grocery Spliter",
  description: "Split your bills at instant ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistMono.variable} antialiased h-screen dark`}
      >
        <Toaster richColors duration={1500} position="top-right"/>
        {children}
      </body>
    </html>
  );
}
