# Component Registry & Provenance

Single list of where every UI building block comes from. Add a row whenever you add one.

| Component(s) | Source | How obtained |
|---|---|---|
| Button, Card, Badge, Input, Label, Textarea, Skeleton, Separator, Avatar, Progress, Tabs, Switch, Tooltip, DropdownMenu, Dialog, Sheet, Select, Table, Command, Sonner | **shadcn/ui** pattern over **Radix UI** / **cmdk** / **sonner** | Hand-written to match shadcn "new-york" in `src/components/ui/` (first pass, before the registry host was allowed) |
| Accordion, Alert, Popover, ScrollArea, HoverCard, Toggle, ToggleGroup, Breadcrumb, Pagination | **shadcn/ui** (official registry) | Installed with `npx shadcn@latest add …` (host `ui.shadcn.com` allowed in the environment); available for use, not yet wired into pages |
| Carousel | shadcn pattern over **Embla** | `src/components/ui/carousel.tsx` |
| Marquee, ShimmerButton, NumberTicker, BlurFade, GlowCard | **Magic UI**-style | authored locally in `src/components/magic/` using `motion` + CSS keyframes |
| Spotlight | **Aceternity UI**-style | `src/components/magic/spotlight.tsx` (CSS only) |
| Icons | lucide-react | npm |
| Video | hls.js | npm |
| Drawer (available) | vaul | npm (installed, not yet used) |

## Adding more prebuilt components (shadcn CLI)
`components.json` is configured. With network access to `ui.shadcn.com`:
```bash
npx shadcn@latest add accordion calendar chart form
```
Other registries (Magic UI, 21st.dev, Aceternity, Origin UI, etc.) work through the same CLI with their registry URLs, e.g.
`npx shadcn@latest add "https://magicui.design/r/<name>"` — then record the row above. Keep all added UI under `src/components/ui` (primitives) or `src/components/magic` (effects), and style only with tokens from `DESIGN.md`.
