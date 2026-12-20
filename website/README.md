# FAST-NUCES Peshawar website rebuild with Mahir

An unofficial Astro rebuild of [pwr.nu.edu.pk](https://pwr.nu.edu.pk) with the Mahir on Call voice assistant on every page. Not affiliated with FAST-NUCES. See the [root README](../README.md) for the project.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

The chat widget calls the backend at `PUBLIC_MAHIR_API_URL` (see `.env.example`). Without it, the widget shows an offline notice.

- `src/pages/`: home, About, contact, gallery, and `[...slug].astro` for pages mirrored from the official site
- `src/data/`: navigation, homepage content and mirrored page HTML
- `src/components/chat/`: the Mahir widget, adapted from `../frontend`
