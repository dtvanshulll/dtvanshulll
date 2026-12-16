import Link from "next/link";
import { requireUser } from "@/lib/access";
import { PLANS } from "@/lib/plans";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
export const metadata = { title: "Account" };

export default async function Account() {
  const u = await requireUser();
  const plan = PLANS[u.plan];
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <h1 className="text-3xl font-bold">Account</h1>
      <Card><CardHeader><CardTitle>Profile</CardTitle></CardHeader><CardContent className="space-y-1 text-sm"><p>{u.name}</p><p className="text-muted-foreground">{u.email}</p></CardContent></Card>
      <Card><CardHeader><div className="flex items-center gap-2"><CardTitle>Subscription</CardTitle><Badge variant="accent">{plan.name}</Badge></div>
        <CardDescription>{formatPrice(plan.price)}{plan.price > 0 && "/month"} · {plan.quality} · {plan.screens} screen(s)</CardDescription></CardHeader>
        <CardContent><Button asChild variant="outline"><Link href="/pricing">Change plan</Link></Button></CardContent></Card>
    </div>
  );
}
