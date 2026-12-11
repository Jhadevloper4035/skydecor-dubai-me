import assert from 'node:assert/strict';
import test from 'node:test';
import { validationResult } from 'express-validator';

import Event from '../src/model/events.model.js';
import { createEventValidator, updateEventValidator } from '../src/validator/event.validator.js';

const event = {
  title: 'Design showcase',
  slug: 'design-showcase',
  description: 'Event details',
  startDate: '2026-03-12T00:00:00.000Z',
  coverImage: '/images/events/cover.jpg',
  images: ['/images/events/gallery.jpg', 'https://example.com/gallery.jpg'],
  seo: {
    canonicalUrl: 'https://skydecor.me/events/design-showcase',
    structuredData: [
      { '@type': 'Event', name: 'Design showcase' },
      { '@type': 'BreadcrumbList', itemListElement: [] },
    ],
  },
};

async function errors(body, validators) {
  const request = { body };
  for (const validator of validators) await validator.run(request);
  return validationResult(request).array();
}

test('events accept a cover, gallery and multiple structured data objects', async () => {
  assert.deepEqual(await errors(structuredClone(event), createEventValidator), []);
  const model = new Event(event);
  await model.validate();
  assert.equal(model.images.length, 2);
  assert.equal(model.seo.structuredData.length, 2);
});

test('events reject unsafe images and invalid structured data', async () => {
  for (const validators of [createEventValidator, updateEventValidator]) {
    for (const change of [
      { coverImage: 'javascript:alert(1)' },
      { images: ['http://example.com/a.jpg'] },
      { seo: { structuredData: [{}] } },
    ]) {
      assert.ok((await errors({ ...structuredClone(event), ...change }, validators)).length);
    }
  }
});
