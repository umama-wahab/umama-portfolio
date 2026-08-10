import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Umama Wahab \u2014 Software Engineer",
  description:
    "Portfolio of Umama Wahab, a software engineering student and full-stack developer with a UI/UX design background.",
  openGraph: {
    title: "Umama Wahab \u2014 Software Engineer",
    description:
      "Full-stack developer and UI/UX designer. Software Engineering student at NUST.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
