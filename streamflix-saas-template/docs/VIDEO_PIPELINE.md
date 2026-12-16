# Video Pipeline

1. **Upload** (admin) → direct-to-storage (Mux direct upload / S3 presigned).
2. **Transcode** → provider produces HLS ladder (240p–2160p) + thumbnails.
3. **Webhook** → marks `VideoAsset.ready`, stores `playbackId`, duration.
4. **Playback** → `VideoPlayer` loads `https://stream.mux.com/{playbackId}.m3u8` (or any HLS URL). Use **signed playback tokens** for premium titles (JWT, short TTL) generated server-side after `canWatch`.
5. **DRM (optional)**: Widevine/FairPlay via provider; out of scope for v1.
Demo mode uses a public HLS test stream (`NEXT_PUBLIC_DEMO_HLS`).
