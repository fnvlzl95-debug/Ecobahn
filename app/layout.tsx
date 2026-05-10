import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ecobahn Growth Platform",
  description: "Sustainable growth platform for brand impact campaigns",
  icons: {
    icon: "/assets/index2/ecobahn-logo-mark.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
