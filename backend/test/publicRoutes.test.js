import assert from 'node:assert/strict';
import test from 'node:test';

import blogRouter from '../src/route/blog.js';
import designIdeaRouter from '../src/route/designIdea.js';
import enquiryRouter from '../src/route/enquiry.js';
import eventRouter from '../src/route/event.js';
import homeSlideRouter from '../src/route/homeSlide.js';
import jobApplicationRouter from '../src/route/jobApplication.js';
import jobRouter from '../src/route/job.js';
import libraryRouter from '../src/route/library.js';
import pageBannerRouter from '../src/route/pageBanner.js';
import pageSeoRouter from '../src/route/pageSeo.js';
import productEnquiryRouter from '../src/route/productEnquiry.js';
import productRouter from '../src/route/product.js';
import qrCodeRouter from '../src/route/qrcode.js';
import openApiDocument from '../src/docs/openapi.js';

const routeMethods = (router) =>
  router.stack
    .filter((layer) => layer.route)
    .flatMap((layer) =>
      Object.keys(layer.route.methods).map(
        (method) => `${method.toUpperCase()} ${layer.route.path}`,
      ),
    )
    .sort();

test('public API routes retain website reads and data submissions only', () => {
  const expectedRoutes = new Map([
    [blogRouter, ['GET /', 'GET /:id', 'GET /slug/:slug']],
    [designIdeaRouter, ['GET /', 'GET /slug/:slug']],
    [enquiryRouter, ['POST /']],
    [eventRouter, ['GET /', 'GET /slug/:slug']],
    [homeSlideRouter, ['GET /']],
    [jobApplicationRouter, ['POST /']],
    [jobRouter, ['GET /', 'GET /slug/:slug']],
    [libraryRouter, ['GET /catalogs', 'GET /certificates']],
    [pageBannerRouter, ['GET /lookup']],
    [pageSeoRouter, ['GET /', 'GET /:id', 'GET /slug/:slug']],
    [productEnquiryRouter, ['POST /']],
    [productRouter, ['GET /', 'GET /autocomplete', 'GET /filters', 'GET /lookup/:slugOrId']],
    [qrCodeRouter, ['GET /scan/:code', 'POST /scan/:productType/:productCode']],
  ]);

  for (const [router, routes] of expectedRoutes) {
    assert.deepEqual(routeMethods(router), routes.sort());
  }
});

test('OpenAPI omits login, account management, uploads, and content mutation operations', () => {
  const publicPostPaths = new Set([
    '/api/v1/enquiries',
    '/api/v1/enquiry',
    '/api/v1/job-applications',
    '/api/v1/product-enquiries',
    '/api/v1/product-enquiry',
    '/api/v1/qrcodes/scan/{productType}/{productCode}',
    '/api/v1/qrcode/scan/{productType}/{productCode}',
  ]);

  assert.equal(openApiDocument.components.securitySchemes, undefined);
  assert.deepEqual(
    Object.keys(openApiDocument.components.schemas)
      .filter((name) => /(?:Create|Update|Input|Presigned)/.test(name))
      .sort(),
    ['EnquiryCreate', 'JobApplicationCreate', 'ProductEnquiryCreate'].sort(),
  );
  assert.equal(
    Object.keys(openApiDocument.paths).some((path) =>
      /\/auth(?:\/|$)|\/uploads?(?:\/|$)|\/admin(?:\/|$)/.test(path),
    ),
    false,
  );
  for (const [path, operations] of Object.entries(openApiDocument.paths)) {
    assert.equal(operations.patch, undefined, `${path} must not expose PATCH`);
    assert.equal(operations.delete, undefined, `${path} must not expose DELETE`);
    if (operations.post) assert.ok(publicPostPaths.has(path), `${path} is not a public submission`);
  }
});
