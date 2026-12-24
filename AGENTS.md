# Notes for agents

Read `PLAN.md` first for what is done and what remains.

## Layout
- `src/data/content.ts`: all copy, packages, rates, media references, reviews.
- `src/data/credits.json`: attribution for stock media, shown in the footer. Licences require it; keep it in step with the files used.
- `src/lib/quote.tsx`: quote state (React context), total, WhatsApp message.
- `src/sections/`: page sections in order. `src/components/`: shared pieces.
- `src/index.css`: theme tokens and shared classes (`glass`, `glass-deep`, `btn`, `pill`, `field`).
- `public/__forms.html`: static form definition that Netlify detects.
- `public/media/eastway/`: owner's originals (`IMG-*.jpg`) and crops. Never alter or delete the originals.
- `brand/`: the supplied animated logo page.

## Decisions
- The supplied zip had no packages, prices, reviews or videos. Packages and rates are drafts behind `RATES_ARE_DRAFT`. Never invent reviews.
- Total is rate x days x guests. Children count at the full rate and add-ons are not priced; the page says both are confirmed in the reply.
- Choosing a style switches to the first package of that style, because each rate belongs to a package.
- Form field names in `QuoteConsole.tsx` must match `public/__forms.html`, and submissions post to `/__forms.html`.
- Each background video has `name.mp4`, `name-sm.mp4` (phones) and `name.webp` (poster). Only the poster loads for reduced motion, data saver or slow networks.
- Mixkit clips vary by licence. Use only "Free License" ones, not "Restricted" (personal use only).
