# Koko Bakehouse

A one-page site for Koko Bakehouse's weekend home delivery. Customers pick from four items, see a running total, and tap **Order on WhatsApp**. WhatsApp then opens with the order already written out.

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

## Folder structure

```
src/
  components/
    Hero.tsx                  name, "Weekend delivery now open", intro
    ui/QuantityStepper.tsx    the − / + control
  features/
    menu/                     menu data, types, list and row components
    order/                    order state (useOrder), WhatsApp message builder, sticky order bar
  lib/                        env, naira and phone formatting
  styles/                     tokens.css (design tokens), global.css
```

## Decisions and shortcuts

- **React + Vite + TypeScript, and nothing else heavy.** There are no routes, server data or forms, so there's no router, data-fetching or form library. The JS bundle is about 72 kB gzipped, most of it React itself.
- **Quantities on the page, not in the chat.** The brief asked for an order button with a pre-filled message. Letting customers pick quantities first means the bakery gets an itemised order with a total instead of "Hi, what do you have?" If nothing is picked, the button still works and sends a general enquiry.
- **Phone first.** The order bar sticks to the bottom of the screen, so the button is always one tap away. Tap targets are at least 44px. From 960px wide, the page splits into the sign on the left and the menu on the right.
- **One display font.** Shrikhand gives the name a painted shop-sign look. Only its Latin subset is loaded (16 kB, `font-display: swap`). Everything else uses the system font, so nothing else needs downloading.
- **No food photos.** Stock or placeholder photos would show food that isn't Koko's and slow the page down. The layout has room for real photos once the bakery supplies them.
- **Copy and prices are placeholders.** Items, descriptions and naira prices are realistic but invented, and need confirming with the client.
- No tests, given the two-hour budget. The order maths and the message builder are pure functions in `features/order` and would be the first things to test.

## Lighthouse (mobile, production build)

Performance 100, Accessibility 100, Best Practices 100, SEO 100.
