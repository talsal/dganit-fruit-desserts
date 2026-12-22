# Dganit's fruit desserts – project notes

Static Hebrew/RTL site (HTML + CSS + vanilla JS, no build). Live: https://talsal.github.io/dganit-fruit-desserts/
GitHub Pages serves `main` / root, so whatever is pushed to `main` is public within a minute or two.
This repo is public: never add private details, keys or personal data.

## Working with the owner of this repo
- Reply in Hebrew: short, plain language. Start every line with a Hebrew word so it renders right-to-left; avoid tables and lines that open with English.
- After a change, push to `main`, check the live site and say that it is up.

## Content rules (decided in conversation – keep them)
- Use only the first name "דגנית" everywhere. Never the family name.
- Kosher line: "כשרות בד״ץ · חלב ישראל".
- Price: 40 ₪ for every dessert (`SITE.price` in data/desserts.js).
- Coating is described once, under the desserts heading (ציפוי קראנץ׳: chocolate and cocoa butter). Do not repeat it in each dessert's description.
- It is "בישקוט", not "ביסקוויט", in the coffee dessert.
- Raspberry is a mousse with forest fruits inside, not a spread.
- The green dessert is pistachio (mousse + Dubai spread).
- Orders need one week's notice. Pickup: מבוא דוב רוזנשטיין, ירושלים.
- Do not invent dessert names or descriptions; ask when a photo's flavor is unknown.

## Open items
- Peanut dessert card: waiting for a new photo, name and description (the old cut photo was removed on purpose – do not re-add it). The caramel photo stays.
- The flyer (docs/flyer.jpg, not shown on the site) says 35–40 ₪; the site says 40 ₪ until the owner decides.
- Delivery or pickup only?
- The "קצת על דגנית" paragraph is a draft that needs her approval.
- No accessibility statement (הצהרת נגישות) yet.

## Editing and publishing
- Desserts and gallery live in `data/desserts.js`; photos in `images/` (WebP, about 800–1200 px).
- From social-media screenshots, crop to the photo only (no usernames or phone UI).
- After changing css/, js/ or data/, raise the `?v=` number on the links in index.html.
- Google Analytics (`SITE.analyticsId`) loads only after the visitor accepts the notice. Keep the google-site-verification meta tag.
