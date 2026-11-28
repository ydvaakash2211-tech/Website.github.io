# Assessment map: marking sheet vs. this project

Source: OTHM Level 4 Diploma in Information Technology (Q/N 610/1191/5), Web and Mobile Applications (H/650/3385). Result: REFER on all four learning outcomes.

**Unresolved administrative point (do not change silently):** the assessor says your cover sheet lists unit reference J/650/3386 while the marking sheet shows H/650/3385. Ask your study centre which is correct. (Your earlier cover sheet also mentioned MQF Level 5; the marking sheet says OTHM Level 4.)

| AC | Assessor finding | What this project can provide | What YOU still need to write or capture |
|---|---|---|---|
| 1.1 | No theory on modern web/mobile technologies and frameworks | Practical example: this site uses HTML5, CSS3 (grid, flexbox, custom properties), vanilla ES5/ES6 JavaScript, no framework | Your own explanation of modern technologies and frameworks, with references |
| 1.2 | No evaluation of impact on design, functionality, management | Real trade-off to discuss: hand-coded site vs. framework/CMS (what was easy, what was repetitive) | Your own evaluation |
| 1.3 | No review of design impact on search results | SEO features actually implemented (below) | Your own review linking design choices to rankings |
| 1.4 | No SEO ranking techniques | Same list | Your own explanation of techniques |
| 2.1 | No design flexibility, performance, functionality, UX/UI concepts | Examples: responsive grid, small file sizes (below), validation messages, navigation | Your own explanations |
| 2.2 | No evaluation of tools, techniques, languages | The tools you used (VS Code, Live Server, Git/GitHub Pages if used) | Your own evaluation |
| 2.3 | No CMS evaluation | None: this site does not use a CMS | Your own CMS evaluation (e.g. WordPress), clearly separate from this project |
| 2.4 | No platform considerations | GitHub Pages is a hosting platform you can discuss if you deployed there | Your own explanation |
| 3.1 | No multimedia creation tools | Site uses photographs (stock); no video/audio | Your own description of tools |
| 3.2 | No regulatory/ethical considerations | Examples: image licensing register (IMAGE-CREDITS.md), fictional-content labelling, demo forms that store nothing (privacy) | Your own discussion (copyright, licensing, GDPR, accessibility law, consent), with references |
| 4.1 | Strongly evidenced | Keep your existing wireframes unchanged | Nothing; keep as is |
| 4.2 | Needs clearer implementation evidence | Folder structure, code, features, this repository | Real screenshots (desktop + mobile) saved in docs/screenshots/, code explanations in your words, feature-to-requirement table using YOUR requirement IDs |
| 4.3 | No executed KPA test plan | Plan and automated results: docs/KPA-TEST-PLAN.md, tests/TEST-LOG.md | Execute the pending manual tests and record real results |
| 4.4 | No evaluation, defects, retests | Defect log with fixes and retest status in docs/KPA-TEST-PLAN.md | Final evaluation against your requirements, after the manual tests |

## SEO features actually present in the code
`lang="en"`; unique `<title>`; meta description; Open Graph tags; one `<h1>` with ordered headings; semantic landmarks (`header`, `nav`, `main`, `section`, `footer`); alt text on all 17 images; descriptive link text; viewport meta tag; `loading="lazy"` and `decoding="async"` on images; width/height on images; FAQ content in `<details>`. Also added to the project files: canonical URL, `sitemap.xml`, `robots.txt` (written for https://ydvaakash2211-tech.github.io/Website.github.io/), and `noindex` on the demo login page. These are not live until you upload them to GitHub, and I have not verified the live site. **Not implemented:** structured data, multiple content pages. Do not describe these as done.

## Measured facts (this build)
index.html 20,679 bytes; style.css 11,290; script.js 11,267; LoginForm.html 1,595. No `fetch`, `XMLHttpRequest`, `sendBeacon`, `localStorage`, `sessionStorage` or cookies in script.js; no form has an `action`. No `console.*` calls.
