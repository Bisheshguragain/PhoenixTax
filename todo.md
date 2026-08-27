# Next.js Migration Checklist

- [x] Audit existing routes, shared components, assets, metadata, and form integration.
- [x] Set up the Next.js App Router structure and compatible build configuration.
- [x] Migrate global styles, layout, navigation, footer, and client-side interactive components.
- [x] Migrate all core pages, service pages, dynamic location pages, and Romanian Contabil pages.
- [x] Rebuild metadata, canonical URLs, JSON-LD schema, sitemap, robots rules, and redirects for Next.js.
- [x] Reconnect EmailJS using a public environment variable and preserve form validation.
- [x] Run production builds and test key desktop and mobile routes.
- [x] Save a checkpoint and provide Vercel deployment instructions.

## Next.js Image Optimisation

- [x] Inventory standard image tags and remote image hosts.
- [x] Configure Next.js remote image patterns and replace all standard image tags.
- [x] Verify production build and key desktop/mobile routes.

## Minimum Text Size

- [x] Identify every user-visible font declaration below 12px.
- [x] Raise all user-visible text to at least 12px and retain compact layout spacing.
- [x] Verify desktop and mobile readability after the typography update.

## Footer Logo Blend

- [x] Blend the footer logo background into the dark footer and verify contrast on desktop and mobile.

Verified: the logo's black background now blends into the dark navy footer on desktop and mobile, while the red and gold mark remains legible.

## Footer Logo Asset Correction

- [x] Create a footer-specific transparent or dark-navy-compatible logo asset.
- [x] Apply the asset and verify that no black logo rectangle remains on desktop or mobile.

Verified: the footer now uses a navy-matched logo asset; no black image rectangle is visible at desktop or mobile widths.

## Knowledge Hub and FAQ SEO

- [x] Define Knowledge hub categories, routes, article cards and SEO keyword map.
- [x] Write at least 10 FAQs each for Companies House, HMRC, PAYE, CIS, Corporation Tax and Pensions.
- [x] Build the Knowledge hub, individual topic pages, accordions and schema markup.
- [x] Add metadata, canonical URLs, sitemap entries and internal links for all Knowledge pages.
- [x] Verify page content, mobile layout, structured data and production build.

## Mobile Navigation Fix

- [x] Diagnose why the mobile menu trigger or menu links are not clickable.
- [x] Fix mobile tap targets, overlay stacking and navigation behaviour, then verify on a phone viewport.

## FAQ Low-Hanging Keyword Optimisation

- [x] Map long-tail, low-hanging keyword themes for every FAQ topic.
- [x] Rewrite FAQ questions and supporting copy with natural high-intent search phrasing.
- [x] Validate keyword coverage without keyword stuffing or misleading claims.

Knowledge visual check: `/knowledge` and `/knowledge/hmrc/cis` stack cleanly at 375px, retain readable FAQ accordions and expose their article cards, source link and related-topic navigation.

## Knowledge Hub Typography

- [x] Apply the footer body typography consistently to Knowledge articles, FAQ questions and answers.
- [x] Verify mobile and desktop readability after the typography update.

## Knowledge Hub Expansion

- [x] Convert the Knowledge category cards to an equal-height four-column desktop block layout.
- [x] Research and write 10 long-tail FAQs each for VAT, Self Assessment and Making Tax Digital.
- [x] Add the new topic routes, metadata, FAQ schema, internal links and sitemap entries.
- [x] Verify all Knowledge pages on desktop and mobile, then run a production build.

Desktop verification: the hub now uses equal-height four-column category blocks, with nine live topic cards. The new VAT resource renders article cards, ten long-tail FAQ headings, related guides, official source link and CTA without layout issues.

Mobile verification: Self Assessment and Making Tax Digital pages stack correctly at 375px, with readable Inter body text, accessible FAQ blocks, source links and related-topic navigation.

Technical SEO verification: all three new pages render unique title tags, canonical URLs and `FAQPage` schema; each is present in the generated sitemap.

## Mobile Menu Interaction — Current Build

- [x] Reproduce the unclickable hamburger or menu link behaviour on a phone viewport.
- [x] Remove any blocking layer or event conflict and verify menu open, close and navigation actions.
- [x] Generate the static deployment output expected by Manus hosting and verify the published build artefact exists.

Mobile menu finding: the previous slide-in transformation briefly left the menu links outside the viewport after the menu became interactive. The mobile overlay now fades in at its final position, so links accept touch input immediately. The static build now generates a verified `dist/` directory for hosting.

Verification: a real mobile touchscreen test opened the hamburger menu, tapped the Services link immediately, navigated to `/services/` and closed the overlay. A clean `pnpm build` generated the deployment-ready `dist/` directory, including home, legacy city pages, robots and sitemap files.

## Knowledge Heading Emphasis

- [x] Make Knowledge category titles, requested section headings and practical-guide titles clearly bold.
- [x] Verify heading weight and readability on desktop and mobile.

Verification: category titles, the “Long-tail answers” heading, the “Start with a question” heading and practical-guide titles are now visibly bold while maintaining readable spacing.

## Combined Self Assessment and MTD Resource

- [x] Merge Making Tax Digital article content and FAQs into the Self Assessment resource with clearly separated sections.
- [x] Update hub cards, footer links, metadata, internal links and sitemap to prevent duplicate MTD content.
- [x] Verify combined FAQ schema, desktop/mobile layout and static deployment build.

## Companies House Long-Form Guides

- [x] Research official Companies House and HMRC sources for confirmation statements, company accounts and statutory records.
- [x] Write three fact-checked guide articles of at least 1,500 words each with official references.
- [x] Build article routes, metadata, schema, guide listings and internal links from the Knowledge hub and Companies House page.
- [x] Verify article word counts, on-page SEO, references, responsive layout and static deployment build.

Verification so far: all three guides exceed 1,500 words. The Knowledge hub displays their listing before the How to Use This Hub CTA, and the confirmation statement guide renders its dedicated article hero, breadcrumb and long-form page structure.

Final verification: the articles measure 1,583, 1,508 and 1,506 words. The rendered guide title, canonical URL, BlogPosting schema and official GOV.UK source links are present. The final static build completed and generated the deployment-ready `dist/` directory.

## Mobile Menu — Static Deployment Repair

- [x] Inspect the generated static `dist/` build and confirm it contains native mobile menu markup and browser scripts.
- [x] Replace the mobile menu with a native HTML details implementation that has no JavaScript overlay timing or pointer-event dependency.
- [x] Verify hamburger opening, close action and navigation links through a static-server mobile touch test.

Verification in progress: the phone viewport now exposes a native HTML menu trigger with no competing overlay element. The menu does not depend on JavaScript hydration to open or expose its links.

Static verification: the exported site was served from `dist/` and tested at a 375px touch viewport. The native hamburger opened and closed successfully, then navigated through the Services link to `/services/`.

## Long-Form Guide Readability Redesign

- [x] Expand article body layouts to the wider homepage content width.
- [x] Convert guide section paragraphs into concise, scannable bullet-point content.
- [x] Verify wide desktop layout and mobile readability for all guide articles.

Desktop verification: the guide now uses the homepage-width container, displays its content in two wide section cards per row, and presents every explanatory paragraph as a separate checklist-style bullet for faster scanning.

Mobile verification: the guide hero, breadcrumb and stacked article cards remain readable at 375px with the native menu trigger unobstructed.

## All-Topic In-Depth Practical Guides

- [x] Define full guide coverage for HMRC, PAYE, CIS, Corporation Tax, Pensions, VAT, Self Assessment and Making Tax Digital.
- [x] Research and document official sources for every new guide topic.
- [x] Write linked in-depth guide articles with accurate content and official further-reading references.
- [x] Add all guide cards to the Knowledge hub and each relevant FAQ topic page.
- [x] Add article metadata, schema, sitemap entries and internal links.
- [x] Verify desktop/mobile presentation, route coverage and the static deployment build.

## All-Topic Guide SEO Completion

- [x] Audit every guide for unique title, meta description, canonical URL, article schema and keyword-focused introductory copy.
- [x] Add complete guide URL coverage to the XML sitemap and strengthen topic-to-guide internal links.
- [x] Validate generated static HTML for indexability, structured data and linked guide journeys.

Final Knowledge verification: 27 guide pages are present in both the generated static export and XML sitemap. Representative HMRC and Making Tax Digital guides each contain a canonical URL, BlogPosting and BreadcrumbList schema, source links, topic links and index/follow metadata. Desktop and 375px mobile checks confirmed that the central guide directory, combined Self Assessment/MTD guide cards and guide layouts remain readable.

## Knowledge-to-Service Links

- [x] Map every Knowledge topic and guide category to the most relevant available Phoenix Tax service page.
- [x] Add contextual service calls to action on each Knowledge topic and guide page.
- [x] Verify all links and static output after the new cross-linking.

Knowledge-to-Service verification: each visible hub topic now has its own contextual service link; every FAQ topic includes a relevant service action panel; and each of the 27 practical guides includes a mapped service panel. Static HTML checks confirmed service destinations for HMRC, PAYE, VAT and Making Tax Digital guides. Desktop and 375px mobile checks confirmed the cards and panels remain readable and tappable.

## Site-Wide Metadata SEO Audit

- [x] Inventory titles, meta descriptions, canonical URLs and primary keyword intent across all exported indexable pages.
- [x] Improve weak, generic, duplicated or length-risk metadata while retaining accurate local and service intent.
- [x] Validate the final static HTML metadata, sitemap routes and canonical consistency.

Metadata SEO verification: the canonical-aware audit reviewed 139 indexable static pages. It found no missing titles, descriptions or canonical URLs; no duplicate canonical-page titles or descriptions; no title or description length risks; and no canonical mismatches. Intentional legacy city aliases point their canonical tag to the established dashed public URL, so they are not treated as duplicate search pages.

## Production Responsiveness and SEO Verification

- [x] Confirm the deployed public domains, static Next.js export and production-page delivery.
- [x] Test representative homepage, service, city, Romanian, Knowledge and contact journeys at desktop, tablet and mobile widths.
- [x] Recheck production robots, sitemap, canonicals, metadata, schema and crawl directives.
- [x] Revalidate the final static export and document the outstanding public deployment action.

Deployment verification: the project is a Next.js 16 App Router static-export site (`output: "export"`, trailing slashes enabled) and its generated export correctly serves Knowledge and legacy city routes. Desktop, tablet and mobile checks passed on representative current routes. The current custom domain is not serving the latest static HTML for subroutes, despite a current sitemap; it needs the latest export published or redeployed. A Vercel deployment can use `pnpm build` and Next.js will generate its deployable static `out/` directory; no runtime server is required.

## Form and EmailJS Verification

- [x] Inspect all current form instances, validation rules, consent fields and EmailJS submission configuration.
- [x] Test client-side validation, accessibility and consent gating without submitting a live email.
- [x] Confirm required production environment settings and document the outstanding live-send test requirement.

Form verification: both the homepage/shared enquiry form and contact-page form use EmailJS service `service_s79ig28` with template `template_yxezmhs`, validate UK telephone numbers and email addresses, and block submission until both Privacy Policy and Terms consent are checked. The incorrect `/terms-of-business` links were corrected to `/terms` and verified in the static export. `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` is not available in the current build environment, so EmailJS will not send a direct email until this public key is configured in the deployment environment. No live test enquiry was sent.

## GitHub and Vercel Handoff

- [ ] Confirm local Git state, repository access and the target GitHub repository configuration.
- [ ] Prepare the latest verified Next.js commit and set the GitHub remote.
- [ ] Push the project to `Bisheshguragain/PhoenixTax` and provide Vercel deployment settings.

### Push-protection remediation

- [ ] Export the current verified project without the historical `.project-config.json` secret-bearing metadata.
- [ ] Scan the clean export for credentials before creating its first public Git history.
- [ ] Push the clean history to `Bisheshguragain/PhoenixTax` and confirm the repository branch.
