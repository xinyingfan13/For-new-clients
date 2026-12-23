import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

const sans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
});

const serif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: `${profile.firstname} ${profile.lastname} | ${profile.role}`,
  description: profile.summary,
  keywords: [profile.firstname, profile.lastname, profile.role, "AI", "Full-stack"],
  authors: [{ name: `${profile.firstname} ${profile.lastname}` }],
  icons: { icon: asset("/favicon.ico") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${sans.variable} ${serif.variable}`}
        style={{ ["--lattice-image" as string]: `url("${asset("/cn-lattice.jpg")}")` }}
      >
        {children}
      </body>
    </html>
  );
}
