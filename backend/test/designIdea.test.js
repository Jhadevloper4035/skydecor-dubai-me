import assert from 'node:assert/strict';
import test from 'node:test';
import DesignIdea from '../src/model/designIdea.model.js';

const idea = {
  slug: 'bedroom-design',
  title: 'Bedroom Design',
  intro: 'Design ideas',
  image: '/images/service-1.jpg',
  imageAlt: 'Bedroom',
  gallery: [{ src: '/images/our-project-image-1.jpg', alt: 'Interior' }],
  seo: { structuredData: [{ '@type': 'CollectionPage' }, { '@type': 'BreadcrumbList' }] },
};

test('design ideas validate gallery images and multiple JSON-LD objects', async () => {
  const model = new DesignIdea(idea);
  await model.validate();
  assert.equal(model.gallery.length, 1);
  assert.equal(model.seo.structuredData.length, 2);
  await assert.rejects(
    new DesignIdea({
      ...idea,
      gallery: [{ src: 'javascript:alert(1)', alt: 'Invalid' }],
    }).validate(),
  );
  await assert.rejects(new DesignIdea({ ...idea, seo: { structuredData: [{}] } }).validate());
});
