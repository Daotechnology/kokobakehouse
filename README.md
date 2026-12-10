# Koko Bakehouse

A one-page site for Koko Bakehouse's weekend home delivery. Customers see the delivery details, browse the menu, add items with + and −, and tap **Order on WhatsApp**. WhatsApp then opens with the order already written out: items, delivery fee, total, and spaces for delivery day and address.

## Setup

Needs Node 20 or later.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script            | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server with hot reload          |
| `npm run build`   | Type-checks, then builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint`    | ESLint (strict TypeScript rules)    |
| `npm run format`  | Prettier                            |

### WhatsApp number

`VITE_WHATSAPP_NUMBER` is set in `.env`. It must be in international format with digits only: the placeholder 0800 000 0000 becomes `2348000000000`. If it is missing or malformed, the page stops on load with an error that says how to fix it. Override it locally in `.env.local`, or set it in your host's environment variables.

### Photos

The WebP files in `public/images` are generated from full-size photos by `node scripts/optimize-images.mjs <folder>`. The script crops each photo and writes two sizes. To swap in the bakery's own photos, name them like the existing ones (`hero.jpg`, `meat-pie.jpg`, ...) and run the script again.

## Folder structure

```
src/
  components/
    Hero.tsx                  name, "Weekend delivery now open", delivery facts, hero photo
    SiteFooter.tsx
    ui/QuantityStepper.tsx    the − / + control
  features/
    delivery/                 delivery facts and "How weekend delivery works"
    menu/                     menu data and types; featured item, menu rows, photo with count badge
    order/                    order state (useOrder), WhatsApp message builder,
                              order summary, desktop order panel, phone order bar
  lib/                        env, naira and phone formatting
  styles/                     tokens.css (design tokens), global.css
```

## Decisions and shortcuts

- **React + Vite + TypeScript, and nothing else heavy.** There are no routes, server data or forms, so there's no router, data-fetching or form library.
- **Quantities on the page, not in the chat.** Customers pick quantities before ordering, so the bakery gets an itemised order with a total. If nothing is picked, the button still opens WhatsApp with a general enquiry.
- **The first screen is a shopfront.** A photo of the food fills the screen, a yellow sign with a scalloped awning edge hangs from the top, and the delivery facts sit on a dark baseboard. On load the sign drops into place and the photo settles; that is the only ambient motion, and it is switched off for reduced-motion users. Phones get a tall crop of the photo, wider screens a wide one.
- **Layout built around ordering.** On desktop, the menu and a sticky "Your order" panel sit side by side, so the basket never covers the menu. On phones the menu is one column, and a bar at the bottom shows the running total and expands into the full basket.
- **A menu with hierarchy, not a card grid.** The party pack is featured large; the other items are photo rows, like a printed menu. A count badge on each photo shows what is in the order.
- **Fast on mobile data.** Photos are WebP, served at 400 or 800px wide depending on the screen, and below-the-fold images load lazily. The hero photo is preloaded. Two fonts are loaded, Latin subset only: Shrikhand for the name and Figtree for text.
- **Placeholder content.** Photos are free-licence stock from Pexels, standing in until the bakery supplies its own. Prices, delivery days, hours, areas, the delivery fee and the order cut-off are realistic but invented, and need confirming with the client. They live in `features/menu/menuItems.ts` and `features/delivery/deliveryInfo.ts`.
- No tests, given the two-hour budget. The order maths and the message builder are pure functions in `features/order` and would be the first things to test.

## Lighthouse (mobile, production build, run locally)

Performance 100, Accessibility 100, Best Practices 100, SEO 100.
