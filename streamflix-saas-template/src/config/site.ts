/** CENTRAL: brand, copy, navigation. Rebrand here. */
export const site = {
  name: "StreamFlix",
  tagline: "Watch anywhere. Cancel anytime.",
  description: "Stream movies and series on any device.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  nav: [
    { label: "Browse", href: "/browse" },
    { label: "Search", href: "/search" },
    { label: "My List", href: "/my-list" },
    { label: "Pricing", href: "/pricing" },
  ],
  footer: [
    { label: "Pricing", href: "/pricing" },
    { label: "Browse", href: "/browse" },
    { label: "Account", href: "/account" },
  ],
} as const;
