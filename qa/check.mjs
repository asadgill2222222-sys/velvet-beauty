import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  return errors;
}

async function inspectReferences(servicePage) {
  const errors = [];
  const urls = new Set();
  const expected = new URL('https://wa.me/971504560649');
  const publicOrigin = new URL(document.querySelector('link[rel="canonical"]').href).origin;
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
      if (url.origin === publicOrigin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith('Hello Velvet Beauty Salon,')) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971504560649') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=Velvet%20Beauty%20Salon%20Al%20Mowaihat%203&query_place_id=ChIJecETiaH39T4Rq7O0o-tgGtM') errors.push('Incorrect Maps link');
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:url"],meta[property="og:image"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  const pageName = document.querySelector('.hero').classList.contains('home') ? 'home' : document.querySelector('h1').textContent.trim().toLowerCase();
  for(const a of document.querySelectorAll('a[href*="wa.me"]')) {
    if (!new URL(a.href).searchParams.get('text')?.toLowerCase().includes(pageName)) errors.push('Missing page in prefill');
  }
  const fresha='https://www.fresha.com/a/velvet-beauty-salon-ajman-al-muihat-3-ajman-fs6rng87';
  for(const a of document.querySelectorAll('a')) if(a.textContent==='Book online'||a.hostname==='www.fresha.com'){
    if(a.href!==fresha||a.target!=='_blank'||!a.relList.contains('noopener')||a.textContent!=='Book online') errors.push('Invalid booking link');
  }
  const instagram = [...document.querySelectorAll('a')].filter(a => a.hostname === 'www.instagram.com');
  if (!instagram.length || instagram.some(a => a.href !== 'https://www.instagram.com/velvetbeautysaloon/' || a.target !== '_blank' || !a.relList.contains('noopener'))) errors.push('Incorrect Instagram link');
  const reviews=document.querySelector('.closing .reviews');
  if (!reviews || reviews.textContent.replace(/\s+/g,' ').trim() !== 'Read our reviews on Google') errors.push('Invalid rating or review count');
  if (/\d(?:\.\d)? on Google/.test(document.body.textContent) || !document.querySelector('.closing a[href*="fresha.com"]')) errors.push('Invalid closing section');
  const tel = document.querySelector('.closing a[href="tel:+971504560649"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');
  for (const el of document.querySelectorAll('[lang="ar"]')) {
    if (getComputedStyle(el).direction !== 'rtl' || !document.fonts.check('1em "Noto Sans Arabic"',el.textContent)) errors.push('Arabic rendering');
  }

  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = ['/index.html','/services.html',...['hair','hair-colour','styling-treatments','nails','lashes-brows','threading-waxing-henna'].map(s=>'/services/'+s+'.html'),'/process.html','/products.html','/inspiration.html','/about.html','/faq.html','/contact.html'];
  if (menuRoutes.join()!==order.join() || document.querySelectorAll('#menu nav ul ul a').length!==6) errors.push('Menu routes or nesting');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (servicePage) {
    for (const selector of ['.spread','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (document.querySelectorAll('.step').length !== 4 || document.querySelectorAll('details').length < 5) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello Velvet Beauty Salon, I'd like to ask about " + name.toLowerCase() + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  if ((await fetch(origin + '/v1/index.html')).status !== 404) issues.push('Backup is publicly reachable');
  browser = await chromium.launch({executablePath,args:['--no-sandbox']});
  for (const file of [...pages, '404.html']) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (file === '404.html') {
        await page.close();
        continue;
      }
      if (width === widths[0]) (await page.evaluate(inspectReferences, servicePage)).forEach(report);
      if (width === 390) {
        (await page.evaluate(inspectContrast)).forEach(report);
        for(const disclosure of await page.locator('details').all()) {
          await disclosure.evaluate(el=>el.open=true);
          (await page.evaluate(inspectContrast)).forEach(report);
          await disclosure.evaluate(el=>el.open=false);
        }
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').getBoundingClientRect().bottom + 10));
      await floating.waitFor({state:'visible'});
      if (await floating.evaluate(el => el.inert)) report('Floating link inert after hero');
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await floating.waitFor({state:'hidden'});
      if (await page.locator('.carousel').count()) {
        const row=page.locator('.carousel');
        const before=await row.evaluate(el=>el.scrollLeft);
        await page.getByRole('button',{name:'Next service'}).click();
        await page.waitForFunction(x=>document.querySelector('.carousel').scrollLeft>x+12,before);
        await page.getByRole('button',{name:'Previous service'}).click();
      }
      await inspectDetails(page, report, servicePage);
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      if (width === 390) (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    console.log(route, widths.join('/'));
  }
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + pages.length + ' URLs, including rendered contrast at 390px');
process.exitCode = issues.length ? 1 : 0;
