# Project memory

## Product intent & audience

- Product: "MarketMate AI" — an AI marketing platform built after analyzing a user-provided PDF; includes marketing analytics, campaign planning, and AI content generation.
- Audience: small business / solo marketers (business profiles, promo codes, social content for Instagram/Facebook/Twitter/WhatsApp).
- Expectation: high performance, fully functional, production-worthy app — not a static demo.

## Brand personality & voice

- Modern, dramatic, tech-forward; "AI" positioned as a helpful advisor (insight callouts, improvement tips throughout).
- Feature naming leans playful/professional ("MarketMate AI").

## Visual design & UX direction

- Color system: deep dark base (slate-950) with teal/cyan accents; emerald used for secondary/success tones. Glow effects on borders and key elements.
- Typography/headline: typewriter animation on landing hero.
- Landing hero: rotating 3D wireframe cube, floating metric cards, animated particle dots.
- App shell: sidebar navigation to 7 sections — Dashboard, Business Profile, AI Content Generator, Campaign Planner, Customer Segments, Analytics, Promotional Offers.
- Motion: entrance animations on section load; 3D card tilt on hover.
- Data viz: animated SVG donut chart (segments), bar charts, line chart, platform breakdown bars, top-posts table, KPI cards.
- Interactive patterns: live completeness bar on profile form, one-click copy for content/promo codes, status badges, create/delete flows for campaigns and promos, audience tags and goal selectors.

## Decisions, constraints & rationale

- Stack: Vite + React with Tailwind, lucide-react icons, JSX, `@/` path alias (see `.bolt/prompt` for standing instructions).
- Build is clean with no errors.
- Performance and visual polish treated as co-equal requirements.

## Open questions & assumptions

- PDF contents were inferred into a marketing-platform feature set; exact alignment with the source document is unverified.
- Backend/persistence absent — data appears client-side only; unclear if real backend is desired.
- Actual 3D library choice (CSS 3D vs. three.js) and performance on low-end devices not confirmed.
- Responsive behavior of the 3D hero and charts across breakpoints not yet validated.