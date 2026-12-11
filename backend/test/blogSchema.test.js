import assert from 'node:assert/strict';
import test from 'node:test';
import { validationResult } from 'express-validator';

import Blog from '../src/model/blog.model.js';
import { createBlogValidator, updateBlogValidator } from '../src/validator/blog.validator.js';

const blogData = {
  title: 'Interior design',
  slug: 'interior-design',
  content: '<h2>Design ideas</h2><p><strong>Beautiful</strong> surfaces</p>',
  faqs: [
    { question: 'What is HPL?', answer: 'A durable surface.' },
    { question: 'Where can it be used?', answer: 'On interior surfaces.' },
  ],
  seo: {
    canonicalUrl: 'https://skydecor.me/blog-detail/interior-design',
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: 'Interior design' },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] },
    ],
  },
};

async function validateRequest(body, validators) {
  const request = { body };
  for (const validator of validators) await validator.run(request);
  return validationResult(request).array();
}

test('blog accepts formatted content, multiple FAQs and JSON-LD objects', async () => {
  const body = structuredClone(blogData);
  assert.deepEqual(await validateRequest(body, createBlogValidator), []);
  const blog = new Blog(body);
  await blog.validate();
  assert.equal(blog.content, blogData.content);
  assert.equal(blog.faqs.length, 2);
  assert.deepEqual(blog.seo.structuredData, blogData.seo.structuredData);
  await new Blog({ title: 'Old blog', slug: 'old-blog', content: 'Plain text' }).validate();
});

test('blog create and update reject malformed FAQs and structured data', async () => {
  for (const validators of [createBlogValidator, updateBlogValidator]) {
    for (const change of [
      { faqs: [{ question: 'Question', answer: '' }] },
      { faqs: 'not an array' },
      { seo: { structuredData: [{ headline: 'Missing type' }] } },
      { seo: { structuredData: ['not an object'] } },
      { seo: { canonicalUrl: 'javascript:alert(1)' } },
    ]) {
      assert.notEqual((await validateRequest({ ...structuredClone(blogData), ...change }, validators)).length, 0);
    }
  }
});
