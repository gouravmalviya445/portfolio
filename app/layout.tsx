import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gourav Malviya | Full-Stack Developer",
  description:
    "Full-stack developer focused on scalable backend systems in Go, Node.js, and Python.",
  icons: {
    icon: "https://res.cloudinary.com/dbqe9w6w0/image/upload/v1771334337/favicon_mhbafg.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&f[]=general-sans@300,400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-accent/20 selection:text-accentHover">
        <div className="noise-overlay" />
        <div className="atmosphere" />
        {children}
      </body>
    </html>
  );
}
