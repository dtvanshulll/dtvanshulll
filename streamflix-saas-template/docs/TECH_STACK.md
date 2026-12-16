# Tech Stack & Prebuilt Components

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router) + React 19 | RSC, streaming, route handlers |
| Language | TypeScript (strict) | safety |
| Styling | Tailwind CSS 3.4 + CSS variable tokens | rebrandable |
| UI primitives | **shadcn/ui pattern over Radix UI** | accessible, owned code |
| Carousel | Embla (`embla-carousel-react`) | rails |
| Icons | lucide-react | consistent |
| Toasts | sonner | |
| Theming | next-themes | dark/light |
| Video | hls.js (+ Mux/any HLS source) | adaptive streaming |
| Forms/validation | react-hook-free native forms + zod | light |
| DB | Prisma + PostgreSQL (schema included) | |
| Auth (prod) | Auth.js (NextAuth v5) | |
| Payments | Stripe Checkout + Billing Portal | |
| Tests | Vitest | |
| CI | GitHub Actions | |

## Prebuilt components used
Radix: Dialog, Dropdown Menu, Tabs, Avatar, Switch, Label, Separator, Tooltip, Progress, Select, Slot.
Utilities: class-variance-authority, clsx, tailwind-merge, tailwindcss-animate.

## Component sources
shadcn/ui (via CLI where reachable, otherwise hand-written to its pattern), Magic UI- and Aceternity-style effects (`motion`, CSS), Embla, cmdk, vaul, sonner, lucide. Provenance table: [COMPONENTS.md](COMPONENTS.md). Other registries (21st.dev, Origin UI, …) install through the shadcn CLI.
