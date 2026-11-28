// Automated checks (jsdom, NOT a real browser). Run: NODE_PATH=<dir with jsdom> node tests/run-tests.js
process.env.TZ = 'America/New_York';
const fs = require('fs'), path = require('path'), { JSDOM } = require('jsdom');
const root = path.join(__dirname, '..'), res = [];
const t = (id, area, desc, ok, actual, status) => res.push({ id, area, desc, status: status || (ok ? 'Pass' : 'FAIL'), actual });
const js = fs.readFileSync(path.join(root, 'js/script.js'), 'utf8');
function load(file, FakeDate) {
  const h = fs.readFileSync(path.join(root, file), 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  const w = new JSDOM(h, { runScripts: 'outside-only' }).window;
  if (FakeDate) w.Date = FakeDate;
  w.eval(js); return w;
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const login = fs.readFileSync(path.join(root, 'LoginForm.html'), 'utf8');
const dupes = s => { const a = [...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); return a.length - new Set(a).size; };
t('H1', 'HTML', 'No duplicate IDs (index + login)', dupes(html) === 0 && dupes(login) === 0, 'duplicates: ' + dupes(html) + ' / ' + dupes(login));
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
const badLinks = [...html.matchAll(/href="#([^"]*)"/g)].map(m => m[1]).filter(a => !ids.includes(a));
t('H2', 'Navigation', 'All in-page links point to an existing ID', badLinks.length === 0, badLinks.length ? 'Missing: ' + badLinks : 'all resolved');
const imgs = [...html.matchAll(/<img [^>]*>/g)].map(m => m[0]);
t('H3', 'Accessibility', 'Every image has alt text', imgs.every(i => /alt="[^"]+"/.test(i)), imgs.length + ' images');
t('H4', 'SEO', 'Title, meta description, single h1', /<title>.+<\/title>/.test(html) && /name="description"/.test(html) && (html.match(/<h1/g) || []).length === 1, 'checked');
t('H5', 'Files', 'Linked CSS/JS/login files exist', ['css/style.css', 'js/script.js', 'LoginForm.html'].every(f => fs.existsSync(path.join(root, f))), 'ok');
const BASE = 'https://ydvaakash2211-tech.github.io/Website.github.io/';
t('S1', 'SEO', 'Canonical URL, sitemap.xml and robots.txt present and consistent', html.includes('rel="canonical" href="' + BASE + '"') && fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('<loc>' + BASE + '</loc>') && fs.readFileSync(path.join(root, 'robots.txt'), 'utf8').includes(BASE + 'sitemap.xml') && /noindex/.test(login), 'files checked locally; NOT verified on the live site');
const fict = (html.match(/class="badge-fictional">Fictional profile</g) || []).length;
t('C1', 'Content', 'Fictional labelling: banner, 4 doctor badges, hero note, footer disclaimer', /demo-banner/.test(html) && fict === 4 && /hero-note/.test(html) && /footer-disclaimer/.test(html), fict + ' doctor badges');
// images
const remote = imgs.filter(i => /data-remote="https:/.test(i) && /src="images\//.test(i)).length;
t('I1', 'Images', 'Each image has a local path plus remote fallback', remote === imgs.length, remote + '/' + imgs.length);
const present = imgs.filter(i => fs.existsSync(path.join(root, i.match(/src="([^"]+)"/)[1]))).length;
t('I2', 'Images', 'Licensed LOCAL image files present', present === imgs.length, present + '/' + imgs.length + ' local files present; site is using remote Unsplash fallback. Licences/photographers unverified.', present === imgs.length ? 'Pass' : 'OPEN');
{ const w = load('index.html'), img = w.document.querySelector('img');
  img.dispatchEvent(new w.Event('error')); const s1 = img.src === img.getAttribute('data-remote');
  img.dispatchEvent(new w.Event('error')); t('I3', 'Images', 'Error fallback chain: local -> remote -> placeholder', s1 && img.src.startsWith('data:image/svg'), 'remote step ' + s1 + ', placeholder step ' + img.src.startsWith('data:')); }

const w = load('index.html'), $ = i => w.document.getElementById(i), sub = f => f.dispatchEvent(new w.Event('submit', { cancelable: true }));
const set = o => Object.entries(o).forEach(([k, v]) => $(k).value = v);
// contact
sub($('contactForm'));
t('F1', 'Forms', 'Contact: empty submit shows errors and focuses first invalid field', $('contactStatus').className.includes('is-error') && w.document.activeElement === $('contactName') && $('contactName').getAttribute('aria-invalid') === 'true', 'active=' + w.document.activeElement.id);
set({ contactName: 'Ann', contactEmail: 'a@b.mt', contactSubject: 'Hi', contactMessage: 'Hello there, testing.' }); sub($('contactForm'));
const cm = $('contactStatus').textContent;
t('F2', 'Forms', 'Contact: success message is not misleading (says NOT sent)', /NOT sent/.test(cm) && !/will reply|Message sent/i.test(cm.replace('nobody will reply', '')), cm);
// appointment
const local = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const future = local(new Date(Date.now() + 864e5 * 3));
set({ patientName: 'Ann Borg', patientEmail: 'a@b.mt', patientPhone: '12345678', patientDoctor: 'Dr. Joseph Borg, Neurology', patientDate: future }); sub($('appointmentForm'));
t('F3', 'Forms', 'Appointment: invalid phone rejected', $('patientPhoneError').classList.contains('is-visible'), $('patientPhoneError').textContent);
set({ patientPhone: '9912 3456', patientDate: '2020-01-01' }); sub($('appointmentForm'));
t('F4', 'Forms', 'Appointment: past date rejected', $('patientDateError').classList.contains('is-visible'), $('patientDateError').textContent);
set({ patientDate: future }); sub($('appointmentForm'));
t('F5', 'Forms', 'Appointment: valid data accepted, message says nothing booked', /No appointment has been booked/.test($('appointmentStatus').textContent), $('appointmentStatus').textContent);
// local-date bug: clock = 28 Nov 04:30 UTC = 27 Nov 23:30 in New York
const RealDate = Date, FIXED = '2026-11-28T04:30:00Z';
class FakeDate extends RealDate { constructor(...a) { a.length ? super(...a) : super(FIXED); } static now() { return new RealDate(FIXED).getTime(); } }
{ const w2 = load('index.html', FakeDate), g = i => w2.document.getElementById(i), s2 = () => g('appointmentForm').dispatchEvent(new w2.Event('submit', { cancelable: true }));
  const fill = d => { g('patientName').value = 'Ann Borg'; g('patientEmail').value = 'a@b.mt'; g('patientPhone').value = '99123456'; g('patientDoctor').value = 'Dr. Joseph Borg, Neurology'; g('patientDate').value = d; };
  fill('2026-11-27'); s2(); const todayOk = !g('patientDateError').classList.contains('is-visible');
  fill('2026-11-26'); s2(); const yesterdayRejected = g('patientDateError').classList.contains('is-visible');
  t('D1', 'Forms', "Date validation uses LOCAL date (local 27 Nov 23:30 = 28 Nov UTC): local today accepted, yesterday rejected; min attr = " + g('patientDate').min, todayOk && yesterdayRejected && g('patientDate').min === '2026-11-27', 'today accepted: ' + todayOk + ', yesterday rejected: ' + yesterdayRejected); }
// doctor preselect
w.document.querySelectorAll('.js-book-doctor')[3].click();
t('F6', 'Forms', 'Doctor "Book" button pre-selects doctor', $('patientDoctor').value === 'Dr. Mark Farrugia, Paediatrics', $('patientDoctor').value);
// newsletter
const nf = $('newsletterForm');
t('F7', 'Forms', 'Newsletter is a <form> with a label and submit button', !!nf && nf.tagName === 'FORM' && !!w.document.querySelector('label[for="newsletterEmail"]') && !!nf.querySelector('button[type=submit]'), 'form/label/submit present');
set({ newsletterEmail: 'bad' }); sub(nf); t('F8', 'Forms', 'Newsletter: invalid email rejected with field error', $('newsletterEmailError').classList.contains('is-visible'), $('newsletterMessage').textContent);
set({ newsletterEmail: 'ok@mail.mt' }); sub(nf); t('F9', 'Forms', 'Newsletter: valid email message says NOT subscribed', /not been subscribed/.test($('newsletterMessage').textContent), $('newsletterMessage').textContent);
// popup focus management
const opener = $('openInfoModal'); opener.focus(); opener.click();
const inertOn = w.document.querySelector('main').hasAttribute('inert') && !$('infoModal').hasAttribute('inert');
t('A1', 'Accessibility', 'Popup opens: focus moves to Close, background made inert', w.document.activeElement === $('closeInfoModal') && inertOn, 'active=' + w.document.activeElement.id + ', inert=' + inertOn);
$('modalBookLink').focus(); w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Tab', cancelable: true }));
t('A2', 'Accessibility', 'Tab from last control wraps to first (focus trap)', w.document.activeElement === $('closeInfoModal'), 'active=' + w.document.activeElement.id);
w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true }));
t('A3', 'Accessibility', 'Shift+Tab from first control wraps to last', w.document.activeElement === $('modalBookLink'), 'active=' + w.document.activeElement.id);
w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape' }));
t('A4', 'Accessibility', 'Escape closes popup, restores focus to opener, removes inert', !$('infoModal').classList.contains('is-open') && w.document.activeElement === opener && !w.document.querySelector('main').hasAttribute('inert'), 'active=' + w.document.activeElement.id);
// drawer
const tog = $('menuToggle'); tog.focus(); tog.click();
t('N1', 'Navigation', 'Hamburger opens drawer, focus moves inside, aria-expanded=true', $('mobileDrawer').classList.contains('is-open') && w.document.activeElement === $('drawerClose') && tog.getAttribute('aria-expanded') === 'true', 'active=' + w.document.activeElement.id);
w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape' }));
t('N2', 'Navigation', 'Escape closes drawer and returns focus to hamburger', !$('mobileDrawer').classList.contains('is-open') && w.document.activeElement === tog, 'active=' + w.document.activeElement.id);
// login
const lw = load('LoginForm.html'), L = i => lw.document.getElementById(i);
L('loginEmail').value = 'x'; L('loginPassword').value = '1'; L('loginForm').dispatchEvent(new lw.Event('submit', { cancelable: true }));
t('F10', 'Forms', 'Login: invalid input shows both errors', L('loginEmailError').classList.contains('is-visible') && L('loginPasswordError').classList.contains('is-visible'), 'both visible');

const pending = ['Responsive screenshots at 320/375/768/1024/1366px (no browser available in this environment)', 'Horizontal-scroll and overlap check in a real browser', 'Real keyboard/screen-reader testing of popup and drawer (jsdom only simulates events; CSS visibility of the closed drawer is untested)', 'Cross-browser testing (Chrome, Firefox, Safari, Edge)', 'Lighthouse performance / accessibility / SEO scores', 'Whether each Unsplash photo loads and matches its slot', 'Licensed local images and photographer credits (IMAGE-CREDITS.md)', 'GitHub Pages deployment test (live site, sitemap.xml and robots.txt URLs, GitHub repo currently lacks LoginForm.html and images/)', 'Usability testing with real users', 'Colour-contrast audit'];
let out = `# Test log\n\nRun date: ${new Date().toISOString().slice(0, 10)}. Environment: Node + jsdom (simulated DOM, not a real browser). TZ for tests: America/New_York.\n\n## Automated results\n\n| ID | Area | Test | Status | Actual result |\n|---|---|---|---|---|\n`;
res.forEach(r => out += `| ${r.id} | ${r.area} | ${r.desc} | ${r.status} | ${String(r.actual).replace(/\|/g, '/')} |\n`);
out += `\nSummary: ${res.filter(r => r.status === 'Pass').length} pass, ${res.filter(r => r.status === 'FAIL').length} fail, ${res.filter(r => r.status === 'OPEN').length} open.\n\n## Pending / not executed\n\n` + pending.map(p => '- ' + p).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'TEST-LOG.md'), out); console.log(out);
process.exit(res.some(r => r.status === 'FAIL') ? 1 : 0);
