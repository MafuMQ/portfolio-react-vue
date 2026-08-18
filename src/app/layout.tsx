import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mafu Q. Mbangeni",
  description:
    "I build websites and applications that are not only functional but also visually stunning. With a passion for clean code and user-centric design, I strive to create remarkable digital experiences.",
  openGraph: {
    title: "Mafu Q. Mbangeni",
    description:
      "I build websites and applications that are not only functional but also visually stunning. With a passion for clean code and user-centric design, I strive to create remarkable digital experiences.",
    type: "website",
  },
  twitter: {
    title: "Mafu Q. Mbangeni",
    description:
      "I build websites and applications that are not only functional but also visually stunning. With a passion for clean code and user-centric design, I strive to create remarkable digital experiences.",
    card: "summary_large_image",
  },
  authors: [{ name: "Mafu Q. Mbangeni" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolageGrotesque.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/shared/favicon.png" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
