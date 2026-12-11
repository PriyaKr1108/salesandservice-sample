# Sales & Service Tire & Suspension website

## Direction
- Replace the travel demo with a complete Detroit auto, tire, and truck repair website.
- Keep the current editorial structure, warm sand and olive palette, serif headings, mega-menu, search, mobile drawer, cards, and alternating image sections. Add subtle industrial details rather than changing themes.
- Use short, useful copy. Keep every image-led hero near half the current homepage height, with consistent proportions across the site.
- Create two dimensional logo concepts in the existing olive, cream, and dark-brown palette; use the strongest concept while the user chooses.

## Pages and user flows
- Home: compact rotating workshop hero, service finder, booking and call actions, verified proof, core services, local shop story, fleet/roadside/membership links, reviews source, recent guides, contact strip.
- Services: overview plus dedicated pages for tires, truck and commercial tires, suspension and struts, wheel alignment, brakes, tire repair, and auto repair.
- Additional pages: Fleet, Roadside Assistance, Membership, About, Reviews, Contact, Blog, and Book Appointment.
- Blog: one pillar guide and nine non-overlapping cluster articles. Each post gets three contextual internal links and three to five relevant authoritative citations, with a visible Sources list.
- Search: find services and guides from the header; appointment requests remain easy to reach from every page. Final form delivery follows the user's pending booking choice.

## Content and imagery
- Map one primary keyword to each service page from the supplied workbook; use natural near-me and Detroit modifiers without keyword lists or repeated filler.
- Keep hero H1s at or below 60 characters and pair them with a useful, specific subheading.
- Use only auto repair, tire, alignment, suspension, brake, truck, and workshop photography. No visible faces in hero imagery and no travel assets.
- Use verified public business details: address, phone, weekday hours, family ownership, 50+ years, and 24-hour semi-truck tire road service. No invented testimonials, prices, certifications, discounts, or guarantees.

## SEO and accessibility
- Add route-specific titles, descriptions, canonicals, Open Graph metadata, breadcrumbs, and appropriate Service/BlogPosting/FAQ JSON-LD.
- Add consistent AutoRepair business schema with geo, map, social profile, and opening hours; add a sitemap and preserve crawler access.
- Maintain semantic headings, keyboard-friendly controls, visible focus, reduced-motion support, descriptive alt text, responsive layouts, and 44px touch targets.

## Verification
- Add tests for heading length, keyword ownership, blog internal-link/citation limits, and business details.
- Run the tests, inspect the build log, and exercise search, service navigation, article links, phone/directions actions, and appointment flow in Chromium at desktop and mobile sizes.
- Publish-ready note: final search indexing and rank performance cannot be guaranteed or measured inside the preview.

## Technical approach
- Keep React, Vite, Tailwind, React Router, Framer Motion, and the existing token-based design system.
- Centralize business, services, and editorial content in typed data files; use shared page heroes, FAQ, CTA, card, and metadata components.
- Generate optimized local image assets and a matching favicon; remove obsolete travel routes and content from the application.
