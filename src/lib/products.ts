export type ProductStatus = "available" | "in-development";

export type LayerId = "email" | "voice" | "data" | "finance";

export type PreviewKind =
  | "validation"
  | "warmup"
  | "relay"
  | "voice"
  | "audience"
  | "portfolio";

export type Product = {
  slug: string;
  name: string;
  category: string;
  layer: LayerId;
  layerLabel: string;
  index: string;
  status: ProductStatus;
  statusLabel: string;
  externalUrl?: string;
  externalLabel?: string;
  tagline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  problem: {
    title: string;
    body: string;
    points: string[];
  };
  capabilities: {
    title: string;
    description: string;
  }[];
  workflow: {
    title: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  preview: {
    kind: PreviewKind;
    label: string;
    caption: string;
  };
  related: string[];
  ecosystemNote: string;
};

export const layerLabels: Record<LayerId, string> = {
  email: "Email infrastructure",
  voice: "Voice & communication",
  data: "Data intelligence",
  finance: "Financial technology",
};

export const products: Product[] = [
  {
    slug: "inboxvalid",
    name: "InboxValid",
    category: "Email validation",
    layer: "email",
    layerLabel: layerLabels.email,
    index: "01",
    status: "available",
    statusLabel: "Available",
    externalUrl: "https://inboxvalid.com",
    externalLabel: "Visit InboxValid",
    tagline: "Clean data before it reaches the inbox.",
    description:
      "Improve email data quality with verification, list hygiene and deliverability insights.",
    metaTitle: "InboxValid — Email validation and list hygiene",
    metaDescription:
      "InboxValid verifies email addresses, cleans contact lists and surfaces deliverability risks before they affect sender reputation.",
    hero: {
      eyebrow: "Email validation",
      title: "Start with data you can trust.",
      intro:
        "InboxValid verifies email addresses, cleans lists and surfaces deliverability risks — so every campaign begins with a healthier picture of its audience.",
    },
    problem: {
      title: "Bad data compounds quietly.",
      body:
        "An invalid address is a bounce. A bounce is a reputation signal. Enough of them, and legitimate mail stops reaching the inbox. The cost of poor list quality is paid later, by every message that follows.",
      points: [
        "Invalid and risky addresses reduce deliverability.",
        "Manual list cleaning does not scale with growth.",
        "Sending to unknown contacts wastes budget and damages trust.",
      ],
    },
    capabilities: [
      {
        title: "Real-time verification",
        description:
          "Validate addresses as they are captured, or verify existing lists in bulk.",
      },
      {
        title: "List hygiene",
        description:
          "Identify invalid, duplicate and high-risk contacts before they enter a campaign.",
      },
      {
        title: "Deliverability audits",
        description:
          "Review domain and sending setup for issues that can affect inbox placement.",
      },
      {
        title: "Email finding",
        description:
          "Find and verify business email addresses to support prospecting workflows.",
      },
    ],
    workflow: {
      title: "From raw list to send-ready data",
      steps: [
        { title: "Import", description: "Connect or upload a contact list." },
        { title: "Verify", description: "Check every address in real time." },
        { title: "Review", description: "Inspect risk signals and results." },
        { title: "Clean", description: "Remove or segment poor-quality records." },
        { title: "Export", description: "Send clean data into the next workflow." },
      ],
    },
    preview: {
      kind: "validation",
      label: "Validation overview",
      caption: "Sample data only.",
    },
    related: ["inboxready", "mailtitan", "tasvam"],
    ecosystemNote:
      "Clean contact data is the input for preparation and delivery workflows.",
  },
  {
    slug: "inboxready",
    name: "InboxReady",
    category: "Email deliverability",
    layer: "email",
    layerLabel: layerLabels.email,
    index: "02",
    status: "in-development",
    statusLabel: "In development",
    tagline: "Prepare the domain before the first send.",
    description:
      "Prepare sending domains and mailboxes through reputation and warm-up workflows.",
    metaTitle: "InboxReady — Email warm-up and sender reputation",
    metaDescription:
      "InboxReady is designed to prepare sending domains and mailboxes through structured warm-up and reputation monitoring.",
    hero: {
      eyebrow: "Email deliverability",
      title: "Build sender reputation before you need it.",
      intro:
        "InboxReady is designed to prepare sending domains and mailboxes through structured warm-up and reputation monitoring, so new sending programs start on firmer ground.",
    },
    problem: {
      title: "A new domain has no sending history.",
      body:
        "Reputation is built gradually, and an aggressive start can undo weeks of preparation. Warm-up is the deliberate work that happens before a domain carries real volume.",
      points: [
        "New domains need a measured sending ramp.",
        "Authentication and configuration issues are easy to miss.",
        "Reputation problems are difficult to diagnose after they occur.",
      ],
    },
    capabilities: [
      {
        title: "Warm-up workflows",
        description:
          "Follow structured sending schedules designed to build reputation gradually.",
      },
      {
        title: "Sender reputation",
        description:
          "Track the signals that influence how receiving providers treat your mail.",
      },
      {
        title: "Inbox placement",
        description:
          "Check where messages land and investigate delivery patterns.",
      },
      {
        title: "Relay readiness",
        description:
          "Prepare domains for the transition into production relay infrastructure.",
      },
    ],
    workflow: {
      title: "A measured path to production sending",
      steps: [
        { title: "Add domains", description: "Register the domains to prepare." },
        { title: "Authenticate", description: "Confirm the sending setup." },
        { title: "Warm up", description: "Begin a gradual sending schedule." },
        { title: "Monitor", description: "Watch reputation and placement signals." },
        { title: "Promote", description: "Move prepared domains into production." },
      ],
    },
    preview: {
      kind: "warmup",
      label: "Warm-up overview",
      caption: "Sample data only.",
    },
    related: ["inboxvalid", "mailtitan", "tasvam"],
    ecosystemNote:
      "Prepared domains follow clean data into relay infrastructure.",
  },
  {
    slug: "mailtitan",
    name: "MailTitan",
    category: "Email infrastructure",
    layer: "email",
    layerLabel: layerLabels.email,
    index: "03",
    status: "in-development",
    statusLabel: "In development",
    tagline: "High-volume delivery, under your control.",
    description:
      "Enterprise email relay infrastructure for high-volume communication.",
    metaTitle: "MailTitan — Enterprise email relay infrastructure",
    metaDescription:
      "MailTitan is enterprise email relay infrastructure for high-volume, mission-critical delivery, with control over routing, authentication and reputation.",
    hero: {
      eyebrow: "Email infrastructure",
      title: "Relay infrastructure for mail that matters.",
      intro:
        "MailTitan is an enterprise email relay designed for high-volume, mission-critical delivery — with control over routing, authentication, reputation and delivery visibility.",
    },
    problem: {
      title: "At volume, email becomes an infrastructure problem.",
      body:
        "Routing, IP reputation, authentication, bounce handling and observability all have to hold together. Ad-hoc sending stacks rarely do.",
      points: [
        "Sending stacks become difficult to control at volume.",
        "IP reputation and routing need deliberate management.",
        "Delivery problems are costly when they are invisible.",
      ],
    },
    capabilities: [
      {
        title: "Dedicated IP pools",
        description:
          "Separate sending streams and manage reputation across pools.",
      },
      {
        title: "Authentication",
        description:
          "Provision DKIM, SPF and DMARC records for sending domains.",
      },
      {
        title: "Routing controls",
        description:
          "Direct traffic across streams, domains and infrastructure.",
      },
      {
        title: "Bounce handling",
        description:
          "Process and categorise bounces to protect delivery.",
      },
      {
        title: "Real-time analytics",
        description:
          "Monitor throughput, delivery and reputation signals.",
      },
      {
        title: "High-volume relay",
        description:
          "Built for sustained, mission-critical sending operations.",
      },
    ],
    workflow: {
      title: "Provision, route, deliver",
      steps: [
        { title: "Provision", description: "Set up sending domains and records." },
        { title: "Configure", description: "Define authentication and routing." },
        { title: "Connect", description: "Attach a sending source or application." },
        { title: "Relay", description: "Move mail through the sending infrastructure." },
        { title: "Monitor", description: "Track delivery, bounces and reputation." },
      ],
    },
    preview: {
      kind: "relay",
      label: "Relay overview",
      caption: "Sample data only.",
    },
    related: ["inboxvalid", "inboxready", "clearbol"],
    ecosystemNote:
      "Relay infrastructure is the delivery layer beneath the email stack.",
  },
  {
    slug: "clearbol",
    name: "ClearBol",
    category: "Voice AI",
    layer: "voice",
    layerLabel: layerLabels.voice,
    index: "04",
    status: "in-development",
    statusLabel: "In development",
    tagline: "Customer conversations, in their language.",
    description:
      "Multilingual AI calling for customer outreach, support and collections.",
    metaTitle: "ClearBol — Multilingual voice AI for customer engagement",
    metaDescription:
      "ClearBol is a voice AI platform for multilingual customer outreach, support and collections workflows across Indian languages.",
    hero: {
      eyebrow: "Voice AI",
      title: "Voice, at the scale of your customer base.",
      intro:
        "ClearBol is a voice AI platform for customer engagement, outreach and communication workflows — designed for multilingual markets and built around natural conversation.",
    },
    problem: {
      title: "India’s customers speak many languages.",
      body:
        "Scaling human calling across outreach, support and collections is expensive, inconsistent and hard to measure. Language coverage limits reach, and high-volume follow-up is difficult to sustain.",
      points: [
        "Language coverage limits the reach of human calling teams.",
        "High-volume calling is costly to scale.",
        "Collections and renewals need consistent, timely follow-up.",
      ],
    },
    capabilities: [
      {
        title: "Multilingual calling",
        description:
          "Converse with customers across 22+ Indian languages.",
      },
      {
        title: "Outbound campaigns",
        description:
          "Run structured outreach at scale.",
      },
      {
        title: "Collections",
        description:
          "Follow up on payments and recovery workflows.",
      },
      {
        title: "Renewals & support",
        description:
          "Handle repeatable conversations across the customer lifecycle.",
      },
      {
        title: "Campaign controls",
        description:
          "Define audiences, conversation flows and hand-off rules.",
      },
    ],
    workflow: {
      title: "From audience to conversation",
      steps: [
        { title: "Define", description: "Choose the audience and objective." },
        { title: "Design", description: "Shape the conversation and language." },
        { title: "Launch", description: "Start the calling campaign." },
        { title: "Converse", description: "AI calling handles the interaction." },
        { title: "Review", description: "Inspect outcomes and hand off follow-up." },
      ],
    },
    preview: {
      kind: "voice",
      label: "Call overview",
      caption: "Sample conversation only.",
    },
    related: ["tasvam", "fincapo", "mailtitan"],
    ecosystemNote:
      "Voice is a communication layer that can draw on audience context and support financial engagement workflows.",
  },
  {
    slug: "tasvam",
    name: "Tasvam",
    category: "Data intelligence",
    layer: "data",
    layerLabel: layerLabels.data,
    index: "05",
    status: "in-development",
    statusLabel: "In development",
    tagline: "Turn customer data into the next best action.",
    description:
      "Transform customer data into useful intelligence and audience insights.",
    metaTitle: "Tasvam — Customer data intelligence and audiences",
    metaDescription:
      "Tasvam is a data intelligence platform for unifying customer data, enriching records and building audiences for more precise engagement.",
    hero: {
      eyebrow: "Data intelligence",
      title: "Know the audience before you address it.",
      intro:
        "Tasvam is the data intelligence layer of the Tvaram portfolio — bringing customer data together, enriching it and turning it into audiences and insights that can inform engagement.",
    },
    problem: {
      title: "Customer data lives in different places.",
      body:
        "Without a shared picture, targeting is guesswork and every channel works from a different version of the customer. Raw records also lack the context needed to make them useful.",
      points: [
        "Fragmented data produces inconsistent audiences.",
        "Raw records lack the context needed for targeting.",
        "Insights are difficult to act on when they sit apart from channels.",
      ],
    },
    capabilities: [
      {
        title: "Data unification",
        description:
          "Bring customer records together into a more complete picture.",
      },
      {
        title: "Enrichment",
        description:
          "Add context and attributes that make records more useful.",
      },
      {
        title: "Audience discovery",
        description:
          "Explore and define audiences from unified data.",
      },
      {
        title: "Segmentation",
        description:
          "Build precise groups for targeting and engagement.",
      },
      {
        title: "Activation",
        description:
          "Put audiences to work across communication workflows.",
      },
    ],
    workflow: {
      title: "From records to audiences",
      steps: [
        { title: "Connect", description: "Bring customer data sources together." },
        { title: "Unify", description: "Resolve records into a shared view." },
        { title: "Enrich", description: "Add useful context and attributes." },
        { title: "Build", description: "Create audiences and segments." },
        { title: "Activate", description: "Use audiences in engagement workflows." },
      ],
    },
    preview: {
      kind: "audience",
      label: "Audience overview",
      caption: "Sample data only.",
    },
    related: ["inboxvalid", "clearbol", "fincapo", "mailtitan"],
    ecosystemNote:
      "An intelligence layer that can inform audiences, outreach and financial engagement.",
  },
  {
    slug: "fincapo",
    name: "Fincapo",
    category: "Financial technology",
    layer: "finance",
    layerLabel: layerLabels.finance,
    index: "06",
    status: "available",
    statusLabel: "Available",
    externalUrl: "https://fincapo.com",
    externalLabel: "Visit Fincapo",
    tagline: "Intelligence across the credit lifecycle.",
    description:
      "Financial intelligence and credit-related solutions for institutions and consumers.",
    metaTitle: "Fincapo — Financial intelligence for lending",
    metaDescription:
      "Fincapo brings AI-powered financial intelligence to lending, portfolio management and customer financial engagement for institutions and consumers.",
    hero: {
      eyebrow: "Financial technology",
      title: "Financial intelligence for India’s credit economy.",
      intro:
        "Fincapo brings AI-powered financial intelligence to lending, portfolio management and customer financial engagement — designed for the realities of India’s credit market.",
    },
    problem: {
      title: "Credit decisions happen across fragmented systems.",
      body:
        "Lending institutions have to balance portfolio quality, recovery and customer outcomes. Disconnected data and manual workflows make it difficult to act early.",
      points: [
        "Portfolio risk is hard to see across disconnected data.",
        "Recovery workflows are labour-intensive.",
        "Customers need clearer, more actionable financial guidance.",
      ],
    },
    capabilities: [
      {
        title: "Portfolio intelligence",
        description:
          "Understand portfolio composition and risk signals.",
      },
      {
        title: "Credit profiling",
        description:
          "Build a richer view of credit behaviour and eligibility.",
      },
      {
        title: "NPA recovery",
        description:
          "Support recovery workflows with prioritisation and engagement.",
      },
      {
        title: "Financial wellness",
        description:
          "Help customers understand and improve financial health.",
      },
      {
        title: "Collections engagement",
        description:
          "Coordinate outreach across communication channels.",
      },
    ],
    workflow: {
      title: "From portfolio view to customer action",
      steps: [
        { title: "Connect", description: "Bring portfolio and customer data together." },
        { title: "Profile", description: "Understand risk and opportunity." },
        { title: "Prioritise", description: "Focus on the accounts that need action." },
        { title: "Engage", description: "Coordinate outreach across channels." },
        { title: "Track", description: "Review outcomes and refine the approach." },
      ],
    },
    preview: {
      kind: "portfolio",
      label: "Portfolio overview",
      caption: "Sample data only.",
    },
    related: ["tasvam", "clearbol"],
    ecosystemNote:
      "Financial intelligence that can draw on customer data and coordinated outreach.",
  },
];

export const productBySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug: string): Product | undefined {
  return productBySlug.get(slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.related
    .map((slug) => getProduct(slug))
    .filter((related): related is Product => Boolean(related));
}

export const layerGroups = [
  {
    id: "email" as const,
    label: layerLabels.email,
    description:
      "Validation, preparation and relay infrastructure for high-volume email programs.",
    products: products.filter((product) => product.layer === "email"),
  },
  {
    id: "voice" as const,
    label: layerLabels.voice,
    description:
      "Multilingual AI calling for outreach, support and collections workflows.",
    products: products.filter((product) => product.layer === "voice"),
  },
  {
    id: "data" as const,
    label: layerLabels.data,
    description:
      "Customer data unification, enrichment and audience intelligence.",
    products: products.filter((product) => product.layer === "data"),
  },
  {
    id: "finance" as const,
    label: layerLabels.finance,
    description:
      "Financial intelligence and credit-related solutions for institutions and consumers.",
    products: products.filter((product) => product.layer === "finance"),
  },
];

export type EcosystemEdge = {
  from: string;
  to: string;
  label: string;
};

export const ecosystemEdges: EcosystemEdge[] = [
  { from: "inboxvalid", to: "inboxready", label: "Clean data feeds preparation" },
  { from: "inboxready", to: "mailtitan", label: "Prepared domains move to relay" },
  { from: "tasvam", to: "inboxvalid", label: "Audience context" },
  { from: "tasvam", to: "inboxready", label: "Targeting signals" },
  { from: "tasvam", to: "mailtitan", label: "Audience context" },
  { from: "tasvam", to: "clearbol", label: "Audience and context" },
  { from: "tasvam", to: "fincapo", label: "Customer intelligence" },
  { from: "clearbol", to: "fincapo", label: "Collections engagement" },
];
