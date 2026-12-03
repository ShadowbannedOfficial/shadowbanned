# Site audit

Shadowbanned was built page by page. The reference set (Balenciaga, Fear of God, Essentials, Off-White, AllSaints, Elwood) is one system: a season, a shop, a product page, a size guide, care, shipping, a lookbook, and a footer that reaches all of it.

Checkout is planned separately via Shopify Buy Button. It is not part of this pass.

## What those sites have that this one did not

**Architecture.** Women/men or a single collection, a lookbook or campaign, a product detail page, size guide, shipping and returns, care, stockists or stores, newsletter, account, search, privacy, and terms. The footer repeats that list. This site had a gate, a home, a six-card shop, an about, a contact form, and a browser bag.

**Navigation.** Nouns, few of them, plus search, account, and bag. This nav was Brief / Supply / Record / Comms / Hold, which described the document costume instead of the shop.

**Homepage.** A campaign image, a short line, a shop link, then the products. This home had the image and the products, and the line was a puzzle.

**Product page.** Several images, enlarge or zoom, size, fit note, composition, care, related pieces, add to bag. This shop was the whole product: one photo, a size menu, and Add, with no detail page and no related pieces.

**Imagery.** Full-bleed campaign, then clean product crops, captions that name the look or the color. This site had the photographs and no place that was just the pictures.

**Type and space.** One text face for UI, a display face for the name of the thing, a lot of empty margin, almost no paragraphs. The document sheet is the house style and stays. The words were doing a second job.

**Motion.** Little of it. Hover states on links and images. No story animation. The redaction bar is the one motion, and it now opens.

**Footer.** Customer care, legal, newsletter, stores, contact. This footer was a handle and an email.

**Trust.** A real shipping policy, a return window, a size chart with numbers, a company line. None of those facts exist here yet, so the pages say so instead of borrowing another brand’s policy.

**SEO.** One title and description per URL, one h1, descriptive alt text, links between the pages. Titles were document nicknames.

## Sitemap

The storefront is one scroll. Product, bag, size, shipping, care, and legal stay separate, the way the reference shops keep a product page and a policy page off the homepage.

| URL | Role |
| --- | --- |
| index.html | Gate |
| home.html | One scroll: campaign, shop, lookbook, about, contact |
| home.html#shop | The six pieces, with search |
| home.html#lookbook | Existing Drop 01 photographs |
| home.html#about | What the label is, and the GmbH line |
| home.html#contact | Mail form, plus stockist inquiries to the same address |
| shop.html, lookbook.html, about.html, contact.html | Old addresses. Each sends the browser to the matching anchor |
| product.html?id= | One piece: photo, enlarge, size, facts, related |
| cart.html | Bag stored in the browser |
| size.html | Fit, and a measurement table waiting on numbers |
| shipping.html | Waiting on terms |
| care.html | Crewneck cloth and wash. Tee wash still empty |
| legal.html | Privacy and terms, waiting on text |

## Priority

**Must-have, done in this pass.** Plain nav and a footer that links the set. Product pages from the pieces already for sale. Lookbook from photographs already shot. Size guide that states the fit and leaves measurements blank. Shipping page that does not invent a policy. Care page limited to the crewneck spec and the tee weight. Legal page with empty privacy and terms. Shop search over the six names. Titles and meta descriptions. Related pieces. Enlarge on the one product photo.

**Should-have, blocked on Brian.** Garment measurements (not published for these pieces). Wash instructions for the 240gsm tee. Crewneck wash is filled. Shipping cost, regions, and time. Return window. Privacy and terms text. Origin story. More than one photograph per piece.

**Later.** Account. Newsletter (no list is connected, so none was faked). A stockist list (none was invented; inquiries go to info@shadowbanned.com). A second collection. Press. Language switcher.

## Placeholders Brian has to fill

- size.html measurement cells
- shipping.html cost, window, regions, returns
- care.html wash and dry
- legal.html privacy and terms
- about: origin, mill, print shop (the public scaffold sentence was removed; the gap is listed here)
