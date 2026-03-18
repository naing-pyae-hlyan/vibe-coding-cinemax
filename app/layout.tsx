import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "CineMax",
  description: "Ad-free movie and series streaming catalog with an admin dashboard."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
