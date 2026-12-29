# Agro Connects website

The finished website is the `site` folder. It is plain HTML, CSS and JavaScript, so any web host can serve it. Nothing is loaded from other websites.

## See it on this computer

    python3 -m http.server 4321 --bind 127.0.0.1 --directory site

Then open http://localhost:4321

## Change it

- `src/data.mjs` holds the phone, email, address, store links, prices, lots, machines, hubs and districts
- `src/schemes.mjs` holds the government schemes and their status
- `src/pages/` has one file for each page

Build it again with `node build.mjs`. This needs Node and nothing else.

## Check it

`node tools/check.mjs` tests links, four screen sizes, contrast, keyboard use, every form and every sum. It needs Chrome and `npm install --no-save playwright-core`.

`tools/assets.mjs` prepares the photographs. It needs extra tools that are not in this repository, and is only used when a photograph changes.

## Before it goes public

- Fill in the phone, email and address in `src/data.mjs`. Until then the site says "To be announced".
- Prices, lots, machine hours, the 3% commission, the ₹0.60 pickup and the ₹1 delivery are samples. Confirm or replace them.
- Forms make a slip on the screen. They do not send anything yet.
- Check the schemes again. "Checked" marks remove themselves 90 days after 27 December 2026. When you check again, change `CHECKED` in `src/data.mjs` and the dates written on the schemes page.
- Add the store links in `src/data.mjs`, with the official store badges, on the day the app is released.
- Replace the stock photographs with members' own, with their consent. Credits are in `photos/CREDITS.md`.
