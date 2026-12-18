
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vercel Value Advisor",
  description:
    "An AI-powered infrastructure cost and optimization assessment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
