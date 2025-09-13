import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VistaHaven - Real Estate Framer Template",
  description: "VistaHaven is a modern and sophisticated Framer template designed for real estate professionals. With a sleek layout and high-quality visuals, it offers an elegant way to showcase luxury properties, eco-friendly buildings, and exclusive vacation homes.",
  openGraph: {
    title: "VistaHaven - Real Estate Framer Template",
    description: "VistaHaven is a modern and sophisticated Framer template designed for real estate professionals. With a sleek layout and high-quality visuals, it offers an elegant way to showcase luxury properties, eco-friendly buildings, and exclusive vacation homes.",
    images: ["https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "VistaHaven - Real Estate Framer Template",
    description: "VistaHaven is a modern and sophisticated Framer template designed for real estate professionals. With a sleek layout and high-quality visuals, it offers an elegant way to showcase luxury properties, eco-friendly buildings, and exclusive vacation homes.",
    images: ["https://framerusercontent.com/images/8K2Sdoa38Tvzjc8pvmSZ2BNCchs.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
