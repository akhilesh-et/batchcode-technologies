export const siteData = {
  brand: "BatchCode Technologies",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://batchcodetech.com",
  email: "hello@batchcodetech.com",
  // Replace this with your real WhatsApp number in international format, digits only.
  whatsappNumber: "919165360293",
  whatsappMessage:
    "Hi BatchCode Technologies, I would like to discuss a website or software project.",
};

export const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Build trust and generate enquiries with a fast, accessible website designed around your business.",
    tag: "Web engineering",
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Conversion-focused landing pages for campaigns, product launches and lead generation.",
    tag: "Digital growth",
  },
  {
    number: "03",
    title: "E-commerce Stores",
    description:
      "Sell online with a secure, streamlined storefront built around your products and customers.",
    tag: "E-commerce",
  },
  {
    number: "04",
    title: "Web Applications",
    description:
      "Custom dashboards, portals and integrations that simplify operations and support your workflows.",
    tag: "Custom software",
  },
];

export const projects = [
  {
    category: "EDUCATION",
    title: "LearnSpace Academy",
    description: "A clean course discovery and admission experience.",
    type: "Education website",
    color: "from-sky-500/25 via-blue-500/10 to-indigo-500/20",
    initials: "LS",
  },
  {
    category: "HEALTHCARE",
    title: "CarePoint Clinic",
    description: "A welcoming digital front door for a modern clinic.",
    type: "Clinic website",
    color: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    initials: "CP",
  },
  {
    category: "REAL ESTATE",
    title: "UrbanNest Realty",
    description: "A property browsing experience built for clarity.",
    type: "Real estate website",
    color: "from-violet-500/20 via-fuchsia-500/10 to-pink-500/20",
    initials: "UN",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, users, workflows and technical requirements.",
  },
  {
    number: "02",
    title: "Design",
    description: "We shape the product structure and experience before engineering begins.",
  },
  {
    number: "03",
    title: "Build",
    description: "We build and test your website or software across devices and workflows.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We deploy your solution and provide a clear, practical handover.",
  },
];

export const packages = [
  {
    name: "Launch",
    description: "A professional starting point for a new business.",
    price: "₹7,999",
    featured: false,
    features: [
      "Up to 5 website pages",
      "Mobile responsive layout",
      "Contact / WhatsApp CTA",
      "Basic on-page SEO setup",
      "One revision round",
    ],
  },
  {
    name: "Grow",
    description: "More room to showcase your services and grow enquiries.",
    price: "₹12,999",
    featured: true,
    features: [
      "Up to 8 website pages",
      "Custom visual direction",
      "Lead capture form",
      "Basic analytics setup",
      "Two revision rounds",
      "30 days post-launch support",
    ],
  },
  {
    name: "Custom",
    description: "A tailored solution for stores and unique workflows.",
    price: "Let's talk",
    featured: false,
    features: [
      "E-commerce / web application",
      "Custom functionality",
      "Third-party integrations",
      "Project-specific timeline",
      "Scoped support plan",
    ],
  },
];
