import Link from "next/link";
import { site } from "@/config/site";
export function SiteFooter() {
  return (
    <footer className="mt-24 border-t py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
        <p>© {new Date().getFullYear()} {site.name}. {site.tagline}</p>
        <nav className="flex gap-6">{site.footer.map((l) => <Link key={l.href} href={l.href} className="hover:text-foreground">{l.label}</Link>)}</nav>
      </div>
    </footer>
  );
}
