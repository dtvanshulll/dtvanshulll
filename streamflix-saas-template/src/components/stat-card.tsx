import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NumberTicker } from "@/components/magic/number-ticker";
export function StatCard({ label, value, prefix, decimals }: { label: string; value: number; prefix?: string; decimals?: number }) {
  return <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">{label}</CardTitle></CardHeader><CardContent className="text-3xl font-bold"><NumberTicker value={value} prefix={prefix} decimals={decimals} /></CardContent></Card>;
}
