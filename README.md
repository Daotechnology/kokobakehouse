# Koko Bakehouse

Landing page for Koko Bakehouse's weekend delivery. Pick items from the menu, then "Order on WhatsApp" opens a chat with the order, delivery fee and total already typed out.

Live: https://kokobakehouse-weekend.vercel.app (also on GitHub Pages: https://daotechnology.github.io/kokobakehouse/)

## Running it

Node 20+.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run format`.

Deploying: `npx vercel deploy --prod` for Vercel, or `npm run deploy` to publish `dist/` to the `gh-pages` branch for GitHub Pages.

The WhatsApp number lives in `.env` as `VITE_WHATSAPP_NUMBER`, in international format without the + (0800 000 0000 → `2348000000000`).

## Structure

```
src/
  components/      Hero, SiteFooter, ui/QuantityStepper
  features/
    menu/          menu data + menu components
    order/         useOrder hook, WhatsApp message, order panel (desktop) and bar (mobile)
    delivery/      delivery info + "how it works"
  lib/             env, formatting helpers
  styles/          tokens.css, global.css
```

## Notes

- React + Vite + TypeScript. No router, data fetching or form libraries since there's one page, no API and no forms.
- Mobile first. On phones the order total sits in a bar at the bottom that expands into the basket; on desktop it's a sticky panel next to the menu.
- Images are WebP in two sizes each, generated with `scripts/optimize-images.mjs`. Only the hero image is loaded eagerly.
- Fonts: Shrikhand for the name, Figtree for everything else (Latin subset only).
- Photos are from Pexels as placeholders. Prices, delivery days, cut-off time, areas and the delivery fee are made up and need confirming with the client (`features/menu/menuItems.ts`, `features/delivery/deliveryInfo.ts`).
- No tests yet because of the time limit. `useOrder` and `buildOrderMessage` would be the first things I'd cover.
