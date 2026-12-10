# Portfolio Website — Comprehensive Improvement Report

**Audit date:** 3 December 2026  
**Source:** `index.html` (2,019 lines; 97,323 bytes)  
**Website:** Ayush Tiwari — Web Development, Video Editing, Videography & Technical SEO  
**Purpose:** An implementation-ready improvement backlog for VS Code / Antigravity CLI.  
**Audit type:** Static source-code review, HTML reference checks, and contrast calculations. No live browser, deployed-site, external-link or media-file verification was performed. Only the HTML was supplied. All line references refer to the original file; they will shift after edits.

---

## 1. Executive summary

The site has a recognizable visual foundation: muted sage green, acid-lime accents, Josefin Sans, oversized typography, a layered portrait, a morphing navigation bar and animated transitions. Preserve that character. It does not need a generic new template or an entirely different technology stack.

The biggest opportunity is to turn a visually ambitious landing page into a convincing, evidence-led personal portfolio. Currently the visual presentation promises four disciplines, but the work section is almost entirely software projects, the showreel is a placeholder, and the inquiry form confirms submissions that it never sends. The site uses numerous repeated cards, badges, gradients, animations and generic descriptions that dilute its individuality.

### Recommended outcome

- Visitors immediately understand who you are, what you do and how to contact you.
- Actual websites, videos, photographs and SEO work become the dominant visual content.
- The existing visual identity becomes more consistent and less template-like.
- Every visible interactive feature works, including on keyboard and touch devices.
- Animations support navigation and feedback rather than interrupt reading.
- Employers and clients can share individual case studies and find relevant examples quickly.
- The portfolio is fast, accessible, maintainable and honest about results.

### Priority definitions

| Priority | Meaning |
|---|---|
| P0 | Release blocker: broken functionality, misleading state, inaccessible critical journey |
| P1 | High impact: credibility, usability, accessibility, performance or conversion |
| P2 | Polish and useful expansion after core issues are fixed |
| P3 | Optional experimental feature; implement only with a clear purpose |

**Important:** The design direction, proposed layout and performance budgets below are recommendations, not mandatory user-approved decisions. Do not invent missing assets, testimonials, results, links, qualifications or pricing. Do not silently rewrite working project functionality.

## 2. Source facts and critical findings

| ID | Priority | Finding | Original source | Required action |
|---|---|---|---|---|
| F01 | P0 | The form prevents default submission, displays a received message and clears inputs; it never sends a request. | 1835–1841 | Implement real submission and only confirm server acceptance. Until then offer direct email instead. |
| F02 | P0 | Both navigation links to `#showreel` have no matching section. The modal opener `#open-reel-modal` is also absent. | 320, 364, 950–982, 1800–1815 | Create the section and opener, or remove the unavailable action until real footage exists. |
| F03 | P0 | Showreel modal explicitly says to replace the embed and displays a simulated progress bar. | 961–980 | Replace with a real accessible player; remove simulated progress and instructions. |
| F04 | P0 | The body starts scroll-locked, and the preloader is released only when a GSAP timeline completes. GSAP registration is unguarded. | 287, 295–309, 1001–1002, 1323–1412 | Make normal content the default; guard dependencies and always restore scroll. |
| F05 | P1 | `hero-subtitle` is referenced by animations and the role switcher but does not exist in HTML. | 1332, 1400–1405, 1564 | Add an actual introduction or remove the obsolete references. |
| F06 | P1 | Film and SEO switcher change CTA text, but the anchor still points to `#work`. | 436, 1542–1601 | Update destination and relevant work selection together. |
| F07 | P1 | 13 projects: 10 web, 2 video-labelled software projects, 1 SEO-labelled finance project. There are no actual film/editing or SEO case studies in these records. | 1008–1231 | Correct categories and add real creative/SEO work when available. |
| F08 | P1 | `renderPortfolio()` creates `.portfolio-card` elements but filtering animates `.work-card`. | 1235–1303 | Align selectors and test rapid filtering. |
| F09 | P1 | Cards contain generic gradient title panels, repeat the same title below, and open only through click listeners on articles. | 1235–1275 | Use real covers and semantic project links. |
| F10 | P1 | Every project has a GitHub URL but detail view only exposes live URLs; repository-only projects lose their primary action. | 1008–1231, 1714–1775 | Add verified repository links, where public and appropriate. |
| F11 | P1 | Project overlay uses fixed positioning without URL history, focus trap, Escape or focus restoration. | 855–943, 1714–1798 | Prefer addressable project pages; otherwise implement full dialog and history behavior. |
| F12 | P1 | Project iframe starts loading immediately on detail opening, lacks a title and sandbox, and has no blocked-embed fallback. | 894–895, 1736–1756 | Use screenshots by default; explicit, titled, restricted embed where supported. |
| F13 | P1 | Drawer is visually hidden by opacity and pointer events but not removed from keyboard navigation. | 357–375, 1688–1708 | Synchronize visibility, inert state, expanded state and focus. |
| F14 | P1 | Dropdown hides the native select; its visible trigger lacks the original label relationship, and closed options can still receive Tab focus. Visual focus is not communicated as active descendant. | 1875–2015 | Use native selects or implement a complete select-only combobox/listbox pattern. |
| F15 | P1 | The project matcher varies only a sentence fragment by timeline and goal; tags and deliverables depend solely on service. | 1606–1661 | Generate genuinely different feasible recommendations and carry choices into contact. |
| F16 | P1 | No reduced-motion query or equivalent animation handling exists. | CSS 46–285; animation code 1311–1599 | Respect system preference, including portrait animation and scroll behavior. |
| F17 | P1 | Custom cursor loop runs continuously, including on touch devices where CSS hides it; filter redraw rebinds hover handlers to persistent elements. | 91–95, 1277, 1846–1873 | Conditional initialization, transform-only movement and delegated events. |
| F18 | P1 | Meta description, canonical, social sharing metadata, structured data and favicon are not present in the HTML head. | 3–44 | Add verified page metadata and share assets. |
| F19 | P1 | Core work cards are rendered only after JavaScript executes; without JS or a CDN failure the gallery is empty. | 673–675, 1001–1002, 1235–1280 | Generate real HTML links/cards at build time. |
| F20 | P1 | Hero name-only H1 changes to FILMS/GROWTH, weakening stable identity and document semantics. | 398–401, 1542–1601 | Keep one stable identity H1 and make mode text decorative or secondary. |
| F21 | P2 | Clipboard handler relies on deprecated `execCommand`, ignores its boolean result and may falsely report success. | 1817–1833 | Try async Clipboard API; handle rejection and fallback correctly. |
| F22 | P2 | All sections receive broadly identical entrance and exit scale animations, and hero scales to 0.78 on scroll. | 1420–1536 | Reduce repeated motion, keep form/work text stable and tailor animation by section. |
| F23 | P2 | The card ordinal uses `0${idx + 1}`, yielding `010` etc. and renumbering on filters. | 1242–1244 | Remove unnecessary numbering or use `padStart(2, '0')` and stable IDs. |
| F24 | P2 | Fourth service card has a different border/icon interaction from other cards. | 570–649 | Make shared styles consistent unless difference is intentional. |
| F25 | P2 | `metric` and `categoryLabel` fields are defined but not displayed by card rendering; the title wrapper named `project-hero-img-wrap` contains only text. | 1008–1231, 873–875, 1235–1275 | Refine project schema; display useful metadata and actual visual evidence. |

Additional static checks: no duplicate HTML IDs found; two missing nonempty hash destinations (both `#showreel`); two missing IDs referenced by `getElementById` (`hero-subtitle`, `open-reel-modal`). These are not an exhaustive runtime audit.

## 3. Creative direction and design system

### 3.1 Preserve the identity, not the template

The source explicitly describes several components as Voldog-inspired (preloader, hero layout, mode toggle, matcher, project takeover and scale animations). Inspiration is fine, but using all of the signature patterns together makes the portfolio less ownable. Retain the oversized editorial typography and portrait composition; replace borrowed interaction patterns where they do not serve the visitor.

Develop a distinct personal monogram, a small consistent graphic device (e.g. a framing mark referencing camera composition and code), and original project imagery. The current geometric emblem can remain if it has personal meaning. Remove decorative doodles that do not relate to the work. Keep the tone personal, not agency-like.

### 3.2 Suggested design tokens

| Token | Recommendation |
|---|---|
| Canvas | Retain `#F2F4F7` or evaluate a subtly warmer neutral using actual assets |
| Primary text | `#17231E` |
| Dark surface | `#1F2A24` |
| Brand sage | `#6F825E` |
| Dark sage | `#4D5D40` for text and stronger contrast |
| Accent | `#DDF247` for primary actions and active states, with dark text |
| Surface | `#FFFFFF` |
| Borders | Subtle but visible neutral; higher contrast for interactive controls |
| Radius | Suggested 8 / 12 / 20 / 28px; pill only for compact controls and intentional CTAs |
| Spacing | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px |
| Shadows | One subtle elevation for interactive surfaces; avoid large shadows on every card |
| Content width | 1200–1440px; reading columns approximately 60–75 characters |
| Page gutter | 16–20px phone, 24–32px tablet, 40–64px desktop |

Centralize these in CSS variables / Tailwind theme instead of repeating arbitrary values. Keep current colors unless tested contrast or user-approved visual direction justifies a change. Lime is a highlight, not a background for every control.

### 3.3 Typography

- Keep Josefin Sans for the wordmark and display headings. Evaluate a highly readable neutral body face (e.g. system sans) for dense descriptions, form labels and technical data. A second font is optional; avoid extra downloads just for variety.
- Hero display: responsive sizing driven by available width and actual word length, not a single 23vw rule. `GROWTH` is longer than `AYUSH`; test for clipping.
- H2: approximately 32–56px; H3: 22–30px; body: 16–18px with 1.5–1.65 line height; metadata: 12–14px with adequate contrast.
- Existing Google Fonts request loads weights 400–700, while many elements request `font-extrabold` and `font-black`. Use real supported weights or intentionally load appropriate weights; avoid inconsistent synthetic bold.
- Reduce uppercase micro-labels and excessive tracking. Use sentence case for normal navigation and form labels.
- Establish consistent heading hierarchy and readable text widths. Use negative letter spacing on large type only where it improves legibility.

## 4. Information architecture and visitor journeys

### 4.1 Recommended homepage sequence

1. Header with Work, Services, About, Contact and an optional real showreel link.
2. Hero: name, concise role, one clear value statement, work CTA, optional reel CTA.
3. Featured work: three to six strongest projects, actual visuals, roles and outcomes.
4. Film/showreel: real video and stills, once available.
5. Four services: clear deliverables, one link to relevant work for each.
6. About / approach: short authentic biography and how you work.
7. Selected SEO case study or technical proof, when approved for publication.
8. Optional project matcher (after services, not before visitors understand your work).
9. Contact with working submission, direct email, verified links and optional CV.
10. Footer with relevant links and legal/privacy information as needed.

Current services (557–651) and four field strips (683–744) repeat almost the same statements. Merge them or use field sections for deeper project evidence rather than repeating capability tags. Avoid making the homepage a long catalogue of every capability.

### 4.2 Primary user flows

| Visitor | Desired journey |
|---|---|
| Recruiter | Hero → relevant work → role / stack / outcome → CV or email |
| Website client | Web case study → website services → brief → confirmed inquiry |
| Video client | Reel → actual clips → editing or shoot deliverables → inquiry |
| SEO client | Technical case study → measured evidence → audit request |
| Returning visitor | Direct project link or contact; no mandatory introductory animation |

Use links that maintain browser history and allow bookmarking. Highlight active sections without forcing scroll. On mobile, make the contact action reachable without expanding a complicated menu.

## 5. Section-by-section UI and UX improvements

### 5.1 Header and navigation (P0–P2; lines 314–375, 1447–1468, 1676–1708)

- Resolve broken showreel links. Use straightforward labels: Work, Services, About, Contact, Showreel when ready.
- Desktop: consider a true three-column grid for left navigation, center brand and right CTA. Current `justify-between` does not guarantee a centered emblem when side widths differ.
- Use a compact header when scrolled. Current white links can cross lighter canvas while hero shrinks; switch contrast by actual header/background overlap, not a late trigger alone.
- Add visible current section states, a reliable `scroll-margin-top`, and a skip-to-content link.
- Mobile: use a scrollable drawer with safe-area padding. Six large links and a large footer can overflow short screens. Set maximum heights using dynamic viewport units and `overflow-y:auto`.
- Update menu `aria-expanded`, connect `aria-controls`, set `inert` when closed, lock background scroll when appropriate, close on Escape and restore focus. Use a single overlay manager.
- On anchor navigation, close overlays first, update URL, then scroll/focus. Do not intercept modified clicks or external links.
- Add a real contact action on mobile; desktop `Start a Project` currently scrolls to a matcher, not a direct inquiry. Rename it if that is intentional.

### 5.2 Hero (P1; lines 385–461, 1542–1601)

- Keep the portrait and large wordmark; add a readable introductory block visible without scrolling. Suggested H1: `Ayush Tiwari` with a separate decorative `AYUSH` if needed. Preserve a stable H1 across modes.
- Suggested supporting line: `I build websites, shoot and edit video, and improve search performance.` Only add geography, availability and specializations that are accurate and approved for public display.
- Use primary `View my work` and secondary `Watch showreel` (only if playable) or `Contact me`.
- Design hero controls in normal layout flow on small screens. Current absolute bottom CTA and selector can wrap and cover the portrait. Reserve space rather than relying on `overflow-hidden`.
- Replace rigid hero `vh` heights with responsive `svh` / `dvh` where suitable; constrain portrait sizing by both width and height. Test short landscape and mobile browser chrome.
- Add intrinsic media dimensions and an accurate static poster. `subject.gif` was not provided; its file size, content, animation and transparency cannot be assessed.
- Keep a stable wordmark and meaningful mode-specific text, relevant CTA destination, filter and selected state. Mode changes should be interruptible; cancel or overwrite prior tweens.
- Mode options: use a button group with `aria-pressed` if they are filters/toggles rather than actual tabs. If retaining tabs, implement tab semantics, tab panels and keyboard navigation.
- Consider eliminating the mode switcher entirely if it duplicates portfolio filters. If kept, it must help visitors discover work rather than just recolor the hero.

### 5.3 Project matcher (P1/P2; lines 468–552, 1606–1661, 1875–2015)

- Move below proof/services. Many visitors already know what service they need; keep this optional.
- Use simple labelled controls with sufficient width and touch area. Current custom options are small and the trigger truncates longer choices.
- Improve inputs: service, timeline, goal, optional budget range and project status. Avoid requiring personal information for a recommendation.
- Replace phrase concatenation with a rule-based configuration that combines deliverables, constraints and next steps. No AI API is needed for these few predictable combinations.
- Example: Web + leads + short timeline → prioritize a conversion-focused landing page and tracking; Web + search + longer timeline → prioritize architecture, page templates, crawlability and content structure. Never promise a delivery schedule before scoping.
- Distinguish filming and editing-only requests; editing-only should ask about existing footage, not automatically include a camera shoot.
- If a timeline is unrealistic, explain trade-offs instead of pretending all services fit.
- Include a short recommendation rationale, scope, exclusions, and next action. Pass selections to the inquiry form (service checkbox, timeline and summary).
- Add inline result status (`aria-live="polite"` or a properly labelled result region); refresh ScrollTrigger after layout changes. Offer a clear reset/edit action.
- Mobile recommendation should not require a second scroll to discover; allow focus/scroll to the result when requested, with reduced-motion support.

### 5.4 Services (P1; lines 557–651, 683–744)

Replace repeated equal-sized icon-and-tag cards with concise service modules. Use a small number of authentic images: interface screenshot, grading frame, behind-the-scenes photo, and redacted SEO audit example. Keep each discipline distinct.

| Service | Proposed direct description | Proof / deliverables to add |
|---|---|---|
| Web development | Websites and web apps, from interface to deployment. | Live projects, responsive UI, integrations, performance tests |
| Video editing | Editing, color grading, audio and motion graphics. | Before/after sequences, completed edits, actual role |
| Videography | On-location or studio filming, when offered. | Real footage, shot types, production responsibilities |
| Technical SEO | Audits and fixes for speed, indexing and site structure. | Anonymized issues/fixes, verified before/after measurements |

- Add a specific service-level link to relevant work instead of decorative pills alone.
- Replace broad claims like `4K Cinema` and `WebGL` if they are not representative of work you can show.
- Do not list unsupported services or tools simply to look comprehensive. Verify all software and equipment claims.
- Avoid four identical min-height 340px cards if descriptions are short; responsive height should follow content.
- Optionally add scope details on standalone service pages, including what is included and what requires additional quotation.

### 5.5 Selected work (P1; lines 656–675, 1008–1304)

The current grid is not evidence-led. Each cover is a sage gradient with the project name, repeated again below it. Replace with actual media. Curate rather than treating GitHub as a portfolio inventory.

- Featured layout: one dominant case study and two smaller supporting projects, followed by a compact archive or all-work page. Use a regular responsive grid for remaining items.
- Use a consistent screenshot ratio (16:10 or 4:3), a real video still for films, and portrait aspect ratios only where the footage calls for them. Crop without cutting off key UI.
- Show project title once, category, your role, a concrete one-line purpose and verified outcome if available. Use a secondary stack line for developer-oriented work.
- Replace clickable articles with semantic links or buttons. Use real routes for shareable details. Maintain focus and scroll when returning.
- Make filters truthful: All, Web & Apps, Video Editing, Videography, SEO, optional Tools / Experiments. Allow multi-category data instead of forcing each project into unrelated service labels.
- Add a meaningful empty state: `No published SEO case studies yet. Ask me about recent audit work.` Only offer work you can legitimately discuss.
- Keep initial state accessible without JS; filter enhancement can run on top of existing markup.
- If 13+ projects are retained, add optional search, visible result count, and filter persistence in query parameters. For a curated 6-item portfolio, search is unnecessary.
- Use stable card layout while thumbnails load; implement lightweight hover previews only on fine-pointer devices and never autoplay audio.

#### Existing project inventory and proposed classification

| Project | Current category | Recommended category / next step |
|---|---|---|
| Bhumi Watch | Web | Web app; show map/dashboard screenshots and explain data sources only if verified |
| PIS-MUN 4.0 | Web | Website; show conference information and registration journey, verify actual functionality |
| Safe-Her | Web | Web app; document scope and limitations, do not imply emergency reliability without testing |
| Arkham-MUN | Web | Website/UI; explain the actual contribution |
| Fit | Web | Web app; show tracking interface and clarify persistent vs demo data |
| Cinemaze | Video | Web/media app; film-related software is not evidence of video editing |
| Music App UI | Web | UI experiment; clearly label concept vs production app |
| Code Quest | Web | Event website; show real user flows |
| Paramount International School | Web | Website or concept; verify affiliation, publication permission and role |
| Social Media | Web | Web app/prototype; distinguish deployed frontend from backend capabilities |
| Playlist Downloader | Video | Python tool; not video production; show permitted-use context and repo link |
| Stock Market Analyser | SEO | Data tool; not SEO. Avoid presenting analysis as trading guarantees |
| Vikas | Web | Archive or remove until purpose, role and usable demonstration are documented |

All project descriptions and URLs in this table originate from the uploaded file. No live links or project claims were independently verified.

### 5.6 Project detail view (P1; lines 855–943, 1714–1798)

- Prefer `/work/bhumi-watch/`-style static pages; a lighter interim option is a URL fragment/query-based overlay with browser back/forward support. Each project should have stable URL, title and share preview.
- Start with a strong actual cover, project summary, year, role, scope and project type (client, personal, concept, collaboration). Name clients only with permission.
- Use an editorial case-study sequence: problem → constraints → your role → decisions → implementation → evidence → next steps. Avoid listing tech stack as the whole story.
- Add real desktop/mobile captures, selected UI details, short demo video, and captions that explain why the design matters.
- Expose `View live site` and `Source code` separately; hide unavailable links. Use a verified public repository only.
- Replace automatic iframe with screenshot and an explicit `Load interactive preview` action. Some sites prohibit embedding; always provide an external link. Add `title`, allowlisted HTTPS URLs, restrictive sandbox where appropriate, and a deliberate permissions policy; do not grant unnecessary capabilities. Do not claim detection of all cross-origin failures.
- Overlay interim implementation: accessible dialog, background inert, Escape, focus trap, restoration, Lenis stop/resume, and proper sequencing when clicking contact. Restore prior scroll before navigating to contact; current handlers can conflict with the close-animation callback.
- Add previous/next project links and related work only when relevant.

### 5.7 Showreel and media gallery (P0/P1; lines 945–985)

- Build the missing `#showreel` section. Use actual footage, a custom poster and a native video player or approved privacy-conscious external embed.
- Start with a short curated reel rather than a decorative mock player. Suggested length 30–60 seconds, subject to available work. Include runtime only when known.
- Add clear play/pause, mute/volume, seek, captions when spoken audio exists, fullscreen and keyboard support. Do not fake progress or play controls.
- Provide representative individual projects, including vertical reels and landscape films. Include role, editing software only when relevant, and a description of the brief and final delivery.
- Use `preload="none"` or `metadata`, optimized posters and responsive video sources. Avoid eager third-party embeds.
- Modal must support Escape, backdrop closing, focus restoration, scroll lock and stop playback on close. Make the stage fit short phones; allow scrolling if necessary.
- If footage is not available, hide reel claims and show honest written service information until media is supplied.

### 5.8 About and process (P2; currently missing)

- Add a short first-person introduction focusing on your work, interests and working style. Avoid biography filler, unnecessary personal details and generic statements like `passionate about creating impactful experiences`.
- Include a small set of genuine tools or methods in context, not a wall of technology logos.
- Optional three-step process: understand brief → build/edit → deliver and review. Describe actual communication and revision process; do not make promises without agreement.
- Optional downloadable CV and media portfolio. Use a real file and clearly label file type/size; never fabricate credentials or experience.
- Optional verified GitHub and professional profiles. Use links from the user or validated source; do not invent accounts.

### 5.9 Contact, CTA and footer (P0/P1; lines 749–849, 1817–1841)

- Implement an actual API endpoint or a reputable form submission service. Add `name` attributes to name/email/message fields, autocomplete values and server-side validation. Keep secret keys on the server.
- Submit states: idle → validating → sending → confirmed or failed. Disable duplicate submissions while sending. Preserve fields when delivery fails. Show success only after genuine acceptance; do not equate acceptance with guaranteed inbox delivery.
- Provide a persistent confirmation or error message with appropriate live announcements, not a fleeting toast alone.
- Use accessible fieldset/legend for service checkboxes, visible keyboard focus, and an optional `Not sure yet` choice. Avoid preselecting web if the visitor has not chosen it.
- Allow a project URL, timeline and optional budget, but keep the primary form short. Mark required fields clearly. Avoid unnecessary phone number or file uploads.
- Provide a direct `mailto:` action and optional copy button. The listed email `hello@ayushtiwari.studio` is unverified; confirm ownership and actual delivery before launch.
- Replace `4 Core Services / 24h Reply Time / Q4/Q1 Booking Now` pseudo-stats with useful contact details or actual availability. Use response-time claims only if consistently true; remove stale booking labels.
- Optional calendar link or WhatsApp link only with approved accounts. No chat widget by default.
- Add privacy notice near the form explaining how inquiry data is used, and footer links to verified profiles. Remove stale year/season wording or update automatically where appropriate.
- Use simple thank-you copy: `Your message was sent. Thank you for getting in touch.` On failure: `Your message couldn't be sent. Your details are still here. Try again or email me directly.`

## 6. AI-slop removal audit

AI-slop here refers to generic, repetitive, unsupported or decorative design/content patterns. It is not a determination of who wrote the code or whether AI was used. The goal is specificity, craftsmanship and genuine usefulness.

### 6.1 Visual patterns to reduce

| Current pattern | Why it weakens the design | Replacement |
|---|---|---|
| Gradient cover with title on every project | Every project looks interchangeable | Actual screenshots, stills and selected interface details |
| Repeated project title above and below | Wastes valuable space | One clear heading and a descriptive cover |
| Rounded 24–42px surfaces everywhere | Weakens visual hierarchy | A small set of radii assigned by component role |
| Every service displayed as icon + heading + description + pills | Generic landing-page formula | Real example plus direct service description and link |
| Decorative category pills and repeated stack tags | Visual noise | Plain metadata and only essential interactive filters |
| Lime accent on many simultaneous controls | Dilutes primary action | Reserve for selected state and main CTA |
| All sections scale in and out | Feels like a motion template; reading becomes unstable | One signature hero transition and selective reveals |
| Animated fake loading bar | Creates friction without communicating actual loading | Immediate content or short nonblocking brand reveal |
| Stock showreel image and mock playback | Undermines creative credibility | Real footage and real playback controls |
| Fake browser chrome on embeds | Decorative treatment can be useful, but currently substitutes for project evidence | Real screenshot, device view and optional live preview |
| Repetitive uppercase eyebrow labels | Adds hierarchy layers without information | Natural headings and purposeful section introductions |
| Repeated service sections | Long page without added value | Merge, or give each discipline unique evidence |
| Generic geometric brand icon and doodles | May lack connection to the person/work | Original recognizable mark and restrained framing details |
| Generic numerical stats | Counts services, not meaningful results | Remove or use real, documented metrics |

Do not compensate by adding glass cards, excessive gradients, bento grids, grain, 3D objects, neon borders or trendy animations without a specific reason. Minimal does not mean empty: the actual work should provide visual richness.

### 6.2 Content audit and suggested rewrites

| Existing wording | Suggested direction |
|---|---|
| `Find the right service setup for your project` | `Not sure what your project needs?` |
| `Pick your focus, timeline, and goal below to see the recommended setup.` | `Choose your service, goal and timeline.` |
| `See Recommendation` | `See suggested scope` |
| `Recommended Setup` | `Suggested approach` |
| `Four services. One point of contact.` | Keep if it reflects actual working arrangement; otherwise `What I do` |
| `SEO Growth` | `SEO` |
| `Organic Scale` | `Organic search` |
| `Full Creative & Web Package` | `Website, video and SEO` |
| `Technical SEO Audit & Growth Plan` | `Technical SEO audit and fixes` |
| `Hosted live on Vercel` | Treat as deployment metadata; explain why the project exists instead |
| `Public repository on GitHub.` | Describe its actual purpose or remove it |
| `Start a similar project` | `Need something similar?` |
| `Tell me about your website, video shoot, editing, or SEO needs. I reply within 24 hours.` | `Tell me what you need and when you need it.` Add reply time only if reliable. |
| `Send Project Brief →` | `Send inquiry` |
| `Available for Q4/Q1` | Current verified availability or omit |

Many existing service descriptions are already fairly direct. Do not rewrite them merely for the sake of rewriting. Replace repeated or unverifiable phrases with a concrete detail of your actual process.

### 6.3 Writing rules for future agent changes

- Prefer first-person, active voice and plain English.
- Avoid filler: `elevate your brand`, `unlock potential`, `seamlessly`, `cutting-edge`, `digital experiences that make an impact`, `where creativity meets technology`, `revolutionary`, `world-class`, `bespoke solutions` and similar generic marketing phrases.
- Do not automatically add three-part slogans, excessive em dashes, introductory rhetoric or artificial urgency. Punctuation itself is not a reliable sign of AI; the issue is repetitive formulaic writing.
- Do not make every section follow an eyebrow → oversized heading → subheading → three cards template.
- Use specific nouns, verbs, tools and deliverables only where they add information. Remove adjectives that do not change meaning.
- No fictional case studies, manufactured reviews, client logos, performance graphs or SEO rankings.
- Use `not measured` for unknown outcomes internally; omit the metric publicly or present verified qualitative context.
- Do not advertise a feature as working until it has been implemented and tested.
- Label personal experiments, concepts, client work and collaborative work accurately.

### 6.4 Content quality gate

Before publishing each paragraph, ask: Could this appear unchanged on 100 other portfolios? Does it explain something the visitor needs? Is it true, specific and backed by work? Can it be shorter without losing meaning? If the answer is unfavorable, revise or remove it.

## 7. Motion, transitions and micro-interactions

The website already uses GSAP 3.12.5, ScrollTrigger and Lenis 1.1.18. Keep one coordinated motion system rather than adding another animation library by default. Use CSS for simple state changes and GSAP for genuinely orchestrated sequences.

### 7.1 Existing motion problems

- Preloader timeline is approximately three seconds based on coded overlaps, not actual loading; it delays access and scroll initialization.
- Hero scales to 0.78 with a negative Y shift and a long scrub. This can leave large layout gaps and shrink useful text/CTAs.
- Seven following sections each get entry and exit tweens on overlapping properties; rapid scrolling, resize and scroll reversal deserve testing.
- Section opacity starts at 0.35 and exits at 0.45. Essential text can be difficult to read while visible.
- Multiple CSS hover/active transformations and GSAP inline transforms can compete. Avoid global `transform` rules on every button and link.
- Cursor updates `left` and `top` every animation frame, even after settling; CSS-only hiding does not stop JS on mobile.
- Floating doodles run indefinitely; reduced-motion users need a static alternative.
- Long scrub values (`1.4` and `1.8`) can feel detached from actual scroll input, especially during quick navigation.
- Header animates backdrop filter and padding; expensive repaint/layout behavior should be profiled.
- Filter redraw registers more cursor listeners on unchanged elements; repeated mode clicks may queue conflicting tweens.

### 7.2 Proposed motion tokens

| Interaction | Suggested duration | Behavior |
|---|---:|---|
| Button press / checkbox selection | 90–150ms | Clear state, subtle scale at most 0.98 |
| Link / icon hover | 120–180ms | Color, underline or 2px icon movement |
| Filter and mode change | 180–300ms | Quick crossfade/position change; latest input wins |
| Dropdown | 160–220ms | Opacity + 4–8px translation; no long stagger |
| Drawer | 240–350ms | Predictable opacity/translation, immediate keyboard state |
| Modal open/close | 200–320ms | Subtle translate + opacity, no extreme bounce |
| Project detail transition | 300–450ms | Shared-cover effect if reliable; fallback fade |
| Section reveal | 250–450ms | Once, small translation, no unreadable text |
| Optional brand intro | 400–700ms | Nonblocking, skip on return and reduced motion |

Use one or two easing families (e.g. `cubic-bezier(0.22,1,0.36,1)` for entrance; ease-in for exit). Keep press interactions shorter than decorative transitions. These values are starting points, not measured optimal values.

### 7.3 Section motion specification

- **Hero:** subtle name/portrait entrance, with the content immediately visible on failure; desktop-only minor parallax or scale (try 0.95–1 instead of 0.78), retain stable CTA hit targets.
- **Navigation:** transition background and colors rather than repeatedly resizing; active section underline or short sliding indicator.
- **Mode switch:** swap subheading and relevant media with a quick crossfade, update filter state and href atomically; maintain layout width.
- **Project filter:** preserve card heights; use FLIP or modest entrance fade only for changed cards. Do not replay animations on every unrelated update.
- **Work cover:** 1.02–1.04 image zoom or tiny pointer-directed movement on desktop; no tilt for touch. Focus should reveal equivalent info.
- **Service sections:** one restrained media reveal or no entrance animation. Never dim text as visitors scroll out.
- **Dropdown:** animate panel opening and selected checkmark, not every option with a lengthy delay. Ensure closed options immediately become inert.
- **Showreel:** animate poster-to-player only; playback state must come from media events.
- **Contact:** keep form stationary; use small validation, progress and feedback transitions.
- **Project detail:** optional shared-element cover transition with View Transitions API feature detection; use a simple CSS fade fallback. Do not require browser-specific support.

### 7.4 Implementation rules

- Initialize GSAP/Lenis only when available; isolate animation failure from core UI. Use `gsap.matchMedia()` or equivalent responsive checks and clean up triggers/tweens.
- Use `prefers-reduced-motion` in CSS and JS, including changes while the page is open. Skip smooth inertial scrolling, animated portrait loops, parallax and scale transitions when requested.
- Prefer transform and opacity. Avoid continuous layout reads/writes. Do not apply permanent `will-change` to all large sections; add only while required and remove after use.
- On small screens use native scrolling by default. Evaluate Lenis on touch instead of assuming smoother input is always desirable.
- Avoid motion that delays clicking, keyboard focus, navigation or data submission.
- Pause expensive decorative media/animations when offscreen or page is hidden. Stop cursor loop when idle or outside viewport; use delegated pointer events.
- Add a deterministic overlay manager and cleanup on close, route change and viewport changes. Kill in-flight transitions before rapid reopens.
- Verify native scrolling, browser find, deep links, back button, keyboard scrolling and touch still work.

## 8. Responsive design and device behavior

| Viewport | Main checks and design requirements |
|---|---|
| 320–375px | No horizontal scrolling, hero title fits, CTA not over portrait, email wraps, form and filters usable |
| 390–430px | Native mobile-like controls, comfortable tap areas, full reel controls and scrollable menu |
| 768px | Avoid awkward three-way pill bar and crowded desktop nav; adjust grid and headings |
| 1024px | Work cards at two/three columns based on actual content; avoid overly narrow service cards |
| 1440–1920px | Readable line lengths, balanced hero, no excessive empty space |
| 2560–3440px | Keep content max-width; do not stretch typography or cards uncontrollably across ultrawide monitors |
| Short landscape | Hero, menu, modal and contact remain accessible with vertical scrolling |

- Test browser zoom at 200% and reflow equivalent to 320 CSS pixels. Avoid relying on `overflow-x:hidden` to conceal layout bugs.
- Use fluid grids (`minmax(0,1fr)`), wrapping text, responsive media and container constraints. Inspect long `GROWTH` title, email address and service labels.
- Keep important tap targets about 44×44px or larger where feasible; meet WCAG 2.2 AA target-size minimum and spacing exceptions.
- Respect safe-area insets for fixed bottom UI and full-screen media on mobile.
- Preserve input text size of at least 16px where helpful to avoid mobile browser zoom; do not disable user zoom.
- Avoid horizontal-only swipes or hover-only information. All actions must be available with tap and keyboard.

## 9. Accessibility audit and requirements

Target WCAG 2.2 AA as a design and testing goal; compliance cannot be confirmed from the source alone.

### 9.1 Contrast

Calculated solid-color contrast ratios from the existing tokens (not actual gradient/opacity composites):

| Foreground / background | Ratio | Assessment for normal text |
|---|---:|---|
| White / `#788B66` | 3.69:1 | Below 4.5:1 |
| White / `#6F825E` | 4.17:1 | Below 4.5:1 |
| White / `#5C6E4D` | 5.54:1 | Passes 4.5:1 |
| `#17231E` / `#DDF247` | 13.02:1 | Strong contrast |

White hero navigation and very light muted metadata deserve attention. Large text has a different 3:1 threshold, so these calculations are not a blanket failure of all white hero text. Test actual composited colors, especially `text-white/45`, `text-ink/45`, form placeholders and focus outlines. Use 4.5:1 normal text, 3:1 large text and relevant non-text component contrast.

### 9.2 Semantics and keyboard

- Provide one descriptive stable H1, logical H2/H3 hierarchy, header/main/footer landmarks and skip link. Use a named navigation region.
- Replace click-only cards with links; make all controls keyboard reachable and clearly focused.
- Use visible `:focus-visible` styling on links, inputs, buttons and custom checkboxes. Do not remove default outlines without a replacement.
- Use `aria-pressed` for filter toggles, `aria-expanded` for disclosure controls and `aria-controls` where applicable. Provide filter count/result announcement.
- Implement menu, dialog and listbox patterns with accessible names, roles, selection state, keyboard behavior, appropriate focus transfer and Escape.
- Ensure hidden UI is actually hidden/inert, not just transparent. Prevent background interaction while a modal is open.
- Keep actual native selects if custom controls cannot reach equivalent keyboard/mobile/AT behavior. If using custom, add correct name, controls relationship, active descendant or roving focus, Tab closing and appropriate typeahead.
- Label service checkboxes as a fieldset. Add error associations via `aria-describedby` and `aria-invalid` when necessary.
- Mark decorative SVGs `aria-hidden="true"`; give icon-only actions meaningful accessible names. Project iframe must have a descriptive title.
- Add captions/transcript for relevant videos; provide poster alt text or empty alt for decorative duplicated visuals.
- Toast and submission status should be announced and remain available long enough to understand. Avoid repeated announcements for decorative animation.
- Provide a pause/stop mechanism for automatic ongoing motion when necessary. Do not let the custom cursor obscure focus or text.

### 9.3 Verification

Run automated axe/Lighthouse accessibility checks and manual Tab/Shift+Tab/Enter/Space/Escape tests. Test NVDA with Chrome/Firefox and VoiceOver with Safari where available. Automated scores alone do not establish accessibility compliance.

## 10. Performance and optimization

The HTML itself is about 95 KiB uncompressed. Total asset size, GIF weight, CDN cache behavior, real LCP/INP/CLS and mobile CPU cost are unknown. Do not quote invented Lighthouse scores or guaranteed improvements.

### 10.1 Production dependencies

- Replace `https://cdn.tailwindcss.com` runtime compiler with a production CSS build. Use the existing toolchain if one exists; otherwise a minimal Vite or static build is sufficient. Pin dependencies and commit a lockfile.
- Keep all dynamically used classes discoverable by the compiler (project gradients, switcher state, arbitrary classes). Verify generated CSS; use explicit class maps or documented safelist mechanisms as appropriate to the chosen build version.
- Validate uncommon classes such as `duration-400`, `border-ink/8` and opacity suffixes against the actual Tailwind version/configuration; use supported or explicit values where needed. Their current browser output was not tested.
- Bundle or self-host GSAP/ScrollTrigger/Lenis and load scripts without blocking HTML parsing. Consider deferring noncritical motion modules.
- Prefer local optimized font assets with proper licensing and `font-display:swap`; preload only the genuinely critical face. Avoid loading unused font weights.
- Add graceful fallback when CDN or animation dependency fails. Core links, work and contact details must remain usable.

### 10.2 Media optimization

- Inspect `subject.gif` when supplied. If large, use optimized static WebP/AVIF plus appropriately encoded video or animation with a reduced-motion still. Transparent video requires cross-browser testing and a reliable poster fallback.
- Add explicit image dimensions/aspect ratios and responsive `srcset`/`sizes`.
- Eager-load the actual hero LCP asset only; consider `fetchpriority="high"` if appropriate. Lazy-load below-fold media and decode asynchronously where useful.
- Create responsive project thumbnail variants; do not load full-resolution desktop screenshots for small cards.
- Use click-to-load previews for videos and iframes, with lightweight posters. Avoid loading hidden stock media by default.
- Encode reel videos for web playback; use a sensible resolution/bitrate per screen and test slower connections. Do not default to 4K for every visitor.

### 10.3 Rendering and interaction performance

- Static-render portfolio cards and case study content. Avoid repeated full-DOM rewrites for simple filtering where hiding/showing elements is sufficient.
- Use event delegation for dynamically rendered items and cursor states; eliminate duplicate listeners.
- Avoid permanent GPU promotion of many big surfaces. Profile scroll effects, shadows and backdrop blur; use plain backgrounds on constrained devices if needed.
- Recalculate ScrollTrigger positions after intentional layout changes, images and fonts settle, without refreshing on every frame.
- Remove stale code (`#case-modal` selectors if no such component exists, unused `.work-card`, unused configs, unused reel progress). Verify before deleting.
- Split modules so contact, navigation and work functionality do not depend on an animation script succeeding.

### 10.4 Proposed performance acceptance targets

| Metric | Goal |
|---|---|
| LCP | ≤ 2.5 seconds at 75th percentile in real-user data when sufficient data exists |
| INP | ≤ 200 ms at 75th percentile |
| CLS | ≤ 0.1 at 75th percentile |
| Lighthouse mobile performance | Aim for 90+, subject to media and repeatable test conditions |
| Lighthouse accessibility / SEO | Aim for 95+; manual verification still required |
| Initial compressed transfer | Aim for ≤ 750 KiB excluding user-initiated videos, adjust after actual asset inspection |
| Initial compressed JS | Aim for ≤ 150 KiB where practical |
| Project cover | Aim for 50–180 KiB per responsive variant, quality permitting |
| Loading experience | Content and core navigation accessible without mandatory intro |

Measure baseline and after changes under identical conditions. Use mobile throttling and repeated runs; report median lab results, network transfer, long tasks, dropped frames and real-user metrics when available. Do not treat Lighthouse lab TBT as a direct measurement of field INP.

## 11. Technical SEO, discoverability and social sharing

A portfolio that offers SEO should demonstrate clean technical fundamentals on its own pages.

- Add unique concise `<title>` and meta description; the existing title is descriptive but lengthy. Suggested homepage title: `Ayush Tiwari — Web Developer, Video Editor & SEO` (adapt if videography needs explicit inclusion). Suggested description: `Explore my websites, video editing, videography and technical SEO work. View projects or get in touch about yours.`
- Set canonical URLs only after production domain is confirmed. Verify HTTPS and preferred host redirects.
- Add Open Graph and social card title, description, URL and real preview image; test how links look when shared.
- Add favicon, apple-touch icon if appropriate and a consistent site mark.
- Use crawlable project pages with meaningful unique headings, metadata, descriptions and internal links; not only JavaScript overlays.
- Create XML sitemap and robots.txt in the actual deployed project. Ensure useful pages are indexable; protect drafts/staging appropriately. Neither file was supplied, so their deployment status is unknown.
- Add accurate `Person` and `WebSite` structured data. Consider `CreativeWork` or `VideoObject` only for actual relevant projects/videos with required real metadata. Add `sameAs` only for verified public profiles.
- Use descriptive anchor text and image alt text. Do not keyword-stuff headings or create thin city/service pages.
- Include factual author identity, project roles, dates, real evidence and clear contact information. These help human readers and machine extraction without requiring speculative AI-targeted markup.
- Set up Search Console for verified domain, check indexing, sitemap, mobile experience and query performance. Configure analytics only if useful and consent/privacy requirements are met.
- Track actual organic inquiries and portfolio visits; rankings, AI Overview inclusion and citations are not guaranteed.

## 12. Functional reliability, security and privacy

### 12.1 Inquiry backend contract

Recommended minimal payload (adapt to actual backend):

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "services": ["web"],
  "message": "Project brief",
  "timeline": "optional",
  "projectUrl": "optional"
}
```

- Validate field types, lengths, email and allowed service values server-side. Use a suitable mail/lead provider or server function. Handle provider errors and rate limits.
- Rate-limit submissions, use a honeypot or accessible abuse protection, and protect against email header injection. Apply origin/CSRF controls when relevant to the authentication model.
- Store only necessary data, restrict access and define retention. Do not send message bodies, email addresses or names to analytics tools.
- Implement timeouts, retry behavior, duplicate protection where useful and clear error messages. Test real inbox receipt separately from HTTP success.
- Never include API secrets or credentials in client JS, repository or public environment variables.

### 12.2 Frontend security and robust state

- `innerHTML` currently consumes hardcoded data. If loading external project content later, use safe DOM construction/textContent or trusted sanitization. Do not interpolate untrusted markup.
- Allowlist valid HTTPS repository/live URLs before assigning them. Retain `noopener noreferrer` for new-tab links.
- Use a meaningful Content Security Policy, moving inline code or applying appropriate nonces/hashes; start in report-only mode and test actual assets. Configure other appropriate hosting headers, including content-type protection, referrer policy and frame protection for the portfolio itself where appropriate.
- Review third-party scripts, licenses and pinned versions; add integrity where appropriate if retaining CDN assets. No specific vulnerability scan was performed.
- Keep project previews opt-in and privacy-conscious; sandbox embeds with least permissions. Do not embed private dashboards or credentials.
- Use a single state controller for menu, project, showreel, matcher, filters and overlays. Ensure scroll locks are restored on every exit path.
- Contact data must not be stored in browser storage by default; any draft persistence requires careful scope and explicit rationale.
- Verify images and client work are authorized for public portfolio use. Redact analytics, private repo content and identifiable customer data.

## 13. New features — prioritized by actual value

| Feature | Priority | Implementation / purpose |
|---|---|---|
| Real working inquiry form | P0 | Backend delivery, validation, failure and success states |
| Actual film showreel | P0 if advertised | Optimized media, controls, accessible modal or inline player |
| Shareable project detail pages | P1 | Stable slugs, SEO, browser history and project-specific metadata |
| Curated featured projects | P1 | Real covers, concise role and evidence |
| Correct service filters | P1 | Multi-category project model, empty states and accessible selection |
| Direct email and verified profiles | P1 | Low-friction contact and credibility |
| SEO case study evidence | P1 | Before/after audit visuals, verified fixes and measurements; obtain permission |
| Media portfolio gallery | P1 | Real video clips, thumbnails, stills, categories and roles |
| Short About section | P2 | Personal working style and relevant skills |
| Downloadable CV / portfolio PDF | P2 | Recruiter-friendly real asset, if supplied |
| Project brief prefill | P2 | Carry matcher/category selection to form |
| Image comparison | P2 | Website redesign or color grading before/after; keyboard-operable and labelled |
| Responsive project preview | P2 | Desktop/mobile screenshots or opt-in live embed; no fake controls |
| Related work and previous/next navigation | P2 | Useful discovery across projects |
| Project links sharing | P2 | Copy URL / native Web Share with fallback |
| FAQ | P2 | Only genuine client questions: process, deliverables, revisions, timing |
| Availability / booking link | P2 | Verified status and scheduling account, no artificial scarcity |
| Pricing or indicative scope | P2 | Publish only approved rates and clear assumptions |
| Accessibility motion toggle | P2 | Optional user override, default respects OS setting |
| Search and saved filters | P2/P3 | Useful only once archive is large enough |
| Theme switch | P3 | Optional; requires full design/contrast testing in both modes |
| Project archive / experiments | P3 | Separate prototypes from professional work |
| Small technical articles | P3 | Original, useful write-ups, not AI-generated SEO filler |
| Analytics event instrumentation | P2 | Measure CTA, case-study, reel, form outcomes without personal data |

Avoid adding a login system, AI chatbot, admin dashboard, excessive interactive 3D scene or complex CMS just to display a small portfolio. Use an existing CMS only if maintenance needs justify it.

## 14. Maintainability and implementation architecture

Do not migrate to Next.js or React automatically. This is a small portfolio; a static site with a production build and reusable modules may be enough. Use a larger framework only if project routes, content editing and deployment requirements justify it.

Suggested structure (illustrative):

```text
portfolio/
├── index.html
├── work/
│   └── [project-slug]/index.html
├── src/
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── components.css
│   │   └── motion.css
│   ├── scripts/
│   │   ├── navigation.js
│   │   ├── portfolio.js
│   │   ├── matcher.js
│   │   ├── overlays.js
│   │   ├── contact.js
│   │   └── motion.js
│   └── data/projects.json
├── public/
│   ├── images/
│   ├── media/
│   ├── fonts/
│   ├── robots.txt
│   └── sitemap.xml
├── tests/
├── package.json
└── README.md
```

- Single source of truth for project categories and project metadata. Generate cards/routes from the same data at build time.
- Use stable slug, title, categories, type, role, year, summary, actual cover, gallery, highlights, stack, verified outcomes, external links and publication status. Distinguish repository URL from live demo.
- Use TypeScript or JSDoc for data validation if appropriate, but don't add complexity solely for typing.
- Keep UI states explicit and reusable. Remove legacy IDs/selectors after verifying references.
- Adopt formatter/linter, a reproducible build, lockfile, README setup and deployment documentation.
- Keep private configuration server-side and use environment variable examples without secrets.
- Use small reviewable Git commits by concern, not a single sweeping redesign.

## 15. Implementation roadmap and acceptance checklist

### Phase 1 — Release blockers (P0)

- [x] Real contact delivery or honest direct-email-only fallback; no simulated success. *(Implemented validated `mailto:` composition + persistent status + Copy Brief fallback; server endpoint/email ownership still pending owner configuration.)*
- [x] Add real showreel section/opener/player, or remove unavailable links and claims. *(Removed broken `#showreel` links and placeholder `#reel-modal` until real video assets are supplied.)*
- [x] Eliminate mandatory loading lock and guarantee recovery on GSAP failure. *(Removed `body.is-loading` and blocking preloader; added `hasGsap`/`hasScrollTrigger` and `Lenis` guards.)*
- [x] Ensure core content and links work without animations and ideally without JS. *(Hero and sections visible by default; added `<noscript>` contact fallback in `#portfolio-grid`; full static work cards scheduled for Phase 4.)*
- [x] Check anchor references, invalid selectors, console errors and basic mobile navigation. *(Verified 14/14 checks via Playwright + Edge: 0 broken `#hash` links, 0 console/page errors, drawer `inert`/Escape/focus verified, `.portfolio-card` filter selector fixed.)*

**Acceptance:** No visible broken action, no fake confirmation, no permanently blocked page. Test both contact success and controlled failure.

### Phase 2 — Content and information architecture (P1)

- [x] Add readable identity H1 and hero intro; correct mode action destinations. *(Added stable `<h1>Ayush Tiwari</h1>` + intro line; made `AYUSH/FILMS/GROWTH` decorative `aria-hidden="true"`; mode switcher updates intro, CTA label, and `href` atomically.)*
- [x] Reorder homepage to place relevant work early. *(Reordered to Hero → Selected Work → Services → About → Project Matcher → Contact.)*
- [x] Remove duplicate field/service content or replace it with distinct evidence. *(Removed duplicate `#field-*` strips and added distinct `#about` working process + direct service links; unified 4 service cards.)*
- [x] Audit all 13 project entries, reclassify software tools and curate strongest work. *(Audited against live Vercel/GitHub state: kept 8 live web projects with verified 200 URLs, reclassified `Cinemaze` to `web`, moved `Playlist Downloader` and `Stock Market Analyser` to `tools`, removed 404/empty entries `Safe-Her`, `Fit`, `Vikas`; added honest empty states for `Video & Film (0)` and `SEO (0)`.)*
- [x] Replace gradient cover placeholders with authentic visual assets where available. *(Captured real `960x600` WebP screenshots of all 8 live deployed projects into `images/projects/`.)*
- [x] Add role/scope/outcomes and source/live links to project details. *(Added `role` and `type` metadata line + live links; per explicit user instruction in session, omitted GitHub repo links.)*
- [x] Add actual video and SEO evidence only after assets/permission are provided. *(Kept honest empty states and contact inquiry prompts until owner supplies video reels and redacted SEO audit artifacts.)*
- [x] Remove fake stats and unverified availability/response claims. *(Removed `4 Core Services / 24h Reply Time / Q4/Q1 Booking Now` stats, 24h reply claim, and drawer `Available for Q4/Q1` label.)*

**Acceptance:** A first-time visitor can identify services and find authentic, relevant work without guessing. Empty categories are handled honestly.

### Phase 3 — Interaction, accessibility and responsiveness (P1)

- [x] Semantic project links, filter pressed state, keyboard and touch support. *(Project cards converted to semantic links; filter buttons use `aria-pressed` and `role="group"` with `aria-live` count updates; interactive controls sized `>= 44px` height/target.)*
- [x] Drawer/dialog focus, escape, inert state, scroll restoration and deep linking. *(Added `inert` background locking, Tab focus trap, Escape closing, focus restoration, `history.pushState`/`popstate` `#project=<slug>` deep linking, and opt-in sandboxed iframe preview.)*
- [x] Correct accessible dropdown implementation or native selects. *(Replaced buggy `.custom-select` DOM wrapper with accessible native `<select>` controls preserving `<label for>` and native keyboard/mobile picker behavior.)*
- [x] Functional matcher rules and form prefill; explicit timeline trade-offs. *(Implemented rule-based scope logic with tight-timeline trade-offs, editing-only vs shoot distinction, Reset button, and automatic contact form checkbox/brief prefill.)*
- [x] Improve contrast, headings, focus indicators, live regions and media alternatives. *(Added skip link, `:focus-visible` outlines, higher-contrast muted labels, `aria-live` status regions, and explicit image dimensions/alts.)*
- [x] Validate viewport grid, short screens, zoom and long strings. *(Tuned `.hero-wordmark` clamp for 6-letter `GROWTH`; verified 0 horizontal overflow across `320px`, `390px`, `768px`, `1024px`, `1440px`, and `2560px`.)*
- [x] Add reduced-motion behavior; prevent repeated listener accumulation. *(Added `prefers-reduced-motion` CSS + dynamic JS listener, replaced per-element cursor bindings with delegated events, switched cursor to `translate3d` with idle-stop RAF.)*

**Acceptance:** Complete a project browse and inquiry journey with keyboard alone and on a narrow phone. No hidden controls in tab order, no focus loss, no unintended background scroll.

### Phase 4 — Production engineering and SEO (P1)

- [x] Move to compiled Tailwind and pinned dependencies. *(Added `package.json`, `package-lock.json`, `tailwind.config.js`, `src/styles/input.css`, compiled `assets/styles.css`, and local pinned `assets/vendor/{gsap,ScrollTrigger,lenis}.min.js`.)*
- [x] Static-render meaningful work content and create shareable case-study routes. *(Added `src/data/projects.json` + `scripts/build.mjs` generating static cards in `index.html` and 10 standalone `/work/<slug>/index.html` pages; verified with JS disabled.)*
- [x] Optimize images, portrait, fonts and media embeds after receiving source assets. *(Converted 11.03 MB `subject.gif` to 402 KiB `images/subject.webp` + 19.2 KiB `images/subject-still.webp` with `<picture>` reduced-motion fallback; reduced measured raw page transfer from 11,617.6 KiB to 907.9 KiB and wall load from 983.7ms to 421.0ms locally.)*
- [x] Profile motion, reduce paint/layout cost and record before/after performance. *(Removed runtime Tailwind CDN compiler, extracted deferred `assets/main.js`, trimmed scroll-scrub overhead, recorded before/after Playwright timings.)*
- [x] Add accurate metadata, favicon, OG, canonical and schema; check sitemap/robots at deployment. *(Added concise `<title>`, `<meta name="description">`, OG/Twitter tags, SVG favicon, JSON-LD `Person`+`WebSite`, `robots.txt`, and `sitemap.xml`; canonical and production indexing remain pending custom domain confirmation.)*
- [x] Implement privacy-conscious submission security and configure hosting headers. *(Added `vercel.json` security headers including CSP `script-src 'self'`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`; server-side inquiry endpoint remains pending owner backend/provider choice.)*
- [x] Verify project/live/repo URLs, deployment settings and indexing. *(Probed all project URLs; dropped broken 404 entries and checked Vercel deployment configs; live indexing check pending deployment.)*

**Acceptance:** Reproducible production build, meaningful initial HTML, no critical console errors, documented measurements and working links. Do not claim a performance target is achieved until measured.

### Phase 5 — Visual polish and selective expansion (P2/P3)

- [x] Consolidate color, spacing, type, radius, elevation and motion tokens. *(Defined `:root` CSS custom properties in `src/styles/input.css`, eliminated synthetic `font-extrabold`/`font-black` weights in favor of real Josefin Sans `700` (`font-bold`) with `font-synthesis-weight: none`.)*
- [x] Refine hero media, unique brand mark and original imagery. *(Switched hero portrait to `<picture>` serving 402 KiB animated `images/subject.webp` with 19.2 KiB `images/subject-still.webp` reduced-motion fallback; kept geometric emblem & wordmark.)*
- [x] Improve transitions only after stable functionality. *(Unified CSS transition curve `--ease-out-expo`, subtle GSAP hero/section reveals only when `prefers-reduced-motion` is off.)*
- [x] Add approved CV, profile links, optional FAQ, genuine comparison and sharing features. *(Added accessible `<details>`/`<summary>` FAQ section, Web Share / Copy Link button, and Prev/Next project navigation on both dialog and static `/work/<slug>/` routes; omitted CV/social links pending owner-supplied assets and approvals.)*
- [x] Remove unused code, dead animations and orphaned styles; document maintainability. *(Removed unused `.will-scale`, `.scale-reveal-section`, `.animate-float-delayed`, `.matcher-btn`, `#case-modal`, `.work-card`, and `.custom-select*`; added `README.md`.)*
- [x] Final anti-slop pass on every heading, card, state and copy block. *(0 matches across `index.html` and `assets/main.js` for AI-slop terms; all headings, empty states, and inquiry messages verified concise and honest.)*

**Acceptance:** A consistent, uncluttered, original visual system, with no nonfunctional controls and no unnecessary decorative UI.

## 16. QA test matrix

| Test | Expected result |
|---|---|
| First visit with JS enabled | Core content visible promptly, no mandatory lock |
| Disable GSAP/Lenis or block external CDN | Static content, navigation and contact fallback remain available |
| Disable JS | Essential portfolio and contact links remain visible after static-render refactor |
| Missing portrait/thumbnail | Layout remains stable; useful fallback, no broken-image clutter |
| All/Web/Video/SEO filters | Correct classification, count, empty state, keyboard access |
| Rapidly switch filters/modes | No queued stale transitions or duplicate events |
| Open project then press browser back | Restores prior page, filter, scroll and focus |
| Open repo-only project | Correct repository action; no blank preview |
| Open blocked/unavailable iframe | Clear external-link alternative, no reliance on inaccessible iframe |
| Open/close menu or modal via keyboard | Correct focus, Escape, background inertness and scroll restore |
| Open/close reel | Real playback; playback stops on close |
| Dropdown Tab/arrow/Enter/Escape | Correct accessible name, focus and selection; closed options unfocusable |
| Matcher permutations | Relevant deliverables/constraints for each combination; contact prefill |
| Submit valid inquiry | Real backend response and persistent confirmation; inbox receipt verified separately |
| Submit invalid inquiry | Helpful associated field errors; no fake success |
| Server error/offline | Preserve values and offer retry/email |
| Repeated submit | No unintended duplicate deliveries |
| Copy email with clipboard blocked | Accurate failure fallback, no false success |
| Reduced motion enabled | Static/reduced motion behavior, no forced smooth scroll |
| 320px, 390px, 768px, 1024px, 1440px, 3440px | No accidental clipping, overflow or inaccessible controls |
| 200% zoom and text enlargement | Readable layout and working controls |
| Chrome, Firefox, Edge, Safari/iOS, Android | Critical flows and media playback work on supported devices |
| Social share and direct project URL | Correct title/preview and directly reachable case study |
| Accessibility and performance audit | Record actual findings; fix regressions and retest |

Suggested tools: browser DevTools, Lighthouse, axe, Playwright (or equivalent), HTML validator, manual keyboard/screen-reader checks, Search Console after deployment. Use test assets and mock server only during development; remove demo artifacts from production.

## 17. Assets and information still required from the owner

- Actual `subject.gif` and original portrait/media files (for optimization and static fallback).
- Desktop/mobile project screenshots, actual videos/reels and permission to publish each.
- Verified project roles, dates, category, completion status and measured results where applicable.
- Working showreel source and individual video project files or URLs.
- Approved SEO case studies and redacted measurement evidence.
- Confirmed production domain, email ownership, inquiry delivery provider and deployment configuration.
- Approved professional links, CV, availability, pricing and contact preferences, if these will be published.

Until supplied, use an honest empty state, hide unavailable features or leave an explicit internal TODO. Never invent media or facts.

## 18. Ready-to-use implementation prompt for VS Code / Antigravity CLI

```text
Read PORTFOLIO_IMPROVEMENT_REPORT.md and inspect the actual project files.
Treat this as a prioritized engineering backlog, not permission to rebuild the
site indiscriminately. First confirm findings against the current code and
identify available assets. Preserve the sage/lime identity, oversized editorial
wordmark, personal portrait and the existing working features unless a specific
improvement requires a change.

Use relevant installed UI/UX, anti-slop, accessibility, motion, performance,
security and SEO skills where appropriate. Do not force every skill onto every
task. Implement phase 1 before cosmetic enhancements, then work through phases
2–5 in small reviewable changes. Keep the current stack unless migration is
justified by project requirements. Do not invent media, testimonials, metrics,
credentials, client claims, pricing, availability or backend configuration.

Replace fake or incomplete UI with real functionality or an honest fallback.
Use actual work as the visual focus. Avoid repeated cards, gratuitous gradients,
marketing filler, decorative badges, unnecessary glass effects and animation
that hinders navigation. Keep copy concise and human. Ensure mobile and keyboard
usability, reduced-motion handling, correct filter state, stable project links,
robust form submission and graceful dependency failure.

For each phase: identify files changed, implement fixes, run applicable tests,
record actual results and remaining blockers, and check for regressions. Never
claim a feature, integration, performance score or accessibility compliance has
been verified unless tested. Update the checklist as work progresses. Stop and
flag missing media, credentials or owner approvals rather than fabricating them.
```

## 19. Final release criteria

- Website identifies the person and services immediately.
- Portfolio is supported by authentic relevant work rather than decorative placeholders.
- Contact and advertised showreel functionality are real and tested.
- Every navigation link and interactive control has a valid destination/action.
- Content remains usable across viewport sizes, keyboard navigation and reduced motion.
- Performance, accessibility and SEO claims are supported by recorded evidence.
- No fabricated metrics, generic marketing filler or unfinished developer instructions appear in the public UI.
- Changes are documented, reversible and maintainable.

**Audit conclusion:** Prioritize working functionality and authentic project evidence before visual polish. The strongest upgrade will be a portfolio that looks unmistakably personal, demonstrates all four disciplines accurately, and makes it easy for a visitor to see relevant work and get in touch.
