export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "fullstack" | "frontend" | "backend" | "ai";
  description: string;
  longDescription: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  metrics: string;
  highlights: string[];
  featured: boolean;
  year: string;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "velora-wear",
    title: "VELORA WEAR — LUXURY FASHION E-COMMERCE",
    subtitle: "Enterprise Monorepo Platform with Next.js 15, Stripe, AI Stylist & Prisma",
    category: "fullstack",
    description:
      "A modern luxury fashion e-commerce platform built with Next.js 15, TypeScript, PostgreSQL, and Express. Features Stripe payments, real-time order tracking, AI fashion stylist, Cloudinary CDN, and an intuitive admin management dashboard.",
    longDescription:
      "VELORA Wear is an enterprise-grade luxury fashion e-commerce platform designed to deliver an exceptional digital shopping experience with high performance, strict type safety, and modern design aesthetics. Architected as a PNPM Monorepo, the platform decouples a high-performance Next.js 15 App Router client frontend from a resilient Node.js / Express TypeScript REST API backend. It incorporates end-to-end data validation, atomic database transactions with Prisma ORM on PostgreSQL, secure Stripe payment lifecycles, and Cloudinary media optimization.",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Stripe",
      "NextAuth.js",
      "Cloudinary",
      "Groq AI",
      "TanStack Query",
      "Framer Motion",
      "Redis",
      "Zod",
      "Swagger",
    ],
    liveUrl: "https://velora-wear.vercel.app/",
    githubUrl: "https://github.com/rakibul263/VELORA-Wear",
    metrics: "Monorepo Architecture • 100% Type-Safe • Stripe Webhooks • AI Stylist",
    highlights: [
      "Full-Stack Monorepo Architecture: Decoupled Next.js 15 App Router frontend and Express.js REST API with end-to-end TypeScript strict typing.",
      "Secure Stripe Payment Gateway: Complete checkout flow with Stripe Elements, automated tax/shipping calculations, coupon validation, and webhook verification.",
      "Multi-Step Order Tracking & Invoices: Real-time status updates (Pending, Confirmed, Shipped, Delivered) with printable PDF invoice generation.",
      "AI-Powered Styling Assistant: Groq AI integration for intelligent outfit recommendations and interactive product styling help.",
      "Comprehensive Admin Dashboard: Centralized CMS for inventory management, promotional banners, coupons, blog posts, and sales tracking.",
      "Authentication & Role-Based Access: NextAuth.js v5 supporting Google OAuth and secure email/password credentials with bcrypt encryption.",
      "Cloud Media Management: Optimized high-resolution image uploads, resizing, and delivery via Cloudinary CDN.",
      "Interactive Swagger API Docs: Complete OpenAPI 3.0 specification available at /api/docs for backend API testing.",
    ],
    featured: true,
    year: "2026",
  },
  {
    id: "rentnest-api",
    title: "RENTNEST — RENTAL MARKETPLACE API",
    subtitle: "Modular REST Backend with Role-Based Access, Stripe & Prisma",
    category: "backend",
    description:
      "A full-featured Rental Property Marketplace REST API built with TypeScript, Express.js, Prisma, PostgreSQL, JWT, and Stripe. Supports role-based authentication, property listings, rental requests, Stripe payments, reviews, and admin controls.",
    longDescription:
      "RentNest is a production-ready Rental Property Marketplace Backend API that allows tenants to discover rental properties, landlords to manage listings, and administrators to oversee the platform. The project follows a clean modular architecture using TypeScript, Express.js, Prisma ORM, and PostgreSQL. It includes secure JWT authentication, role-based authorization, Stripe payment integration, property reviews, advanced filtering, pagination, centralized error handling, and standardized API responses.",
    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "Prisma Postgres",
      "JWT",
      "Bcrypt.js",
      "Stripe",
      "Express Validator",
      "REST API",
      "Vercel",
    ],
    liveUrl: "https://rentnest-api.vercel.app/",
    githubUrl: "https://github.com/rakibul263/RentNest",
    metrics: "100% Type-Safe • Stripe Webhooks • Role-Based RBAC (3 Roles)",
    highlights: [
      "Secure JWT Authentication & Role-Based Access Control (Admin, Landlord, Tenant)",
      "Property Listing Management & Search with Advanced Filtering & Pagination",
      "End-to-End Rental Request Workflow with Landlord Approval & Rejection System",
      "Stripe Payment Gateway Integration for Automated Rental Transactions",
      "Relational Database Modeling with Prisma ORM and PostgreSQL",
      "Standardized API Responses and Centralized Error Handling Middleware",
    ],
    featured: true,
    year: "2026",
  },
  {
    id: "pouchai-delivery",
    title: "POUCHAI — PARCEL DELIVERY & LOGISTICS",
    subtitle: "Full-Stack Logistics System with Multi-Role Portals & OTP Verification",
    category: "fullstack",
    description:
      "A modern full-stack parcel delivery management system designed to simplify logistics workflows with role-based dashboards, automated pricing calculation, real-time parcel tracking, and secure OTP delivery confirmation.",
    longDescription:
      "Pouchai is a comprehensive full-stack parcel delivery management platform designed to simplify the complete logistics lifecycle. The platform seamlessly connects senders, riders, and administrators with tailored role-based portals.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
      "DaisyUI",
      "TanStack Query",
      "Axios",
      "Cloudinary",
      "Firebase Hosting",
    ],
    liveUrl: "https://pouchai-e8860.web.app/",
    githubUrl: "https://github.com/rakibul263/Pouchai/tree/main",
    metrics: "Multi-Role RBAC • OTP Delivery Verification • Real-Time Tracking",
    highlights: [
      "Role-Based Authentication & Portals for Customers, Riders, and Admins",
      "Online Parcel Booking with Automated Distance & Weight-Based Pricing Calculation",
      "Real-Time Parcel Milestone Tracking & Lifecycle Status Visualization",
      "OTP-Based Parcel Delivery Confirmation for High Security and Anti-Fraud",
      "Admin Operations Control Center for Dispatch Management and Rider Assignment",
      "Rider Portal for Order Fulfillment, Status Updates, and Route Management",
      "RESTful API Architecture with MongoDB & Mongoose Schema Validation",
      "Responsive Multi-Device UI Optimized for Mobile, Tablet, and Desktop",
    ],
    featured: true,
    year: "2025",
  },
  {
    id: "dr-moshfiq-portfolio",
    title: "DR. MOSHFIQ — ACUPUNCTURE & APPOINTMENTS",
    subtitle: "Full-Stack Medical Portfolio & Patient Booking Platform with Admin CMS",
    category: "fullstack",
    description:
      "A modern full-stack doctor portfolio and appointment management system featuring doctor information, services, patient appointment booking, authentication, admin dashboard, and responsive design built with React, Node.js, Express, MongoDB, and TypeScript.",
    longDescription:
      "Dr. Moshfiq is a modern full-stack doctor portfolio and appointment management system designed to provide patients with an easy way to explore doctor information and book appointments online. The platform includes a professional doctor profile, detailed services, appointment booking functionality, authentication system, and an admin dashboard for managing appointments and website content.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
      "Axios",
      "Cloudinary",
      "Firebase",
    ],
    liveUrl: "https://www.drmoshfiqacupuncture.com/",
    githubUrl: "https://github.com/rakibul263",
    metrics: "Online Booking • Admin CMS • JWT Auth • Cloudinary Media",
    highlights: [
      "Modern responsive doctor portfolio with professional healthcare UI",
      "Online patient appointment booking with time slot selection & confirmation",
      "Secure JWT-based authentication and role-protected administrative dashboard",
      "Admin control center to manage appointment schedules, patient records, and blog posts",
      "Doctor profile, services catalog, qualifications, chamber details, and contact info",
      "Scalable RESTful API with MongoDB and Mongoose schema validation",
      "Cloudinary media optimization for clinic photos, treatments, and doctor profile",
      "Responsive layout optimized for desktop, tablet, and mobile devices",
    ],
    featured: true,
    year: "2025",
  },
  {
    id: "mealdesk-restaurant",
    title: "MEALDESK — RESTAURANT & FOOD ORDERING",
    subtitle: "Full-Stack Restaurant Management, Food Ordering & Menu Discovery Platform",
    category: "fullstack",
    description:
      "A full-stack restaurant and food ordering management system featuring menu management, online food ordering, authentication, admin dashboard, order tracking, and responsive design built with React, Node.js, Express, MongoDB, and TypeScript.",
    longDescription:
      "MealDesk is a modern full-stack restaurant and food ordering management system designed to streamline restaurant operations and enhance the customer ordering experience. Customers can browse menus, view food details, place orders, and track their order status through an intuitive interface. Administrators can manage food items, categories, customer orders, and restaurant information from a centralized dashboard. The application focuses on responsive design, secure authentication, scalable backend architecture, and efficient order management using modern MERN stack technologies.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
      "Firebase Auth",
      "Axios",
      "Vercel",
    ],
    liveUrl: "https://mealdesk-amber.vercel.app/",
    githubUrl: "https://github.com/rakibul263/MealDesk",
    metrics: "Real-Time Menu • Cart Management • Food Filtering • Admin CMS",
    highlights: [
      "Modern responsive restaurant website with intuitive appetizing user interface",
      "Interactive food catalog with dynamic search, category filter, and calorie/price details",
      "Seamless customer food ordering with instant cart calculation and order history",
      "Admin dashboard to manage menu items, categories, customer orders, and restaurant info",
      "Secure user authentication and protected customer profiles with Firebase",
      "Scalable RESTful API backend built with Express.js and MongoDB database",
      "Responsive design optimized across mobile phones, tablets, and desktop displays",
    ],
    featured: true,
    year: "2025",
  },
];
