import { Check } from "lucide-react";
import { PLAN_LIST } from "@/lib/plans";
import type { PlanId } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/magic/border-beam-card";
import { selectPlan } from "@/app/actions";
import { Button } from "@/components/ui/button";

export function PricingTable({ current }: { current?: PlanId }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLAN_LIST.map((p) => {
        const body = (
          <Card className="h-full border-0">
            <CardHeader>
              <div className="flex items-center justify-between"><CardTitle>{p.name}</CardTitle>{p.id === "standard" && <Badge variant="accent">Popular</Badge>}</div>
              <CardDescription>{p.quality} · {p.screens} screen{p.screens > 1 ? "s" : ""}</CardDescription>
              <p className="pt-2 text-4xl font-bold">{formatPrice(p.price)}{p.price > 0 && <span className="text-base font-normal text-muted-foreground">/mo</span>}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 text-primary" />{f}</li>)}</ul>
              <form action={selectPlan}><input type="hidden" name="plan" value={p.id} />
                <Button className="w-full" variant={p.id === "standard" ? "default" : "outline"} disabled={current === p.id}>{current === p.id ? "Current plan" : p.price === 0 ? "Start free" : `Choose ${p.name}`}</Button></form>
            </CardContent>
          </Card>
        );
        return p.id === "standard" ? <GlowCard key={p.id}>{body}</GlowCard> : <div key={p.id} className="rounded-lg border">{body}</div>;
      })}
    </div>
  );
}
