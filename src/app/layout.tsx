import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PortfolioDataProvider } from "@/context/PortfolioDataContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0C",
  colorScheme: "dark light",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rakibulhasanshuvo.me";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Rakibul Hasan (Shuvo) — Full Stack Developer | Software Engineer Portfolio",
    template: "%s | Rakibul Hasan (Shuvo)",
  },
  description:
    "Official portfolio of Md. Rakibul Hasan (Rakibul Hasan Shuvo), Full Stack Developer and Software Engineer. Explore enterprise web applications, REST APIs, and scalable architectures built with Next.js 15, TypeScript, Node.js, Express, and PostgreSQL.",
  keywords: [
    "Rakibul Hasan",
    "Md Rakibul Hasan",
    "Md. Rakibul Hasan",
    "Rakibul Hasan Shuvo",
    "Md Rakibul Hasan Shuvo",
    "Md. Rakibul Hasan Shuvo",
    "Rakibul Shuvo",
    "Shuvo",
    "Shuvo Portfolio",
    "Rakibul Hasan Portfolio",
    "Rakibul Shuvo Portfolio",
    "Md Rakibul Hasan Portfolio",
    "Full Stack Developer",
    "Rakibul Hasan Full Stack Developer",
    "Md Rakibul Hasan Full Stack Developer",
    "Full Stack Developer Bangladesh",
    "Software Engineer Rakibul Hasan",
    "Next.js Developer Rakibul Hasan",
    "TypeScript Developer Rakibul Hasan",
    "Backend Developer Rakibul Hasan",
    "Frontend Developer Rakibul Hasan",
    "React Developer Rakibul Hasan",
    "MERN Stack Developer",
    "Node.js Developer",
    "PostgreSQL Prisma Developer",
    "Software Architect",
  ],
  authors: [{ name: "Md. Rakibul Hasan (Rakibul Hasan Shuvo)", url: siteUrl }],
  creator: "Md. Rakibul Hasan (Rakibul Hasan Shuvo)",
  publisher: "Md. Rakibul Hasan",
  category: "technology",
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "J8gBEy-o22KCjIh1xpjqAPHYeLF3Bqhy6wtZJbHt550",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rakibul Shuvo Portfolio",
    title: "Md. Rakibul Hasan (Shuvo) — Full Stack Engineer & Software Architect",
    description:
      "Explore enterprise web apps, scalable APIs, and bespoke engineering systems built with Next.js 15, TypeScript, PostgreSQL, and Express.",
    images: [
      {
        url: "https://res.cloudinary.com/dsqtnka3y/image/upload/v1787998843/portfolio/hero/Hero_Section_Photo_Solid.png",
        width: 1200,
        height: 630,
        alt: "Md. Rakibul Hasan (Shuvo) Portfolio Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Rakibul Hasan (Shuvo) — Full Stack Engineer & Software Architect",
    description:
      "Production-grade full-stack web applications, scalable backend microservices, and modern UI architectures.",
    creator: "@rakibul263",
    images: [
      "https://res.cloudinary.com/dsqtnka3y/image/upload/v1787998843/portfolio/hero/Hero_Section_Photo_Solid.png",
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="dark"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('portfolio_theme');
                if (t === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              } catch (e) {}

              try {
                var isBot = /Lighthouse|PageSpeed|HeadlessChrome|bot|crawler/i.test(navigator.userAgent);
                var seen = sessionStorage.getItem('portfolio_preloader_seen');
                if (seen || isBot) {
                  document.documentElement.classList.add('preloader-done');
                }
              } catch (e) {}
            `,
          }}
        />
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col transition-colors duration-300 bg-[#0B0B0C] text-[#FAF8F5]" suppressHydrationWarning>
        <ThemeProvider>
          <PortfolioDataProvider>
            {children}
          </PortfolioDataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
