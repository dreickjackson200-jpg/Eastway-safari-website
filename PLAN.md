# Plan

## Done
1. Dark design system, header, hero with background video.
2. Packages, destinations, gallery and planning guides.
3. Quote console with live estimate, WhatsApp message and Netlify Forms wiring.
4. Bottom estimate bar, poster fallbacks, media credits.

## Remaining
5. **Finish browser checks.** Not yet verified: successful and failed form submission, WhatsApp message text, gallery tabs and lightbox, destination filter, mobile menu, pause button, data-saver fallback, 360px and tablet widths. Look again at the hero, circuit elevation line, contour overlay, select styling and team photo crop, which changed after the last screenshots.
6. **Confirm content with the owner.** Packages, routes, rates, drive times, elevations and guides in `src/data/content.ts` are drafts. Then set `RATES_ARE_DRAFT` to `false`.
7. **Live booking test.** Send one request on the deployed site, confirm it appears in Forms, and set up an email notification.
8. **Real reviews.** Add to the `reviews` array; the section shows itself when it is not empty.
9. **Owner's own videos and photos.** Replace the stock media and update `src/data/credits.json`.
10. **Launch.** Make the project public, and connect a domain if wanted. The `og:image` URL needs to be absolute once the domain is known.
