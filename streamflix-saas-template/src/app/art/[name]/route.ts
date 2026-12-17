/** Demo artwork: deterministic gradient SVG per name, so the template needs no external image host. Replace with real CDN URLs in production. */
const hue = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const raw = (await params).name.replace(/\.svg$/, "");
  const [seed, kind = "poster"] = raw.split("~");
  const wide = kind === "backdrop";
  const [w, h] = wide ? [1600, 900] : [400, 600];
  const a = hue(seed), b = (a + 70) % 360;
  const label = seed.replace(/[^a-z0-9-]/gi, "").split("-").map((x) => x[0]?.toUpperCase() + x.slice(1)).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${a} 70% 38%)"/><stop offset="1" stop-color="hsl(${b} 60% 12%)"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="${wide ? w * 0.62 : w / 2}" y="${wide ? h / 2 : h * 0.78}" text-anchor="${wide ? "start" : "middle"}" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="${wide ? 72 : 38}" fill="rgba(255,255,255,.85)">${label}</text></svg>`;
  return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=31536000, immutable" } });
}
