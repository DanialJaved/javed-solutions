# Design V4 — explanatory infographics

Base: published V3 `789f274b4d0a6e593408752603c783986624d540`. Isolated candidate branch `design/infographic-v4`. Owner requested clearer meaningful infographic process, more information graphics only where helpful, and removal of small numbered headings. No new expansive showcase/configurator feature added because those ideas are still undecided.

## Design changes

- Replaced four text-heavy process columns with a five-stage connected workflow: Brief → Scope → Engineering → Review → Delivery. Original vector symbols and arrows show direction and each stage has a concrete output. One coordinated lead and agreed quote/revisions/limitations still explicit. Desktop horizontal and mobile vertical. Actual ordered HTML content remains accessible; illustrative SVG symbols are aria-hidden and no information depends on color.
- Grouped the six existing services under Design & model, Analyse & validate, and Automate & document with original quiet vector symbols and non-sequential capability categories. All previous service descriptions and expandable deliverables remain available. No fabricated metrics, imagery or claims.
- Removed all decorative numbering in headlines, labels, service rows and brief progress text. The actual three-step brief still uses a progress indicator and `aria-current=step`. Existing team language, quote-by-project, proof labels, logo and contact paths preserved. The underlying project-guide.js is byte-for-byte unchanged.
- Static HTML/CSS and inline vector icons only, consistent with documented actual Unslop, UI UX Pro Max and React Bits guidance from V2/V3. No new dependencies, no new animation or external network access, no changes to job portfolio. No auto-deployment.

## Verification

Headless Chrome regression at 1440, 1024, 768, 390 and 320 px: no horizontal overflow/browser errors; all images decoded; goal selection, matched evidence, synthetic private three-step brief, encoded mailto/copy/download interception, validation, previous/reset, mobile and keyboard flow, reduced motion and script-disabled fallback passed again. New checks: ordered five stages, 3 named groups each with two services, no decorative numbered headings, accessible native details open/close, SVG decorative aria-hidden. Full desktop and mobile infographic sections rendered and visually inspected. All existing service details, case links and goal selector unchanged; no real clipboard write, mail client, confidential data or payment activity. V3 live baseline remains untouched pending release decision.