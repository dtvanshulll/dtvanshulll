# DESIGN.md — StreamFlix Design System

Single source of truth for look, feel and UI rules. Agents and humans: read this before touching UI.

## 1. Brand & Principles
- **Cinematic, content-first.** Artwork is the hero; chrome stays quiet.
- **Dark by default.** Light theme supported via `.light` class tokens; viewing happens in dark rooms.
- **Fast & legible.** Large type, strong contrast (WCAG AA minimum), zero layout shift on posters.
- **Rebrandable in 5 minutes.** All brand values live in CSS variables (`src/app/globals.css`) and `src/config/site.ts`.

## 2. Color tokens (HSL, dark theme)
| Token | Value | Use |
|---|---|---|
| `--background` | 240 10% 4% | page background |
| `--foreground` | 0 0% 96% | primary text |
| `--card` | 240 8% 8% | cards, rails |
| `--muted` | 240 6% 16% | chips, skeletons |
| `--muted-foreground` | 240 5% 65% | secondary text |
| `--primary` | 350 89% 56% | brand red/pink, CTAs |
| `--primary-foreground` | 0 0% 100% | text on primary |
| `--accent` | 262 83% 66% | highlights, badges |
| `--border` | 240 6% 18% | hairlines |
| `--ring` | 350 89% 56% | focus ring |
| `--destructive` | 0 72% 51% | errors |

Rules: one primary action per view. Accent is for "New", "Premium" and progress only.

## 3. Typography
- Font: **Inter** (variable) via `next/font`. Mono: system mono for IDs/code.
- Scale: `display 56/60 700` · `h1 36/40 700` · `h2 24/32 600` · `h3 18/28 600` · `body 16/24 400` · `small 14/20` · `caption 12/16`.
- Tracking tight (-0.02em) on display/h1.

## 4. Spacing, radius, elevation
- 4px base grid. Page gutter: `px-4 md:px-8 lg:px-12`. Max content width `1536px`.
- Radius: `--radius: 0.75rem` (cards `lg`, buttons `md`, chips `full`).
- Elevation: borders over shadows. Hover on posters: `scale-105` + ring, 200ms ease-out.

## 5. Layout patterns
- **Top nav** (sticky, gradient-to-transparent over hero → solid on scroll).
- **Hero billboard**: 70vh, backdrop + left gradient, title, meta, Play + More Info.
- **Rails**: horizontally scrolling Embla carousel, 2 → 6 cards per view responsively.
- **Poster aspect**: 2:3 (poster), 16:9 (landscape/continue-watching).
- **Dashboard**: left sidebar 240px, content with cards + tables.

## 6. Components (prebuilt, from shadcn/ui + Radix + Embla + lucide)
`Button, Card, Badge, Input, Label, Textarea, Dialog, Sheet, DropdownMenu, Tabs, Avatar, Skeleton, Switch, Separator, Tooltip, Progress, Table, Select, Toaster(sonner), Carousel(embla)`.
App-level composites live in `src/components/`:
`SiteHeader, SiteFooter, HeroBillboard, ContentRail, TitleCard, VideoPlayer, PricingTable, PlanBadge, SearchBar, AdminSidebar, StatCard, ContentTable, AuthForm`.

States every interactive component must implement: default, hover, focus-visible, active, disabled, loading (skeleton/spinner), error, empty.

## 7. Motion
- Durations: 150ms (micro), 200ms (hover), 300ms (overlays). Easing `cubic-bezier(.2,.8,.2,1)`.
- Respect `prefers-reduced-motion`: disable scale/transform transitions.

## 8. Accessibility
- All images have `alt`; decorative use `alt=""`.
- Focus ring always visible (`ring-2 ring-ring ring-offset-2`).
- Player: keyboard (space, ←/→, f, m), captions toggle, ARIA labels.
- Color is never the sole signal. Min target size 40px.

## 9. Content tone
Short, confident, second person. "Watch anywhere. Cancel anytime."

## 10. Iconography
`lucide-react`, 20px default, stroke 1.75.

## 11. Do / Don't
- ✅ Use tokens (`bg-card`, `text-muted-foreground`). ❌ Hard-coded hex.
- ✅ Compose shadcn primitives. ❌ Re-implement dialogs/menus.
- ✅ Skeletons for async regions. ❌ Spinners over whole pages.
