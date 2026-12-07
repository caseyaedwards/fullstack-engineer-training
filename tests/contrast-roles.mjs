// Course-specific text roles for starlight-theme-contrast (see `test:contrast`
// in package.json). The theme's own roles (body text, sidebar, asides, code,
// diagram labels) come from the package.
export default [
  { role: 'week header label', selector: '.week-header dt' },
  { role: 'callout text', selector: '.callout p' },
  { role: 'primary button', selector: '.sl-link-button.primary' },
  { role: 'figcaption', selector: 'figure.dg figcaption' },
  { role: 'step caption', selector: 'figure.dg .dg-nav [aria-live]' },
  { role: 'Prev button (disabled)', selector: 'figure.dg .dg-nav button:disabled' },
  { role: 'Next button', selector: 'figure.dg .dg-nav button:enabled' },
  { role: 'timeline week number', selector: '.week-timeline .tl-n' },
  { role: 'timeline title', selector: '.week-timeline .tl-title' },
  { role: 'timeline complete mark', selector: '.week-timeline [data-complete] .tl-done' },
];

// .tl-done is hidden until a week is complete, which progress.ts sets from
// local storage at runtime: mark the first week complete on the home page.
export async function prepare(page, path) {
  if (path !== '') return;
  await page.locator('.week-timeline li[data-week]').first().evaluate((li) => li.setAttribute('data-complete', ''));
}
