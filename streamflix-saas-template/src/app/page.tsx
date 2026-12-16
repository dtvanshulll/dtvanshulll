import Image from "next/image";
import Link from "next/link";
import { Download, MonitorPlay, Sparkles } from "lucide-react";
import { site } from "@/config/site";
import { data } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Marquee } from "@/components/magic/marquee";
import { Spotlight } from "@/components/magic/spotlight";
import { BlurFade } from "@/components/magic/blur-fade";
import { ShimmerButton } from "@/components/magic/shimmer-button";
import { PricingTable } from "@/components/pricing-table";

const features = [
  { icon: MonitorPlay, title: "Adaptive streaming", text: "HLS delivers crisp playback on any connection." },
  { icon: Download, title: "Any device", text: "TV, laptop, phone — pick up where you left off." },
  { icon: Sparkles, title: "New every week", text: "Fresh originals and a growing catalog." },
];

export default function Landing() {
  const titles = data.listTitles();
  return (
    <>
      <section className="relative overflow-hidden px-4 py-28 text-center md:py-40">
        <Spotlight />
        <BlurFade className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-5xl font-bold md:text-7xl">Unlimited stories. <span className="text-primary">One home.</span></h1>
          <p className="text-lg text-muted-foreground">{site.description} {site.tagline}</p>
          <div className="flex justify-center gap-3">
            <Link href="/signup"><ShimmerButton>Start watching</ShimmerButton></Link>
            <Button size="lg" variant="outline" asChild><Link href="/browse">Browse catalog</Link></Button>
          </div>
        </BlurFade>
      </section>
      <Marquee className="py-4">
        {titles.map((t) => <div key={t.id} className="relative h-48 w-32 shrink-0 overflow-hidden rounded-lg"><Image src={t.poster} alt={t.name} fill sizes="128px" className="object-cover" /></div>)}
      </Marquee>
      <section className="mx-auto mt-24 grid max-w-6xl gap-6 px-4 md:grid-cols-3">
        {features.map((f, i) => (
          <BlurFade key={f.title} delay={i * 0.1}><Card><CardHeader><f.icon className="size-8 text-primary" /><CardTitle>{f.title}</CardTitle><CardDescription>{f.text}</CardDescription></CardHeader></Card></BlurFade>
        ))}
      </section>
      <section className="mx-auto mt-24 max-w-6xl space-y-8 px-4">
        <h2 className="text-center text-3xl font-bold">Pick your plan</h2>
        <PricingTable />
      </section>
    </>
  );
}
