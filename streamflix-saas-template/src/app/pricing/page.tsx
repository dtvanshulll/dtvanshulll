import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { PricingTable } from "@/components/pricing-table";
export const metadata: Metadata = { title: "Pricing" };
export default async function Pricing() {
  const user = await getSessionUser();
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-16">
      <div className="space-y-2 text-center"><h1 className="text-4xl font-bold">Simple pricing</h1><p className="text-muted-foreground">Upgrade, downgrade or cancel anytime.</p></div>
      <PricingTable current={user?.plan} />
    </div>
  );
}
