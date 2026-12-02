# Portfolio vNext Plan

> Status: Phase 0–3 implemented on 2026-11-30; Phase 0–2 baseline: `a21844c`.

## Current state

My Portfolio is a React 19 / Vite site with a responsive 2D portfolio and a React Three Fiber Pokémon Center experience. `src/data/public_resume_data.json` is the checked-in public-safe resume fact source. `src/data/portfolioData.js` adapts those facts for the existing 2D and 3D components, including project media previews and career-terminal data. GitHub Pages deployment, base-path asset handling, SEO entry points, and the public/private resume sanitisation workflow remain in place.

## Current problems identified during re-baseline

- The public identity inherited `basics.label` and `basics.summary`, which primarily advertised Full Stack Engineer / Technical Product Manager / Developer work.
- Experience selection used a brittle company whitelist and did not include United Fortune Financial; it also presented Deeproot as a primary portfolio role.
- The old handoff described the old experience list and university projects as the intended long-term hierarchy.
- Resume facts, portfolio visibility/order, portfolio wording and media metadata were too tightly coupled in one adapter.
- Project presentation still relies on exact source names for the existing three-card media mapping; stable-ID migration is now prepared but not yet complete.

## vNext positioning

Primary: **IT Support & Technical Specialist**

Supporting areas: **Web Systems · Cloud · Networking · Development**

The portfolio is a recruiter-facing technical evidence platform for IT Support, Desktop Support, Technical Support, ICT Support, Service Desk and junior technical operations roles. Development remains a practical troubleshooting and implementation differentiator. No AI Engineer positioning is intended.

## Scope and phases

### Phase 0 — Re-baseline (complete)

Inspected the implementation, data flow, public assets, SEO files, deployment configuration, recent commits and handoff assumptions. Established this document as the authoritative plan for the vNext upgrade.

### Phase 1 — Career alignment (complete)

- Added portfolio-owned profile positioning in `src/data/portfolio/profile.js`.
- Added stable, explicit experience configuration in `src/data/portfolio/experience.js`.
- Reordered the primary experience story to United Fortune, China Telecom, 28 Tattoo Studio, FABC Accounting and HD Education.
- Added concise recruiter-oriented experience narratives without deleting Deeproot from resume source data.
- Added portfolio capabilities and education models, with a restrained About-section presentation.
- Updated hero copy and static SEO identity to IT Support / Technical Support positioning.

### Phase 2 — Case Study system (complete)

Added `src/data/portfolio/caseStudies.js` with four stable-ID case studies covering 28 Tattoo Studio, United Fortune Financial, FABC Accounting and My Portfolio. Each case study separates context, problem, role, actions, tools, structured results, evidence and capability links. Added `src/data/portfolio/projectArchive.js` and an Earlier Technical Projects section that keeps the existing Food Map, VR Architectural Interaction Prototype and The Centenarian media/cards accessible.

The existing 3D markers continue to use the earlier technical projects (Option A) for compatibility. The 3D scene and marker contract were not redesigned.

### Phase 3 — 2D UX refresh (complete — 2026-11-30)

Completed W1–W5: recruiter-facing experience tags and data-source reuse, Hero/navigation and mobile header fixes, monospace readability improvements, accessible Case Study dialogs, Earlier Projects preview improvements, static SEO synchronization and handoff documentation. The Pokémon visual identity and full-site monospace typography were preserved.

### Phase 4 — 3D evolution and performance (deferred)

Keep the Pokémon Center, project markers, joystick and Career terminal. Later map case studies to 3D interactions and consider lazy-loading the Three.js experience after a user chooses 3D mode. The current task intentionally does not redesign or rewrite the 3D architecture.

### Phase 5 — Recruiter analytics, SEO and accessibility (deferred)

Review event tracking, structured data, accessibility, performance budgets and recruiter conversion signals. Existing robots, sitemap and Search Console verification must remain intact.

## Data ownership decisions

The public resume JSON owns sanitized resume facts: education, work history, general skills and source links. Portfolio data owns presentation decisions: profile positioning, visibility, ordering, stable portfolio IDs, concise narratives, featured work and media previews. The adapter remains the compatibility boundary for the current UI and 3D scene.

## Constraints and risks

- Do not expose private resume fields or make deployment depend on the private Digital Resume repository.
- Existing legacy project media mapping still uses exact source project names inside the resume adapter; this is isolated technical debt for a future cleanup and is not used by the new Case Study functionality.
- The Three.js vendor chunk remains large; this is a known warning, not a Phase 1 blocker.
- External YouTube/GitHub media remains dependent on network availability.

## Next recommended task

Review the uncommitted W1–W5 changes and decide whether to create the second-step commit. Before deployment, add only verified sanitized Case Study media, complete public-release privacy review and obtain deployment approval. Later work can address 3D lazy loading and remaining 3D defects.
