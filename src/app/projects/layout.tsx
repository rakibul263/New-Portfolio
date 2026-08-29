import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Projects & Architecture Catalog | Rakibul Shuvo",
  description:
    "Explore enterprise web apps, e-commerce platforms, RESTful APIs, logistics systems, and healthcare platforms built by Md. Rakibul Hasan (Shuvo).",
  openGraph: {
    title: "Engineering Projects & Case Studies | Rakibul Shuvo",
    description:
      "Deep dive into full-stack case studies: VELORA Wear, RentNest API, Pouchai Logistics, Dr. Moshfiq Clinic, and MealDesk.",
    url: "https://rakibulhasanshuvo.me/projects",
  },
  alternates: {
    canonical: "https://rakibulhasanshuvo.me/projects",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
