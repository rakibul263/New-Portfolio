import React from "react";

export function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rakibulhasanshuvo.me";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Md. Rakibul Hasan",
    alternateName: [
      "Rakibul Hasan",
      "Rakibul Hasan Shuvo",
      "Md Rakibul Hasan",
      "Md. Rakibul Hasan",
      "Md Rakibul Hasan Shuvo",
      "Md. Rakibul Hasan Shuvo",
      "Rakibul Shuvo",
      "Shuvo",
      "Shuvo Portfolio",
      "Rakibul Hasan Portfolio",
      "Rakibul Shuvo Portfolio",
      "Md Rakibul Hasan Portfolio",
      "Rakibul Hasan Full Stack Developer",
      "Md Rakibul Hasan Full Stack Developer",
      "Full Stack Developer",
      "Software Engineer Rakibul Hasan",
    ],
    jobTitle: "Full Stack Developer & Software Engineer",
    description:
      "Md. Rakibul Hasan (Rakibul Hasan Shuvo) is a Full Stack Developer and Software Engineer specializing in scalable web systems, Next.js 15, TypeScript, Express, PostgreSQL, and distributed architectures.",
    url: baseUrl,
    image: "https://res.cloudinary.com/dsqtnka3y/image/upload/v1787998843/portfolio/hero/Hero_Section_Photo_Solid.png",
    sameAs: [
      "https://github.com/rakibul263",
      "https://www.linkedin.com/in/rakibul263/",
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
    name: "Md. Rakibul Hasan (Rakibul Hasan Shuvo) — Full Stack Developer Portfolio",
    alternateName: [
      "Rakibul Hasan Portfolio",
      "Shuvo Portfolio",
      "Rakibul Hasan Shuvo Portfolio",
      "Md Rakibul Hasan Portfolio",
      "Rakibul Hasan Full Stack Developer",
    ],
    url: baseUrl,
    description:
      "Production-grade portfolio of Md. Rakibul Hasan (Rakibul Hasan Shuvo), Full Stack Developer and Software Architect.",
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
