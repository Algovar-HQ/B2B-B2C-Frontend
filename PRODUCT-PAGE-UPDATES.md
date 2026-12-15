# Product page updates (temporary, deleted when every step is done)

One step at a time. After each step: check it, commit or revert it, then say whether to go on.
Steps marked **(ask)** need the owner's decision before the work starts.

## Layout and buying flow

- [x] 1. Phones: supplier box after the order panel instead of before the title
- [x] 2. Tablets (`md`): order panel under the overview in the right column, no gap below the gallery
- [x] 3. Tablets (`md`): gallery column sticky from `lg` only (the header is not sticky below `lg`)
- [x] 4. Section tabs: titles no longer hidden under the header; the tab row stays in view while scrolling
- [x] 5. Phones and tablets: bottom bar with Chat, Request a quote and Add to cart

## Consistency, design system, accessibility

- [ ] 6. Heading order: no `h3` directly after the `h1`
- [ ] 7. Text sizes and colors through `Text` / `Title` props instead of `className` (price, offer, sale)
- [ ] 8. Company profile button uses the `deep` variant; one shared class for the outlined pills
- [ ] 9. Certificates: neutral check icon instead of green
- [ ] 10. Options: no jump when a text option is chosen; picture options show their name on hover
- [ ] 11. `ProductCard` gets a `plain` look for the product rows (no child-selector overrides)
- [ ] 12. More products from this supplier: a scrolling row instead of 7 narrow columns
- [ ] 13. Touch targets: 44px clickable area around the small round buttons
- [ ] 14. Misleading elements: "Ask the supplier", "View details", the info icon of "At a glance"
- [ ] 15. Coupon line: visible hover state
- [ ] 16. Supplier box: country name instead of its code

## Polish

- [ ] 17. **(ask)** Remove repeated content: customization shown three times, "At a glance"
- [ ] 18. Breadcrumb ends with the product; no negative margin
- [ ] 19. Units: correct plurals and units in the quantity texts
- [ ] 20. Missing values say "Not available" instead of "undefined"; clean related searches
- [ ] 21. Loading skeleton matches the page
- [ ] 22. Out-of-stock badge near the price; options and quantity disabled
- [ ] 23. **(ask)** Three columns from `xl` instead of `lg`

## New features (optional)

- [ ] 24. Delivery country in the Shipping block
- [ ] 25. Section tabs show counts, such as "Reviews (12)"
- [ ] 26. Zoom on the main image
- [ ] 27. Highlight the price tier of the chosen quantity
- [ ] 28. Lead time near the quantity
- [ ] 29. Share / copy link button on the image
- [ ] 30. Recently viewed row at the end of the page
