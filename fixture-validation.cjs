const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const context = vm.createContext({ assert, console });
  vm.runInContext(fs.readFileSync('tests.js', 'utf8') + '\nassert.equal(increment(0),1);assert.equal(increment(-1),0);assert.equal(increment(41),42);', context, { timeout: 2000 });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = []; page.on('pageerror', e => errors.push(String(e)));
    await page.goto('file://' + process.cwd() + '/index.html');
    assert.equal((await page.locator('#count').innerText()).trim(), '0');
    await page.locator('#increment').click(); await page.locator('#increment').click();
    assert.equal((await page.locator('#count').innerText()).trim(), '2');
    assert.equal(await page.locator('body').evaluate(e => e.classList.contains('dark')), false);
    await page.locator('#theme').click();
    assert.equal(await page.locator('body').evaluate(e => e.classList.contains('dark')), true);
    await page.locator('body').evaluate(async e => { void getComputedStyle(e).backgroundColor; await Promise.all(e.getAnimations().map(a => a.finished)); });
    const dark = await page.locator('body').evaluate(e => getComputedStyle(e).backgroundColor);
    await page.locator('#theme').click();
    assert.equal(await page.locator('body').evaluate(e => e.classList.contains('dark')), false);
    await page.locator('body').evaluate(async e => { void getComputedStyle(e).backgroundColor; await Promise.all(e.getAnimations().map(a => a.finished)); });
    assert.notEqual(await page.locator('body').evaluate(e => getComputedStyle(e).backgroundColor), dark);
    assert.equal(await page.locator('#settings-panel').isVisible(), false);
    await page.locator('#settings').click(); assert.equal(await page.locator('#settings-panel').isVisible(), true);
    await page.locator('#settings').click(); assert.equal(await page.locator('#settings-panel').isVisible(), false);
    assert.deepEqual(errors, []);
    await page.screenshot({ path: 'browser-evidence.png' });
    fs.writeFileSync('acceptance-result.json', JSON.stringify({passed:true, checks:['actual generated JavaScript assertions','independent arithmetic assertions','counter clicks','dark mode style changes','settings open and close','no browser errors'], at:new Date().toISOString(), head:process.env.GITHUB_SHA}, null, 2));
    console.log('CADE_COUNTER_BROWSER_ACCEPTANCE_PASS');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
