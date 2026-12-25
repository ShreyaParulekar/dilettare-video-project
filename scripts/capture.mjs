// Screenshots and recordings of the two live sites. Run on a computer that can reach them.
import {chromium} from 'playwright';
import {mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const OLD = process.env.ORIGINAL_URL ?? 'https://tiramisu21.vercel.app';
const NEW = process.env.REDESIGN_URL ?? 'https://dilettare.antideploy.app';
const FRAMER = process.env.FRAMER_URL ?? 'https://attractive-vision-772541.framer.app';
const pub = fileURLToPath(new URL('../public/', import.meta.url));
for (const d of ['screenshots/original', 'screenshots/redesign', 'screenshots/framer', 'recordings']) mkdirSync(pub + d, {recursive: true});

const VIEW = {
  desktop: {viewport: {width: 1440, height: 900}, deviceScaleFactor: 2},
  mobile: {viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true},
};
const log = [];
const step = async (name, fn) => {
  try { await fn(); log.push({name, ok: true}); console.log('ok     ', name); }
  catch (e) { log.push({name, ok: false, error: e.message.split('\n')[0]}); console.log('FAILED ', name, '-', e.message.split('\n')[0]); }
};

const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {});

async function open(options) {
  const context = await browser.newContext(options);
  // Read-only: nothing is submitted to either site, and WhatsApp is never opened.
  await context.route('**/*', (route) => {
    const r = route.request();
    if (!['GET', 'HEAD', 'OPTIONS'].includes(r.method()) || /wa\.me|whatsapp\.com/.test(r.url())) return route.abort();
    return route.continue();
  });
  return context;
}

async function visit(page, url) {
  const res = await page.goto(url, {waitUntil: 'load', timeout: 60000});
  if (!res || !res.ok()) throw new Error(`HTTP ${res?.status()} for ${url}`);
  await page.waitForLoadState('networkidle', {timeout: 8000}).catch(() => {});
  // Scroll through once so lazy images and scroll animations appear.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({top: y, behavior: 'instant'}); await new Promise((r) => setTimeout(r, 250)); }
    window.scrollTo({top: 0, behavior: 'instant'});
    await document.fonts.ready;
  });
  await page.waitForTimeout(1200);
}

// Hide phone numbers, customer reviews and testimonial images. Check every capture by eye afterwards.
const redact = (page) => page.evaluate(() => {
  const phone = /(\+?91[\s-]?)?\b\d{5}[\s-]?\d{5}\b/g;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (phone.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(phone, '••••• •••••');
    phone.lastIndex = 0;
    const text = n.nodeValue.trim().toLowerCase();
    if (text === 'recent reviews') n.parentElement.parentElement.style.filter = 'blur(14px)';
    if (text === 'testimonials' || text === 'what our customers say' || text === 'what our customers says..') {
      let el = n.parentElement;
      while (el.parentElement && el !== document.body && !el.querySelector('img')) el = el.parentElement;
      if (el !== document.body) el.querySelectorAll('img').forEach((i) => (i.style.filter = 'blur(14px)'));
    }
  }
  // Only filled phone fields are hidden. Empty ones hold nothing private.
  document.querySelectorAll('input[type=tel]').forEach((i) => { if (i.value) i.style.filter = 'blur(8px)'; });
  document.querySelectorAll('img[alt*="ustomer" i], img[src*="Nx9BVeE04nN2"]').forEach((i) => (i.style.filter = 'blur(14px)'));
});

const shot = async (page, file, fullPage = false) => { await redact(page); await page.screenshot({path: pub + file, fullPage, animations: 'disabled'}); };

// Picks Egg or Eggless if asked, then adds to the order.
async function addToOrder(page) {
  await page.getByText('Egg', {exact: true}).first().click({timeout: 5000}).catch(() => {});
  await page.getByText('ADD TO ORDER', {exact: true}).first().click({timeout: 8000});
  await page.waitForTimeout(1500);
}

for (const [device, options] of Object.entries(VIEW)) {
  const context = await open(options);
  const page = await context.newPage();
  const o = `screenshots/original/${device}-`;
  const r = `screenshots/redesign/${device}-`;

  await step(`original ${device} home + full`, async () => {
    await visit(page, OLD); await shot(page, o + 'home.png'); await shot(page, o + 'full.png', true);
  });
  for (const id of ['menu', 'prices', 'order']) await step(`original ${device} ${id}`, async () => {
    await visit(page, OLD);
    await page.locator('#' + id).first().evaluate((el) => el.scrollIntoView({behavior: 'instant'}), null, {timeout: 8000});
    await page.waitForTimeout(800); await shot(page, o + id + '.png');
  });

  const pages = {home: '/', menu: '/menu.html', 'product-classic': '/menu/classic-tiramisu.html', 'product-mango': '/menu/tropical-mango-tiramisu.html', order: '/order.html'};
  for (const [name, path] of Object.entries(pages)) await step(`redesign ${device} ${name}`, async () => {
    await visit(page, NEW + path); await shot(page, r + name + '.png');
    if (name === 'home' || name === 'menu') await shot(page, `${r}full-${name}.png`, true);
  });
  await step(`redesign ${device} cart`, async () => {
    await visit(page, NEW + pages['product-classic']); await addToOrder(page);
    await visit(page, NEW + '/order.html');
    if (await page.getByText('Your order is empty').first().isVisible().catch(() => false)) throw new Error('Cart still empty after Add to order');
    await page.getByText('Your order', {exact: true}).last().scrollIntoViewIfNeeded();
    await shot(page, r + 'cart.png');
  });
  await context.close();
}

// Recordings
async function record(file, options, fn) {
  const tmp = pub + 'recordings/.tmp';
  const context = await open({...options, deviceScaleFactor: 1, recordVideo: {dir: tmp, size: options.viewport}});
  const page = await context.newPage();
  try {
    await fn(page);
    const video = page.video();
    await context.close();
    await video.saveAs(pub + file);
  } finally { await context.close().catch(() => {}); rmSync(tmp, {recursive: true, force: true}); }
}
const glide = async (page) => {
  const max = await page.evaluate(() => document.body.scrollHeight - innerHeight);
  for (let y = 0; y <= max; y += 12) {
    await page.evaluate((v) => window.scrollTo({top: v, behavior: 'instant'}), y);
    if (y % 600 === 0) await redact(page);
    await page.waitForTimeout(30);
  }
};
await step('recording original scroll', () => record('recordings/original-scroll.webm', VIEW.desktop, async (page) => {
  await visit(page, OLD); await redact(page); await glide(page);
}));
await step('recording mobile order flow', () => record('recordings/order-mobile.webm', VIEW.mobile, async (page) => {
  await visit(page, NEW + '/menu/classic-tiramisu.html'); await redact(page); await page.waitForTimeout(1500);
  await addToOrder(page);
  await visit(page, NEW + '/order.html'); await redact(page); await glide(page);
}));
await step('framer publish URL', async () => {
  const context = await open(VIEW.desktop);
  const page = await context.newPage();
  await visit(page, FRAMER); await shot(page, 'screenshots/framer/published.png');
  await context.close();
});

await browser.close();
writeFileSync(pub + 'capture-report.json', JSON.stringify({capturedAt: new Date().toISOString(), steps: log}, null, 1));
console.log(`\n${log.filter((l) => l.ok).length} of ${log.length} steps succeeded. See public/capture-report.json`);
