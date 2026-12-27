import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROOTFORGE — Learn. Explore. Secure.",
  description:
    "A hands-on cybersecurity learning home for curious minds. Learn with structure, practice safely, and grow at your pace.",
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
