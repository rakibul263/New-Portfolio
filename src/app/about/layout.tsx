import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Md. Rakibul Hasan | Engineering Background & Experience",
  description:
    "Discover the engineering philosophy, technical proficiencies, professional experience, and academic journey of Md. Rakibul Hasan (Shuvo), Full Stack Engineer.",
  openGraph: {
    title: "About Md. Rakibul Hasan | Full Stack Engineer & Systems Architect",
    description:
      "Engineering philosophy, 20+ technologies mastery, competitive programming milestones, and verified credentials of Rakibul Shuvo.",
    url: "https://rakibulhasanshuvo.me/about",
  },
  alternates: {
    canonical: "https://rakibulhasanshuvo.me/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
