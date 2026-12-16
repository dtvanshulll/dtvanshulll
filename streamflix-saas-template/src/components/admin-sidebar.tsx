import Link from "next/link";
import { LayoutDashboard, Film } from "lucide-react";
const items = [{ href: "/admin", label: "Overview", icon: LayoutDashboard }, { href: "/admin/content", label: "Content", icon: Film }];
export function AdminSidebar() {
  return (
    <aside className="w-full shrink-0 border-b p-4 md:w-60 md:border-b-0 md:border-r">
      <nav aria-label="Admin" className="flex gap-2 md:flex-col">{items.map((i) => <Link key={i.href} href={i.href} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-secondary"><i.icon className="size-4" />{i.label}</Link>)}</nav>
    </aside>
  );
}
