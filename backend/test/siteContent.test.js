import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import Blog from '../src/model/blog.model.js';
import LibraryItem from '../src/model/libraryItem.model.js';
import HomeSlide from '../src/model/homeSlide.model.js';
import Event from '../src/model/events.model.js';
import DesignIdea from '../src/model/designIdea.model.js';

test('site content seed contains valid blogs, FAQs and library records', async () => {
  const content = JSON.parse(
    await readFile(new URL('../src/seed-data/site-content.json', import.meta.url), 'utf8'),
  );
  assert.equal(content.blogs.length, 3);
  assert.equal(content.library.filter((item) => item.kind === 'catalog').length, 2);
  assert.equal(content.library.filter((item) => item.kind === 'certificate').length, 35);
  assert.equal(content.homeSlides.length, 8);
  assert.equal(content.events.length, 4);
  assert.equal(content.designIdeas.length, 5);
  assert.equal(content.homeSlides[0].imgSrc, '/images/banners/banner2.webp');
  assert.equal(new Set(content.homeSlides.map((item) => item.seedKey)).size, 8);
  assert.equal(new Set(content.blogs.map((blog) => blog.slug)).size, content.blogs.length);
  assert.equal(new Set(content.library.map((item) => item.key)).size, content.library.length);
  for (const blog of content.blogs) {
    await new Blog(blog).validate();
    assert.ok(blog.faqs.length);
    assert.ok(blog.sections.length);
  }
  for (const item of content.library) {
    await new LibraryItem(item).validate();
    assert.ok(item.categoryLabel);
    assert.match(item.image, /^https:\/\//);
    assert.match(item.pdf, /^(https:\/\/|\/catalogs\/).+\.pdf$/i);
  }
  for (const item of content.homeSlides) await new HomeSlide(item).validate();
  for (const item of content.events) await new Event(item).validate();
  for (const item of content.designIdeas) {
    await new DesignIdea(item).validate();
    assert.equal(item.gallery.length, 5);
  }
});
