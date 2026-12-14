# Portfolio Design Direction
Status: working design system for the portfolio site
Audience: designers and coding agents working in this repository
Branch: `swiss-v2`
Last updated: 2026-12-11
## 1. Design intent
Build a portfolio that communicates Hakeem Andhika's analytical, technical, and
creative work with Swiss discipline: ordered, typographic, spacious, objective,
reduced, and clear.
The design is not a historical costume. It uses the Swiss method as a practical
web system:
- establish structure before decoration;
- use typography as the primary interface;
- shape empty space as deliberately as content;
- let evidence serve the reader;
- remove anything that does not improve understanding;
- make every page legible and actionable without interpretation.
The work is the subject. The interface should make the work easy to scan first,
then reward a closer read.
## 2. The six core principles
These principles come from the supplied reference, "The Six Core Principles."
### 2.1 Grid systems: structure that sets you free
The grid is the shared baseline for every page, not a suggestion that can be
abandoned when a section becomes difficult. It settles columns, gutters, edges,
and alignment so intentional breaks are visible as decisions.
Rules for this site:
- Every major element must have an explicit column start/span or a documented
  reason to break the grid.
- Use one page-level grid across the header, hero, indexes, project rows, and
  resume content.
- Align section labels, titles, media edges, metadata, and rules to shared
  columns.
- If an element breaks the grid, make the break purposeful: full-bleed media,
  an oversized number, or a contained experiment canvas.
- Preserve semantic document order when responsive layouts stack. Visual
  placement must never be required to understand meaning.
Test: can a reviewer explain where the element sits in the grid and why?
### 2.2 Typography: type as the interface
Typography carries the identity and the hierarchy. Use a neutral, screen-ready
sans-serif and create distinction through scale, weight, measure, alignment, and
line spacing rather than font variety or ornament.
Rules for this site:
- Use one neutral sans family for interface and portfolio content, with a system
  fallback stack.
- Use no more than three weights: 400 regular, 500 medium, and 700 bold.
- Define the type scale once with CSS variables. Use a 1.25 ratio for most steps
  and a 1.333 display step when a statement needs more force.
- Keep body copy at least 1rem with a readable relative line height.
- Keep prose at or below 65ch; do not justify text.
- Use tight leading and negative tracking only for large display text.
- Use positive tracking and uppercase only for short metadata labels.
- Fix text encoding before styling; visible mojibake is a clarity failure.
Test: with imagery and colour removed, can type alone explain hierarchy and the
next action?
### 2.3 White space: the element added by subtracting
Empty space is an active compositional material. It separates levels of
importance, gives a headline confidence, and prevents unrelated information from
competing.
Rules for this site:
- Start each section by deciding what needs room, then place content into that
  structure.
- Use a shared 4px/8px spacing scale; prefer 8px multiples for layout rhythm.
- Give section transitions more space than within-row relationships.
- Keep content out of margins unless it is an intentional full-bleed gesture.
- Do not fill an empty area with a card, icon, gradient, or extra copy merely
  because it feels unused.
- Keep the page background quiet so spacing remains visible.
Test: if a gap is removed, does hierarchy become harder to read? If not, the gap
may be accidental; if yes, keep it and document its purpose.
### 2.4 Objectivity: serve the message, not the ego
Every element must help the visitor understand, decide, or act. The portfolio can
have a strong point of view, but that point of view should appear through
clarity, pacing, and confidence rather than effects that call attention to the
author of the interface.
Rules for this site:
- Show the artifact, role, dates/status, contribution, and outcome before
  extended claims.
- Prefer original work, screenshots, diagrams, and process evidence over
  decorative stock imagery.
- Use animation only when it explains the work or creates one deliberate
  experiment moment.
- Do not use gradients, shadows, glass effects, rounded-card grids, or icon
  decoration unless the content genuinely needs them.
- Do not hide essential project information behind hover, animation, or an
  accordion.
- Challenge every element with: "Does this help the reader understand?"
Test: remove the element temporarily. If comprehension does not decrease, the
element is probably decoration.
### 2.5 Reduction: remove until only the essential remains
Reduction is a working method, not an empty aesthetic. Start with the
information the page needs, then remove anything that does not improve meaning or
usability. Stop when the next removal would cost clarity.
Rules for this site:
- Keep the number of visual treatments small and reusable.
- Use black, paper, quiet rules, and one signal colour; do not add colour to fill
  a quota.
- Prefer dividers and spacing over separate card backgrounds.
- Keep labels concise and remove duplicate headings or actions.
- Do not add a sidebar, icon, animation, or decorative image without a clear
  communication job.
- Preserve necessary content even when it makes a page denser. Reduction is not
  an excuse to hide evidence.
Test: can the page lose one element without losing understanding? If yes, remove
it. If no, keep it.
### 2.6 Clarity: communication before expression
The grid, type scale, white space, and reduction are means to one outcome:
someone arrives, understands what Hakeem does, finds proof, and knows what to do
next.
Rules for this site:
- Give each view one dominant gesture: a statement, an index, or a contained
  experiment.
- Use an unmistakable heading hierarchy and predictable interaction patterns.
- Make primary actions explicit in words; do not rely on icons alone.
- Keep navigation, focus states, labels, and error/fallback states usable at
  every viewport and zoom level.
- Never communicate state with colour alone.
- Test the design outside the creator's context: first-time visitors should not
  need to infer the route structure.
Test: can a first-time visitor identify the page purpose, primary content, and
next action within a few seconds?
## 3. Design tokens
Use CSS variables for shared values. Do not scatter one-off values through JSX or
component-specific CSS.
### 3.1 Colour
`css
:root {
  --paper: #F3F2EE;
  --paper-strong: #FFFFFF;
  --ink: #101010;
  --ink-muted: #5E5E59;
  --line: #C9C8C2;
  --accent: #E33434;
  --night: #090A09;
}
`
Default mode is bone, ink, and quiet rules. Use `--accent` only as a signal for
an active state, selected control, or one contained experimental canvas. The
black/red combination belongs to the Creative experiment mode, not the whole
site. Bone is the primary field; light grey is reserved for quiet surfaces and
rules.
Contrast requirements:
- normal text: at least 4.5:1;
- large text: at least 3:1;
- controls and meaningful graphics: sufficient contrast against adjacent
  colours;
- never use colour as the only state indicator.
### 3.2 Spacing and shape
Use a 4px/8px rhythm:
`4, 8, 16, 24, 32, 40, 48, 64, 80, 96, 128` pixels, with fluid
`clamp()` values allowed for major page spacing.
- Default radius: `0`.
- Maximum radius: `4px`, only when it improves media or control clarity.
- Use rules, spacing, and alignment instead of card shadows.
- Content max width: `90rem`.
- Prose max width: `65ch`.
- Outer page padding: `clamp(1rem, 3vw, 4rem)`.
### 3.3 Responsive grid
Use one named page grid. Components may use an internal layout only when their
content requires it, and the internal layout must align to the page grid edges.
| Viewport | Columns | Gutter | Primary use |
| --- | ---: | ---: | --- |
| 1200px and up | 12 | `clamp(1rem, 2vw, 2rem)` | Hero, indexes, project proof |
| 768-1199px | 8 | `1rem` | Reduced editorial layouts |
| below 768px | 4 | `1rem` | Stacked content, preserved left edge |
Baseline CSS:
`css
.site-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 2rem);
}
@media (max-width: 1199px) {
  .site-grid {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 1rem;
  }
}
@media (max-width: 767px) {
  .site-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }
}
`
Recommended desktop spans:
- site mark: columns 1-3;
- navigation: columns 5-9;
- utility action: columns 11-12;
- home statement: columns 1-7;
- home portrait/media: columns 8-12;
- index title: columns 1-3;
- index content: columns 4-12;
- project title/label: columns 1-5;
- project proof/details: columns 6-10;
- project dates/status: columns 11-12;
- resume rail: columns 1-3;
- resume content: columns 5-12.
At tablet widths, compress the same relationships into eight columns. Below 768px,
reset all major spans to the full available width and preserve document order.
### 3.4 Typography scale
`css
:root {
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: clamp(1.563rem, 2.2vw, 2.25rem);
  --text-2xl: clamp(2rem, 5vw, 5rem);
  --text-display: clamp(3.2rem, 12vw, 10rem);
}
`
Use:
- `--text-xs`: eyebrow, date, index number;
- `--text-sm`: navigation and metadata;
- `--text-base`: body copy;
- `--text-lg`: intro/deck text;
- `--text-xl`: section heading;
- `--text-2xl`: page heading;
- `--text-display`: one statement or wordmark gesture per view.
## 4. Component and page guidance
### 4.1 Site shell and navigation
The header is an orientation device, not a decorative masthead.
- Keep the name/mark, route navigation, and resume action aligned to the shared
  grid.
- Give the active route a text, rule, or positional treatment in addition to
  colour.
- Keep the skip link visible on keyboard focus.
- Use a text label for "View resume"; an arrow may reinforce it but must not be
  required to understand it.
- On small screens, stack navigation predictably and keep the action reachable
  without horizontal scrolling.
### 4.2 Home: statement and working index
Home should have one dominant statement, followed by proof.
Order:
1. header and orientation;
2. one concise positioning statement;
3. portrait or supporting image as the secondary gesture;
4. explicit resume/contact actions;
5. selected-work index with 3-5 entries.
Each work entry should expose:
- index number;
- title;
- type/role or medium;
- date/status;
- one concise outcome or description;
- a clear route.
Do not add a carousel. Do not repeat a general "about me" section after the index
unless it adds evidence not already present.
### 4.3 Projects: annotated proof index
The Projects route should answer "what was made, what did Hakeem contribute, and
what changed?" before asking the visitor to open details.
- Keep project title, category/stack, dates, and one-line outcome visible.
- Use rows and rules before cards.
- If details are collapsible, the control must be a real button with
  `aria-expanded` and `aria-controls`, and the essential project proof must
  remain visible when closed.
- Prefer a visible metric, method, or artifact link over decorative treatment.
- Use a consistent project rhythm; allow one project to break it only when the
  break communicates evidence.
### 4.4 Creative: contained experiment
Creative is the one route allowed to become more expressive, but it still answers
to the same grid and hierarchy.
- Contain the black/red experimental mode to the featured work.
- Make the featured artifact and its context readable before imagery loads.
- Keep media ratios consistent within a collection.
- Follow the experiment with a quieter index of practice, training, or other
  creative evidence.
- Reserve large motion or unusual visual treatment for this mode and provide a
  reduced-motion equivalent.
### 4.5 Resume: context and chronology
Resume is a context page, not a poster.
- Use a quiet two-column editorial layout on desktop.
- Keep the profile/contact rail visually distinct but not dominant.
- Align role, organization, location, date, and contribution to shared edges.
- Use readable paragraphs and bullets; do not turn experience into floating
  pills or decorative cards.
- On mobile, become one column without hiding dates or contacts.
## 5. Asset direction
### Locations
- `public/images/projects/`: project hero images, product screenshots,
  diagrams, and case-study media.
- `public/images/posters/`: creative/editorial work, posters, scans, and image
  studies.
- `src/assets/`: bundled UI assets such as logos, local fonts, or small
  interface illustrations.
- `src/data/`: project metadata and asset references.
Use descriptive, stable filenames such as
`project-name-cover-1600x1000.webp` or `poster-title-01.webp`. Do not use
`IMG_1234`, opaque hashes, or local machine paths.
### Asset rules
- Prefer original work, screenshots, process scans, diagrams, and typographic
  specimens over generic stock photography.
- Use `object-fit: cover` only when the crop is intentional; use `contain`
  when artwork edges or UI boundaries matter.
- Provide `width` and `height`, or an explicit aspect-ratio box, to prevent
  layout shift.
- Give every meaningful image concise alt text. Decorative texture gets empty
  alt text.
- Keep titles, captions, and buttons in HTML rather than baking them into images.
- Use a small number of strong images. If an asset does not clarify the work,
  remove it.
Suggested media ratios:
`css
.project-cover { aspect-ratio: 16 / 10; }
.poster-cover { aspect-ratio: 4 / 5; }
.square-mark { aspect-ratio: 1; }
`
## 6. Interaction, motion, and accessibility
- Hover may reveal information, change an underline/rule, or shift an intentional
  image crop; it cannot be the only access path.
- Keep transitions fast and quiet: 120ms-240ms.
- Reserve large motion for the Creative experiment or a project where motion is
  the work.
- Respect `prefers-reduced-motion: reduce` by removing parallax, looping motion,
  and nonessential transforms.
- Maintain visible, high-contrast keyboard focus with a clear offset.
- Keep primary actions textual and explicit.
- Support browser zoom to 200% without accidental two-dimensional scrolling.
- Test text and controls at approximately 320px, 768px, 1280px, and 1440px.
- Check image failure states, alt text, contrast, focus order, and reduced motion.
## 7. Implementation rules for agents
Before changing a page:
1. Read this file and inspect the current route/component structure.
2. Identify the page's dominant gesture: statement, index, or experiment.
3. Write down the grid spans, content order, and evidence hierarchy.
4. Reuse the existing tokens and classes before adding new ones.
5. Keep content/data in `src/data/` where practical.
6. Record any intentional grid break in a nearby comment or in the data model.
When implementing:
- Prefer semantic HTML: `header`, `nav`, `main`, `section`,
  `article`, `figure`, and real headings.
- Use CSS variables and named classes for repeated values.
- Do not add gradients, glassmorphism, drop shadows, rounded-card grids, or icon
  libraries unless the content explicitly requires them.
- Do not use animation to compensate for weak hierarchy.
- Never hide essential evidence behind interaction.
- Fix content encoding and accessible labels as part of the UI work, not as
  polish deferred to the end.
## 8. Planned UI refresh for swiss-v2
This is the implementation plan that follows from the six principles. It is
sequenced so the structural decisions land before visual polish.
### Phase 0: audit and baseline
Files: `src/App.tsx`, `src/components/SiteNavigation.tsx`,
`src/pages/*.tsx`, `src/styles/global.css`, `src/data/profile.ts`.
- Inventory every route, content block, action, image, and interactive state.
- Record current desktop/tablet/mobile spans and identify grid exceptions.
- Correct visible encoding artifacts in labels, arrows, copyright text, and
  metadata.
- Preserve the current content and links unless the content itself is unclear or
  duplicated.
Acceptance: a route-by-route content map exists, and no essential information is
lost during the refresh.
### Phase 1: establish the shared system
Primary file: `src/styles/global.css`.
- Consolidate colour, spacing, type, radius, and grid values into tokens.
- Make the 12/8/4-column grid the source of truth for all page-level layouts.
- Normalize rules, focus states, button/link treatment, prose measure, and
  reduced-motion behaviour.
- Remove unused component styles and one-off visual treatments.
Acceptance: all four routes use the same grid vocabulary, spacing rhythm, and
interaction language.
### Phase 2: refresh the site shell
Files: `src/App.tsx`, `src/components/SiteNavigation.tsx`.
- Rebalance the header into mark, navigation, and utility action spans.
- Make route state clear without relying on colour alone.
- Keep the resume action visible and text-first.
- Verify keyboard order: skip link, mark, navigation, resume action, main content.
Acceptance: orientation is immediate at desktop and mobile, with no horizontal
scrolling at 200% zoom.
### Phase 3: refresh Home as statement plus proof
Files: `src/pages/Home.tsx`, `src/data/profile.ts`, global styles.
- Tighten the positioning statement so it says what Hakeem does and for whom.
- Keep one oversized typographic gesture; let the portrait support rather than
  compete with it.
- Preserve the selected-work index as the main proof section.
- Make each work row expose title, contribution/type, date/status, and outcome.
- Keep resume and contact actions explicit and nearby.
- Use the expanded five-column portrait only when it remains subordinate to the
  statement and does not collapse the text measure.
Acceptance: a first-time visitor can identify the discipline, see the strongest
work, and reach the resume/contact action without interpreting the layout.
### Phase 4: refresh Projects as visible evidence
Files: `src/pages/Projects.tsx`, `src/data/profile.ts`, global styles.
- Keep title, label, dates, and a concise outcome visible in each row.
- Rework the current expand/collapse interaction so the closed state still
  communicates proof.
- Add a clear project link or artifact destination where one exists.
- Consider a single intentional media/proof column for the strongest project
  rather than equal decorative cards.
Acceptance: project comparison works without opening every row, and controls are
fully keyboard and screen-reader usable.
### Phase 5: refresh Creative as the contained experiment
Files: `src/pages/Creative.tsx`, global styles, poster assets.
- Keep the black/red treatment inside the featured Hollow Reverie block.
- Align the feature copy and images to the page grid.
- Ensure the artifact, role, and context are legible before media loads.
- Keep the practice index quieter, with rules and typographic labels carrying the
  hierarchy.
- Add a reduced-motion state if any large transition or image movement is added.
Acceptance: Creative feels distinct but still belongs to the same system.
### Phase 6: refresh Resume for fast scanning
Files: `src/pages/Resume.tsx`, global styles.
- Preserve the editorial rail/content split.
- Improve date alignment and scan order for roles, education, and skills.
- Keep contact links text-first and consistent with the site shell.
- Ensure the single-column mobile layout preserves chronology and evidence.
Acceptance: a recruiter can scan role, organization, dates, and impact without
opening or hovering anything.
### Phase 7: verification and reduction pass
- Run `npm run lint` and `npm run build`.
- Test at approximately 320px, 768px, 1280px, and 1440px.
- Keyboard through every interactive control.
- Check browser zoom at 200%.
- Verify contrast, alt text, focus treatment, reduced motion, and image loading.
- Remove one nonessential visual element from each route and confirm whether
  clarity changes. Keep it only if the loss is real.
- Review the six principle tests in this document before handoff.
Acceptance: the refresh is clearer, quieter, easier to scan, and explainable in
grid spans and evidence hierarchy.
## 9. Quick review checklist
- [ ] Is there one clear typographic focal point per view?
- [ ] Can every major element be explained in columns and spans?
- [ ] Do major edges align across routes and sections?
- [ ] Is body copy readable at normal zoom and under 65ch?
- [ ] Are type sizes and spacing drawn from shared tokens?
- [ ] Is the accent colour purposeful and accessible?
- [ ] Is essential project evidence visible without interaction?
- [ ] Does the page still work if images fail to load?
- [ ] Are images original or approved, sized, optimized, and given appropriate
      alt text?
- [ ] Can the page lose an element without losing clarity?
- [ ] Are navigation, focus, keyboard order, and reduced motion handled?
- [ ] Have lint, build, responsive, zoom, and accessibility checks passed?
## Research and source notes
- Supplied reference: "The Six Core Principles: Grid Systems, Typography, White
  Space, Objectivity, Reduction, and Clarity."
- [Swiss National Library - The International style 1950-1970](https://www.nb.admin.ch/en/the-international-style-1950-1970)
- [Swiss Confederation - Swiss Style forever](https://www.aboutswitzerland.eda.admin.ch/en/swiss-style-forever-the-story-of-a-graphic-design-tradition)
- [W3C - Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [MDN - clamp() CSS function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp)
- [Xavier Rey - Composition / Typography and modular scale ratios](https://xavierreye.com/en/tutos/composition-typographie)
