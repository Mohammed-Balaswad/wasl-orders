# Wasl Orders

An orders dashboard for Wasl, a delivery company in Sanaa. Staff can search orders by customer name, filter by status, sort by date or amount, and open an order to see its items, contact details and delivery timeline. The interface is in Arabic (right to left) and designed for phones first, since most staff use it from a phone.

- Live: https://wasl-orders.vercel.app/
- Code: https://github.com/Mohammed-Balaswad/wasl-orders

This is my submission for the Evan Code front-end task.

## The brief

| Requirement | Status |
|---|---|
| List orders: id, customer, amount, date, status | Done |
| At least 20 sample orders | Done: 22 orders from the provided JSON file, loaded with `fetch` |
| Search by customer name, sort by date or amount | Done |
| Loading message, error message with a retry button, empty-search message | Done |
| Arabic, right to left, works on phone and desktop | Done |
| Deployed on a free host | Done, on Vercel |

## Running it

```bash
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # type check and production build
```

Developed on Node.js 22.

## Project structure

```text
src/
  api/          fetching and validating orders, typed errors
  types/        TypeScript types for the data
  utils/        pure logic: search, sort, filter, formatting, routes (all unit tested)
  hooks/        orders state, debounce, loading phases, hash route, media query
  components/   UI components, each with its CSS file next to it
  index.css     design tokens (colours, type, spacing) and base styles
  App.tsx       owns the list state and switches between list and details
public/data/    the sample orders (orders.json)
vercel.json     security headers and cache rules
```

The components do not fetch, search or sort. They call small functions and hooks that can be tested on their own.

## Technical decisions

- **React and Vite, not Next.js.** The task is one internal page with no login, no server and no need for search engines. Next.js would add server rendering and routing I would not use. Vite builds a static site that deploys anywhere.
- **Loading state is a single value** (`loading`, `error` or `success`) instead of three separate flags that can contradict each other. In-flight requests are cancelled on retry and on unmount, so an old response cannot overwrite a newer one.
- **Data is validated at runtime.** TypeScript types disappear after the build and cannot protect against a bad file. A malformed order is skipped with a console warning rather than breaking the whole page.
- **Search tolerates fast typing on a phone.** "احمد" finds "أحمد" and "فاطمه" finds "فاطمة" (alef variants, taa marbuta, alef maksura and diacritics are normalised).
- **Dates are compared as timestamps, not strings,** and shown in Yemen time (`Asia/Aden`), so the day on screen does not depend on the user's device.
- **Hash routes** (`#/orders/W-1048`) with a small hook instead of a router library. They work on any static host, the back button works, and a link to one order can be shared. Search, filter, sort and scroll position are kept when going back to the list.
- **Plain CSS with variables, no UI library,** and the Alexandria font is self-hosted.
- **Contrast.** The brand green `#5CB338` has a 2.64:1 contrast ratio on white, so it is only used for fills. Green text uses a darker green (`#2F7015`, 6.09:1). Status is shown with an icon and a label, never colour alone.
- **Loading feedback follows duration:** nothing for the first 100 ms, a short message after that, and a skeleton after one second.

## Trying the states

- **Empty search:** type something that matches nobody, for example `زززز`.
- **Error, on the deployed site:** open DevTools, go to Network, choose Offline and reload. Or block the request to `/data/orders.json`.
- **Slow loading, on the deployed site:** choose Slow 3G in the Network tab.
- **In development only** (`npm run dev`): `?error=1` makes the request fail and `?delay=1500` delays it. These are removed from the production build.

## Testing

- 61 unit tests (Vitest): search, sort, filters, formatting, routes, totals, empty-state content and the error paths of the fetch layer. One test runs over the real data file and checks that subtotal plus delivery fee equals the total for every order.
- Manual checks in a browser at 320, 360, 375, 414 and 1280 px (no horizontal scrolling, no console errors), and on my own Android phone.
- Load test with synthetic data in headless Chromium with the CPU slowed 4x, as a rough stand-in for a mid-range phone. Time from changing the sort to the screen updating:

| Orders | Time |
|---|---|
| 200 | about 0.25 s |
| 500 | about 0.5 s |
| 1,000 | about 1 s |
| 5,000 | about 4 s |

These numbers are for comparing sizes, not absolute promises. I did not add pagination: the brief describes dozens of orders a day. If the volume grows, the fix is to render fewer rows at a time ("show more" or windowing). I have not built that.

## Security

`vercel.json` sets a strict Content-Security-Policy (scripts, styles, connections and fonts only from the site itself), blocks framing, and sets cache rules: long caching for fingerprinted assets, and revalidation for the orders file. I checked the headers against the production build: the page works, the console is clean, and a script injected into the page is blocked.

## Beyond the brief

The brief asks for the list, search, sorting and three states. I added a few things because they help the person using it. They use the same layers and add no dependency, server or data source, and each can be removed on its own:

- Status tabs with counts, docked at the bottom on phones.
- An order details page: phone (with a call link), address, items with prices, delivery fee, total and timeline. The data was already in the file but not shown.
- Small cues for touch screens: a chevron on each row, and the last opened order is tinted blue when you return to the list.
- `/` focuses the search box and `Esc` clears it.

## Known limits

- At 320 px wide the second line of each row wraps and the sort bar takes two lines. Nothing breaks.
- On touch tablets of 768 px or wider the table has hover feedback but no chevron.
- No automated UI tests. Navigation was checked with a browser script and by hand.
- Not tested on iOS Safari.

## Tools and how I used AI

Node.js, TypeScript, React, Vite, Vitest, VS Code, Git and GitHub, and Vercel for deployment.

I used Claude (Anthropic) as a coding assistant to move faster. How the work was split:

- **Me:** read the brief, set the scope, chose what to build and what to drop, reviewed the changes before committing them, ran the app on my own phone, and made the design calls. Examples: keeping the details page, picking the font, asking for the chevron and the last-opened highlight, and removing a "copy error details" button that staff could not use.
- **Claude:** proposed options with their trade-offs, wrote most of the code and tests, and ran the measurements and browser checks I asked for. It also helped draft commit messages and pull request descriptions.

I ran all the Git commands myself and opened the pull requests. The history is organised as feature branches merged through pull requests, with Conventional Commit messages.
