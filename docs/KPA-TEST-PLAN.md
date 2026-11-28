# KPA-based test plan, results and defect log (AC4.3 and AC4.4 evidence)

Key performance areas (KPAs): functionality, usability, accessibility, responsiveness, compatibility, performance, privacy/security, reliability, content/SEO.

Status key: **Pass** = executed and passed; **Pending** = NOT yet executed (do not report a result); **Open** = known gap.
Automated tests ran in Node + jsdom (a simulated DOM, not a real browser). Full output: tests/TEST-LOG.md (25 pass, 0 fail, 1 open).

| Test ID | KPA | Test description | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| T01 | Functionality | Contact form: empty submit | Errors shown, first invalid field focused | As expected | Pass (automated) | TEST-LOG F1 |
| T02 | Functionality | Contact form: valid submit | Message says it was NOT sent | As expected | Pass (automated) | TEST-LOG F2 |
| T03 | Functionality | Appointment: invalid phone / past date | Field errors shown | As expected | Pass (automated) | TEST-LOG F3, F4 |
| T04 | Functionality | Appointment: valid data | Message says nothing booked | As expected | Pass (automated) | TEST-LOG F5 |
| T05 | Functionality | Local-date validation near midnight (simulated clock) | Local today accepted, yesterday rejected | As expected | Pass (automated) | TEST-LOG D1 |
| T06 | Functionality | Doctor "Book" pre-selects doctor | Select shows chosen doctor | As expected | Pass (automated) | TEST-LOG F6 |
| T07 | Functionality | Newsletter form valid/invalid | Errors / "not subscribed" message | As expected | Pass (automated) | TEST-LOG F7-F9 |
| T08 | Functionality | Login demo validation | Both errors on bad input | As expected | Pass (automated) | TEST-LOG F10 |
| T09 | Navigation | In-page links resolve to IDs | No missing targets | None missing | Pass (automated) | TEST-LOG H2 |
| T10 | Navigation | Smooth scrolling and active anchors in browser | Page scrolls to each section | | Pending | Manual |
| T11 | Accessibility | Popup focus, trap, Escape, focus return | As specified | As expected in simulation | Pass (automated); real keyboard test Pending | TEST-LOG A1-A4 |
| T12 | Accessibility | Drawer open/close focus | Focus moves in, returns on close | As expected in simulation | Pass (automated); real keyboard test Pending | TEST-LOG N1, N2 |
| T13 | Accessibility | Closed drawer not reachable by Tab | Links skipped when closed | | Pending | Manual (Tab through page at mobile width) |
| T14 | Accessibility | Screen reader pass (NVDA/VoiceOver) | Labels and messages announced | | Pending | Manual |
| T15 | Accessibility | Colour contrast audit | WCAG AA ratios | | Pending | Lighthouse or WebAIM checker |
| T16 | Accessibility | Every image has alt text | 17/17 | 17/17 | Pass (automated) | TEST-LOG H3 |
| T17 | Responsiveness | Layout at 320px | No horizontal scroll or overlap | | Pending | Screenshot docs/screenshots/320.png |
| T18 | Responsiveness | Layout at 375px | Same | | Pending | docs/screenshots/375.png |
| T19 | Responsiveness | Layout at 768px | Same | | Pending | docs/screenshots/768.png |
| T20 | Responsiveness | Layout at 1024px (header breakpoint) | Same | | Pending | docs/screenshots/1024.png |
| T21 | Responsiveness | Layout at 1366px | Same | | Pending | docs/screenshots/1366.png |
| T22 | Compatibility | Chrome, Firefox, Edge, Safari | Same behaviour | | Pending | Manual |
| T23 | Performance | File sizes | Small static files | HTML 20.7 KB, CSS 11.3 KB, JS 11.3 KB | Measured | wc -c |
| T24 | Performance | Lighthouse performance score | Record the real score | | Pending | Lighthouse report |
| T25 | Performance | Images load (local or remote) | 17/17 load | | Pending | Manual / DevTools Network |
| T26 | Privacy | No data sent or stored by scripts | No network or storage calls; no form actions | None found | Pass (static code search) | grep of script.js and HTML |
| T27 | Privacy | Demonstration notices on all four forms | Notice present | Present in code | Pass (static) | index.html, LoginForm.html |
| T28 | Reliability | Image fallback chain | local, then remote, then placeholder | As expected | Pass (automated) | TEST-LOG I3 |
| T29 | Reliability | Licensed local images present | 17/17 | 0/17 | Open | TEST-LOG I2, IMAGE-CREDITS.md |
| T30 | Content/SEO | Title, description, one h1, no duplicate IDs | Present | Present | Pass (automated) | TEST-LOG H1, H4 |
| T31 | Content/SEO | Fictional content labelled | Labels present | Present | Pass (automated) | TEST-LOG C1 |
| T33 | Content/SEO | Canonical, sitemap.xml, robots.txt in project files | Present and consistent | Present (local files only) | Pass (automated) | TEST-LOG S1 |
| T34 | Content/SEO | After upload: live sitemap.xml and robots.txt load on GitHub Pages | Both URLs open | | Pending | Open the URLs in a browser |
| T32 | Usability | 3 to 5 users complete: book a visit, send message, find FAQ | Tasks completed without help | | Pending | Record users and observations |

## Defect log
Defects found in the previous version of this project by code review, with fixes and retest status.

| ID | Defect | Fix | Retest |
|---|---|---|---|
| DEF-01 | Contact success message implied the message was sent and would be answered | Message now says demonstration only, not sent | Pass (T02) |
| DEF-02 | Appointment message implied a request was received | Message now says nothing booked | Pass (T04) |
| DEF-03 | Newsletter was not a form, had no label and claimed a subscription | Proper form, label, field error, honest message | Pass (T07) |
| DEF-04 | Date validation used UTC, wrong near midnight outside UTC | Uses local date | Pass in simulated clock (T05) |
| DEF-05 | Popup had no focus management, trap or focus return | Added | Pass in simulation (T11); real keyboard test Pending |
| DEF-06 | Closed mobile drawer stayed in the tab order | CSS visibility hidden when closed | Pending (T13) |
| DEF-07 | Field errors not linked to inputs | aria-invalid and aria-describedby | Pass (T01) |
| DEF-08 | Fictional content not labelled everywhere | Badges, notes, footer disclaimer | Pass (T31) |
| DEF-09 | Images only from remote links, no licence register | Local-first fallback chain and IMAGE-CREDITS.md | Partly fixed; local files Open (T29) |
| DEF-10 | Header could crowd between 901 and 1024px (suspected from code) | Breakpoint moved to 1024px | Pending (T20) |

## Remaining limitations (for AC4.4)
Manual and browser tests above are pending; no real-user testing; stock photos unverified for licence and subject; single-page site; no backend, so forms are demonstrations only.
