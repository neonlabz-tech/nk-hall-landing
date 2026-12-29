# Hero Video Assets

Place your approved silent hero video file here when editing is complete:

- Recommended filename: `hero-hall.mp4` (H.264 / MP4, muted, optimized for web under ~8 MB)
- Optional WebM version: `hero-hall.webm`

Then enable it in `src/content/site-config.ts`:
```ts
media: {
  heroVideoSrc: "/videos/hero-hall.mp4",
  heroPosterSrc: "/images/branding/hero-poster.jpg",
}
```

Until `heroVideoSrc` is set to a real video file, the Hero section automatically displays the high-resolution poster image with full reduced-motion and fallback support.
