import { requireAdmin } from "@/lib/access";
import { AdminSidebar } from "@/components/admin-sidebar";
/** Single guard for every /admin/* page. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <div className="mx-auto flex max-w-[1536px] flex-col md:flex-row"><AdminSidebar /><div className="min-w-0 flex-1 p-6">{children}</div></div>;
}
