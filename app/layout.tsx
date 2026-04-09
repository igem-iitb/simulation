import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iGEM IIT Bombay",
  description: "Responsive landing page inspired by the provided Figma reference.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
