import assert from 'node:assert/strict';
import test from 'node:test';

import PageBanner from '../src/model/pageBanner.model.js';
import { breadcrumbHref, imageUrl, normalizePath, pagePath } from '../src/utils/pageBanner.js';

test('page banners use normalized full paths and optional responsive images', async () => {
  const banner = new PageBanner({
    path: '/Products/Design-Master/',
    desktop: 'https://example.com/banner.webp',
  });
  await banner.validate();
  assert.equal(banner.path, '/products/design-master');
  assert.equal(banner.tablet, '');
  assert.equal(banner.mobile, '');
  assert.notEqual(normalizePath('/products/a/shared'), normalizePath('/products/b/shared'));
});

test('banner breadcrumbs keep their order and only allow safe internal links', async () => {
  const banner = new PageBanner({
    path: '/products/design-master',
    desktop: '/images/banners/product-desktop.jpeg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products?category=design-master' },
      { label: 'Design Master' },
    ],
  });
  await banner.validate();
  assert.deepEqual(
    banner.breadcrumbs.map((item) => item.label),
    ['Home', 'Products', 'Design Master'],
  );
  assert.equal(banner.breadcrumbs[2].href, '');

  for (const href of [
    'javascript:alert(1)',
    '//example.com',
    '/\\example.com',
    'https://example.com',
    '/bad path',
  ]) {
    assert.equal(breadcrumbHref(href), false);
    banner.breadcrumbs[0].href = href;
    await assert.rejects(banner.validate());
  }
  banner.breadcrumbs = [{ label: ' ', href: '/' }];
  await assert.rejects(banner.validate());
  banner.breadcrumbs = Array.from({ length: 13 }, () => ({ label: 'Item' }));
  await assert.rejects(banner.validate());
});

test('page banner validation rejects unsafe paths and image URLs', async () => {
  for (const path of [
    '/',
    '//example.com',
    '/products/../admin',
    '/products?type=x',
    '/about us',
    { $ne: null },
  ]) {
    assert.equal(pagePath(path), false);
  }
  for (const image of [
    'javascript:alert(1)',
    'http://example.com/a.jpg',
    '//example.com/a.jpg',
    '/images/../secret',
    'https://example.com/a";color:red',
    { $ne: null },
  ]) {
    assert.equal(imageUrl(image), false);
  }
  assert.equal(imageUrl('/images/banners/example.webp'), true);
  assert.equal(imageUrl('https://cdn.example.com/banner.webp'), true);
  await assert.rejects(
    new PageBanner({ path: '/about-us', desktop: 'javascript:alert(1)' }).validate(),
  );
  await assert.rejects(
    new PageBanner({ path: '/bad/../path', desktop: 'https://example.com/a.jpg' }).validate(),
  );
});

test('only the public page-banner lookup is exposed by this backend', async () => {
  const { default: bannerRouter } = await import('../src/route/pageBanner.js');
  const routes = bannerRouter.stack.filter((layer) => layer.route).map((layer) => layer.route);
  assert.deepEqual(
    routes.map(({ path, methods }) => [path, Object.keys(methods)]),
    [['/lookup', ['get']]],
  );
});
