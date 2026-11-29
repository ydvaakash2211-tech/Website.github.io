# Test log

Run date: 2026-11-28. Environment: Node + jsdom (simulated DOM, not a real browser). TZ for tests: America/New_York.

## Automated results

| ID | Area | Test | Status | Actual result |
|---|---|---|---|---|
| H1 | HTML | No duplicate IDs (index + login) | Pass | duplicates: 0 / 0 |
| H2 | Navigation | All in-page links point to an existing ID | Pass | all resolved |
| H3 | Accessibility | Every image has alt text | Pass | 17 images |
| H4 | SEO | Title, meta description, single h1 | Pass | checked |
| H5 | Files | Linked CSS/JS/login files exist | Pass | ok |
| S1 | SEO | Canonical URL, sitemap.xml and robots.txt present and consistent | Pass | files checked locally; NOT verified on the live site |
| C1 | Content | Fictional labelling: banner, 4 doctor badges, hero note, footer disclaimer | Pass | 4 doctor badges |
| I1 | Images | Each image has a local path plus remote fallback | Pass | 17/17 |
| I2 | Images | Licensed LOCAL image files present | OPEN | 0/17 local files present; site is using remote Unsplash fallback. Licences/photographers unverified. |
| I3 | Images | Error fallback chain: local -> remote -> placeholder | Pass | remote step true, placeholder step true |
| F1 | Forms | Contact: empty submit shows errors and focuses first invalid field | Pass | active=contactName |
| F2 | Forms | Contact: success message is not misleading (says NOT sent) | Pass | Demonstration only: your message passed validation but was NOT sent, and nobody will reply. |
| F3 | Forms | Appointment: invalid phone rejected | Pass | Enter an 8-digit Maltese number, e.g. 9912 3456. |
| F4 | Forms | Appointment: past date rejected | Pass | Choose today or a future date. |
| F5 | Forms | Appointment: valid data accepted, message says nothing booked | Pass | Demonstration only: your details passed validation. No appointment has been booked. |
| D1 | Forms | Date validation uses LOCAL date (local 27 Nov 23:30 = 28 Nov UTC): local today accepted, yesterday rejected; min attr = 2026-11-27 | Pass | today accepted: true, yesterday rejected: true |
| F6 | Forms | Doctor "Book" button pre-selects doctor | Pass | Dr. Mark Farrugia, Paediatrics |
| F7 | Forms | Newsletter is a <form> with a label and submit button | Pass | form/label/submit present |
| F8 | Forms | Newsletter: invalid email rejected with field error | Pass | Please correct the email address. |
| F9 | Forms | Newsletter: valid email message says NOT subscribed | Pass | Demonstration only: the email format is valid, but you have not been subscribed. |
| A1 | Accessibility | Popup opens: focus moves to Close, background made inert | Pass | active=closeInfoModal, inert=true |
| A2 | Accessibility | Tab from last control wraps to first (focus trap) | Pass | active=closeInfoModal |
| A3 | Accessibility | Shift+Tab from first control wraps to last | Pass | active=modalBookLink |
| A4 | Accessibility | Escape closes popup, restores focus to opener, removes inert | Pass | active=openInfoModal |
| N1 | Navigation | Hamburger opens drawer, focus moves inside, aria-expanded=true | Pass | active=drawerClose |
| N2 | Navigation | Escape closes drawer and returns focus to hamburger | Pass | active=menuToggle |
| F10 | Forms | Login: invalid input shows both errors | Pass | both visible |

Summary: 26 pass, 0 fail, 1 open.

## Pending / not executed

- Responsive screenshots at 320/375/768/1024/1366px (no browser available in this environment)
- Horizontal-scroll and overlap check in a real browser
- Real keyboard/screen-reader testing of popup and drawer (jsdom only simulates events; CSS visibility of the closed drawer is untested)
- Cross-browser testing (Chrome, Firefox, Safari, Edge)
- Lighthouse performance / accessibility / SEO scores
- Whether each Unsplash photo loads and matches its slot
- Licensed local images and photographer credits (IMAGE-CREDITS.md)
- GitHub Pages deployment test (live site, sitemap.xml and robots.txt URLs, GitHub repo currently lacks LoginForm.html and images/)
- Usability testing with real users
- Colour-contrast audit
