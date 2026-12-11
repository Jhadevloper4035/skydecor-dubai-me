import assert from 'node:assert/strict';
import test from 'node:test';

import HomeSlide from '../src/model/homeSlide.model.js';

test('home slides validate responsive image URLs and required alternative text', async () => {
  await new HomeSlide({
    imgSrc: '/images/banners/banner.webp',
    alt: 'Decorative surfaces',
  }).validate();
  for (const fields of [
    { imgSrc: 'javascript:alert(1)', alt: 'Banner' },
    {
      imgSrc: '/images/banners/banner.webp',
      mobileImgSrc: 'http://example.com/image.png',
      alt: 'Banner',
    },
    { imgSrc: '/images/banners/banner.webp', alt: ' ' },
  ])
    await assert.rejects(new HomeSlide(fields).validate());
});
