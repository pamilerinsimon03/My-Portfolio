import type { Metadata } from 'next';
import './globals.css';
import { ToasterWrapper } from "@/components/toaster-wrapper";
import { ThemeProvider } from '@/components/theme-provider';
import { PageLoaderWrapper } from '@/components/page-loader-wrapper';
import { CursorTrail } from '@/components/cursor-trail';

export const metadata: Metadata = {
  title: "Olaniran Pamilerin | Web Developer & Product Designer",
  description:
    "Full-stack web developer and product designer building Next.js, React, TypeScript, and Python applications with clear user interfaces and dependable system architecture.",
  openGraph: {
    title: "Olaniran Pamilerin | Web Developer & Product Designer",
    description:
      "Selected web engineering and product design case studies: OmniCrypto, DFMS, Nspired Ink Publications, and RxShield.",
    url: "https://pamilerin-portfolio.vercel.app/",
    siteName: "Olaniran Pamilerin Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoaderWrapper>
            {children}
          </PageLoaderWrapper>
          <CursorTrail />
          <ToasterWrapper />
        </ThemeProvider>
      </body>
    </html>
  );
}
