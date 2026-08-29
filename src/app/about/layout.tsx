import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Md. Rakibul Hasan (Shuvo) | Full Stack Developer Profile",
  description:
    "Discover the background, technical skills, competitive programming achievements, and professional experience of Md. Rakibul Hasan (Rakibul Hasan Shuvo), Full Stack Developer.",
  openGraph: {
    title: "About Md. Rakibul Hasan (Rakibul Hasan Shuvo) | Full Stack Developer",
    description:
      "20+ technical proficiencies, 800+ solved problems, verified credentials, and software architecture background of Md. Rakibul Hasan.",
    url: "https://rakibulhasanshuvo.me/about",
  },
  alternates: {
    canonical: "https://rakibulhasanshuvo.me/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
