function resolveSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://tvaram-redesign.vercel.app";

  // Hostnames from Vercel's system variables arrive without a protocol.
  const candidate = /^https?:\/\//i.test(configured)
    ? configured
    : `https://${configured}`;

  try {
    return new URL(candidate).origin;
  } catch {
    return "https://tvaram-redesign.vercel.app";
  }
}

export const site = {
  name: "Tvaram",
  legalName: "Tvaram Private Limited",
  url: resolveSiteUrl(),
  description:
    "Tvaram is a Bengaluru-based technology company with a connected portfolio of email infrastructure, voice AI, data intelligence and financial technology for businesses that operate at scale.",
  shortDescription:
    "A connected portfolio of communication, data intelligence and financial technology for businesses that operate at scale.",
  email: "hello@tvaram.com",
  founded: "2025",
  cin: "U62099KA2025PTC206951",
  address: {
    line1: "Cowork91 — Church Street",
    line2: "25, 1st Floor, SBI Road",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560001",
    country: "India",
  },
  mapsUrl: "https://maps.app.goo.gl/nLweqyLda3gK8q8t5",
  careers: {
    engineers: "https://forms.gle/pGnm68beH8GsYuQP7",
    internships: "https://forms.gle/igcstwfMgWbnn9f98",
  },
} as const;

export const industries = [
  {
    index: "01",
    name: "Banking & financial services",
    description:
      "Lending institutions, NBFCs, insurers and fintech platforms working with regulated data and high-stakes customer communication.",
    applications: ["Portfolio intelligence", "Collections engagement", "Customer communication"],
  },
  {
    index: "02",
    name: "SaaS & technology",
    description:
      "Software companies that depend on reliable email, clean customer data and lifecycle communication as part of the product.",
    applications: ["Transactional email", "Lifecycle messaging", "Deliverability"],
  },
  {
    index: "03",
    name: "Healthcare",
    description:
      "Healthcare organisations coordinating appointment, patient and operational communication across large populations.",
    applications: ["Patient outreach", "Appointment reminders", "Consent-aware messaging"],
  },
  {
    index: "04",
    name: "Retail & e-commerce",
    description:
      "Retailers running lifecycle campaigns, re-engagement and high-volume transactional messaging across growing contact lists.",
    applications: ["Lifecycle campaigns", "Re-engagement", "Audience insight"],
  },
  {
    index: "05",
    name: "Telecommunications",
    description:
      "Operators managing high-volume notifications, multilingual support and customer retention across large subscriber bases.",
    applications: ["Service notifications", "Multilingual support", "Retention"],
  },
] as const;

export const services = [
  {
    index: "01",
    title: "Implementation",
    description:
      "Hands-on support for platform setup, configuration and readiness for live business use.",
  },
  {
    index: "02",
    title: "Integration",
    description:
      "Connecting Tvaram platforms with existing CRM, data warehouse and marketing infrastructure.",
  },
  {
    index: "03",
    title: "Enterprise deployment",
    description:
      "Deployment planning for organisations that need dedicated infrastructure, governance and support.",
  },
  {
    index: "04",
    title: "Professional services",
    description:
      "Advisory and delivery support for teams that need strategic guidance alongside software.",
  },
] as const;
