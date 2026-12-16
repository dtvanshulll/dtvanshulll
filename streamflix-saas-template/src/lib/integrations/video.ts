/** CENTRAL: resolves a playable HLS URL for a title. Swap for Mux signed URLs in production. */
import { env } from "@/config/env";
import type { Title } from "../types";

export function playbackUrl(title: Title): string {
  void title;
  // TODO(prod): look up VideoAsset.playbackId and return a signed https://stream.mux.com/{id}.m3u8?token=...
  return env.NEXT_PUBLIC_DEMO_HLS;
}
