import React from "react";

export function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rakibulhasanshuvo.me";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Md. Rakibul Hasan",
    alternateName: ["Rakibul Shuvo", "Md Rakibul Hasan", "Shuvo"],
    jobTitle: "Full Stack Engineer & Software Architect",
    url: baseUrl,
    image: "https://res.cloudinary.com/dsqtnka3y/image/upload/v1787998843/portfolio/hero/Hero_Section_Photo_Solid.png",
    sameAs: [
      "https://github.com/rakibul263",
      "https://www.linkedin.com/in/rakibul263",
      "https://x.com/rakibul263",
      "https://facebook.com/rakibul263",
      "https://wa.me/8801521711716",
    ],
    knowsAbout: [
      "Full Stack Web Development",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "Tailwind CSS",
      "Cloud Architecture",
      "Stripe Integration",
      "RESTful APIs",
      "DevOps",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Daffodil International University (DIU)",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "Bangladesh",
    },
    email: "contact@rakibulhasanshuvo.me",
    telephone: "+8801521711716",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Rakibul Shuvo — Software Engineering Portfolio",
    url: baseUrl,
    description:
      "Production-grade portfolio and case studies of Md. Rakibul Hasan (Shuvo), Full Stack Engineer and Software Architect.",
    author: {
      "@type": "Person",
      name: "Md. Rakibul Hasan",
    },
    inLanguage: "en-US",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
