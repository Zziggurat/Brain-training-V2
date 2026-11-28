const assert = require('node:assert/strict');
const { resolve, sep } = require('node:path');
const test = require('node:test');
const { chromium } = require('playwright-core');

const root = resolve(__dirname, '..');
const origin = 'http://brain-training.test';

test('completa una sesión inteligente y muestra el resumen', { timeout: 45_000 }, async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.BRAIN_TEST_BROWSER });
  t.after(() => browser.close());
  const page = await browser.newPage({ serviceWorkers: 'block' });
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const filename = resolve(root, url.pathname === '/' ? 'index.html' : `.${url.pathname}`);
    if (!filename.startsWith(`${root}${sep}`)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: filename });
  });
  await page.goto(origin);
  await page.getByRole('button', { name: /Sesión inteligente/ }).click();

  const keypad = page.locator('#train-answer-area');
  for (let question = 1; question <= 10; question++) {
    await page.locator('#train-progress').getByText(`${question}/10`, { exact: true }).waitFor();
    const prompt = await page.locator('#train-problem').innerText();
    const operands = /^(\d+)\s*([×÷])\s*(\d+)\s*=\s*\?$/.exec(prompt);
    assert.ok(operands, `Ejercicio inesperado: ${prompt}`);
    const [, first, operation, second] = operands;
    const answer = operation === '×' ? Number(first) * Number(second) : Number(first) / Number(second);
    for (const digit of String(answer)) {
      await keypad.getByRole('button', { name: digit, exact: true }).click();
    }
    await keypad.getByRole('button', { name: '✓', exact: true }).click();
  }

  await page.getByText(/Sesión inteligente completada/).waitFor();
  assert.match(await page.locator('#train-score').innerText(), /^Aciertos: 10 de 10 \(100%/);
});
