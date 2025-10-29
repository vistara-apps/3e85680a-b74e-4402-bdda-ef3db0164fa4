import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SignalSpark - Decentralized Trading Signals on BSC",
  description: "Empowering trading signal providers and users on BSC with verifiable performance and flexible access.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-bg text-textPrimary antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
