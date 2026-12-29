# V7 — Interactive engineering work and quote navigation

Base: deployed V6 `72df0642c19812d1c076f6724c30c9a50d7843ed`. Isolated candidate branch `design/gallery-quote-v7`; no deployment or changes to the separate job portfolio.

## Design
- Studio visual system retained. Navigation leads directly to Services, Work, Process, and Request a quote.
- Three real case cards stretch on pointer/focus; explicit focus/pin and Escape controls, mobile tap, original content and links remain accessible, no autoplay.
- Nine software names indicate tool experience, not partnerships or guaranteed commercial licences. Slow marquee has pause, focus/hover/offscreen pause, reduced-motion and no-JS static presentation.
- Two illustrative workshop/measurement photographs accurately credited; neither represents company staff, facilities, nor client projects.
- Original headset and checklist vector icons clarify how to initiate a project. Direct quote opens an email draft to existing public contact; optional existing brief is preserved. No new form, data collection, storage, automatic sending, backend, payment or fixed rate. Seven existing goals and product lifecycle unchanged.

## Image provenance
- Worker measures material in a workshop, Nenad Stojković / Shixart1985, [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Worker_measures_material_in_a_workshop.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 960px resized preview; visible attribution and context caption.
- Messschieber misst Rohrinnendurchmesser, Rhetos, [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Messschieber_misst_Rohrinnendurchmesser.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). 960px resized preview; visible credit and context caption.

## Design references
Retains prior Hallmark Studio, UI UX Pro Max and Unslop-guided direction. React Bits and public 21st.dev references (hover-expand gallery and controlled marquee) served as interaction inspiration; original CSS/JS, no component source copied, no new packages or proprietary assets. No formal upstream lint or automated score claimed.
- https://docs.21st.dev/%40kedhareswer/components/hover-expand-gallery
- https://dev.21st.dev/%40educalvolpz/components/hover-expand
- https://dev.21st.dev/%40ddoemonn/components/logo-marquee
- https://preview.21st.dev/%40kevingirelli/components/marquee

## Review evidence
Local headless browser checks on 1440, 1280, 1024, 768, 390 and 320 px: passed; all 10 images loaded at each width, no horizontal overflow or browser errors. Initial 320px overflow corrected through explicit single-column grid. Verified pointer/focus/pin/Escape, mobile tap, pause/play, reduced motion, no JS fallback, direct mailto recipient and decoded subject/body, previous brief copy/download/encoded mailto, goal selector and product development flows. Synthetic email intent only; no message sent. No live deployment as part of this candidate. Local review screenshots and machine-readable QA are in separate review directory.
