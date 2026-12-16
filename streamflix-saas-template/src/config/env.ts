/** CENTRAL: the only place process.env is parsed. Import `env` elsewhere. */
import { z } from "zod";

const schema = z.object({
  DATA_PROVIDER: z.enum(["demo", "prisma"]).default("demo"),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_PRICE_STANDARD: z.string().optional(),
  STRIPE_PRICE_PREMIUM: z.string().optional(),
  NEXT_PUBLIC_DEMO_HLS: z.string().url().default("https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

export const env = schema.parse(process.env);
export const stripeEnabled = Boolean(env.STRIPE_SECRET_KEY);
