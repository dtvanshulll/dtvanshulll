import { data } from "@/lib/data";
import { StatCard } from "@/components/stat-card";
export const metadata = { title: "Admin" };
export default function Admin() {
  const s = data.stats();
  return (
    <div className="space-y-6"><h1 className="text-3xl font-bold">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="MRR" value={s.mrr} prefix="$" decimals={2} />
        <StatCard label="Titles" value={s.titles} /><StatCard label="Published" value={s.published} />
      </div></div>
  );
}
