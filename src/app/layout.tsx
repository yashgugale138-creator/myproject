import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HyperLocal — Your neighborhood, online",
  description:
    "A hyper-local digital platform that connects offline retailers to nearby customers within 5 km. Sell and buy fast, trusted, community-driven.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
