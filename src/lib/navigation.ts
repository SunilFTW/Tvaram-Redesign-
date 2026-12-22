export const navigation = [
  { label: "Products", href: "/products", hasMenu: true },
  { label: "Solutions", href: "/solutions" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Company", href: "/company" },
] as const;

export const footerNavigation = {
  products: [
    { label: "All products", href: "/products" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "InboxValid", href: "/products/inboxvalid" },
    { label: "InboxReady", href: "/products/inboxready" },
    { label: "MailTitan", href: "/products/mailtitan" },
    { label: "ClearBol", href: "/products/clearbol" },
    { label: "Tasvam", href: "/products/tasvam" },
    { label: "Fincapo", href: "/products/fincapo" },
  ],
  company: [
    { label: "About Tvaram", href: "/company" },
    { label: "Solutions", href: "/solutions" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
