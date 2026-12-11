import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';
import Enquiry from '../src/model/enquiry.model.js';
import JobApplication from '../src/model/jobApplication.model.js';
import ProductEnquiry from '../src/model/productEnquiry.model.js';
import Product from '../src/model/product.model.js';
import Event from '../src/model/events.model.js';
import Blog from '../src/model/blog.model.js';
import PageSeo from '../src/model/pageSeo.model.js';
import LibraryItem from '../src/model/libraryItem.model.js';
import QRCode from '../src/model/qrcode.model.js';
import JobPosting from '../src/model/jobPosting.model.js';
import errorHandler from '../src/middleware/errorHandler.js';

const objectId = new mongoose.Types.ObjectId();
const product = {
  id: 42,
  productCode: 'SD-42',
  productType: 'HPL',
  productName: 'Sample HPL',
  category: 'Decorative',
  subCategory: 'Woodgrain',
  size: '4x8',
  thickness: '1mm',
  width: '4ft',
  image: ['https://example.com/image.jpg'],
  pdfUrlPath: 'https://example.com/product.pdf',
};
const event = {
  title: 'Showcase',
  slug: 'showcase',
  description: 'Details',
  startDate: '2026-10-01T00:00:00.000Z',
  endDate: '2026-10-02T00:00:00.000Z',
};

async function expectInvalidField(Model, data, field) {
  const error = await new Model(data).validate().then(
    () => null,
    (err) => err,
  );
  assert.ok(error?.errors[field], `expected validation error for ${field}`);
}

test('email schemas accept valid addresses and reject invalid addresses', async () => {
  for (const [Model, fields] of [
    [Enquiry, { name: 'Customer', phone: '12345678', message: 'Hello' }],
    [
      JobApplication,
      {
        job: objectId,
        jobSlug: 'designer',
        jobTitle: 'Designer',
        fullName: 'Applicant',
        phone: '12345678',
      },
    ],
    [
      ProductEnquiry,
      {
        product: objectId,
        productCode: 'SD-42',
        productName: 'HPL',
        name: 'Customer',
        phone: '12345678',
      },
    ],
  ]) {
    await new Model({ ...fields, email: 'USER@example.com' }).validate();
    await expectInvalidField(Model, { ...fields, email: 'not-an-email' }, 'email');
  }
});

test('product schema requires an integer id and valid image and PDF URLs', async () => {
  await new Product(product).validate();
  for (const [change, field] of [
    [{ id: 1.5 }, 'id'],
    [{ image: [] }, 'image'],
    [{ image: ['javascript:alert(1)'] }, 'image'],
    [{ pdfUrlPath: 'javascript:alert(1)' }, 'pdfUrlPath'],
  ]) {
    await expectInvalidField(Product, { ...product, ...change }, field);
  }
});

test('event dates and SEO URLs are validated', async () => {
  await new Event(event).validate();
  await expectInvalidField(Event, { ...event, endDate: '2026-09-30T00:00:00Z' }, 'endDate');
  await expectInvalidField(
    Event,
    { ...event, registrationUrl: 'javascript:alert(1)' },
    'registrationUrl',
  );
  await expectInvalidField(
    Event,
    { ...event, seo: { canonicalUrl: 'javascript:alert(1)' } },
    'seo.canonicalUrl',
  );
  await expectInvalidField(
    Blog,
    { title: 'Blog', slug: 'blog', content: 'Content', coverImage: 'javascript:alert(1)' },
    'coverImage',
  );
  await expectInvalidField(
    PageSeo,
    {
      pageName: 'About',
      pageSlug: 'about',
      metaTitle: 'About',
      metaDescription: 'About us',
      ogImage: 'javascript:alert(1)',
    },
    'ogImage',
  );
});

test('quantity, document and QR schemas reject invalid values', async () => {
  const enquiry = {
    product: objectId,
    productCode: 'SD-42',
    productName: 'HPL',
    name: 'Customer',
    email: 'user@example.com',
    phone: '12345678',
  };
  for (const quantity of [0, 1.5, 100001])
    await expectInvalidField(ProductEnquiry, { ...enquiry, quantity }, 'quantity');
  const library = {
    kind: 'catalog',
    key: 'catalog-a',
    title: 'Catalogue',
    category: 'new',
    categoryLabel: 'New',
    image: 'https://example.com/cover.jpg',
    pdf: '/catalogs/catalogue.pdf',
  };
  await new LibraryItem(library).validate();
  await expectInvalidField(LibraryItem, { ...library, pdf: '/catalogs/../private.pdf' }, 'pdf');
  const qr = {
    productCode: 'SD-42',
    productName: 'HPL',
    category: 'decorative',
    productType: 'HPL',
    qrCodeImage: 'https://example.com/qr.png',
    linkInQrCode: 'https://example.com/p',
    productPdfPath: '/assets/p.pdf',
    productImageUrl: 'https://example.com/product.jpg',
  };
  await new QRCode(qr).validate();
  await expectInvalidField(QRCode, { ...qr, linkInQrCode: 'javascript:alert(1)' }, 'linkInQrCode');
});

test('database validation and duplicate errors return safe client responses', () => {
  for (const [error, status, code] of [
    [new mongoose.Error.ValidationError(), 400, 'VALIDATION_ERROR'],
    [new mongoose.Error.CastError('ObjectId', 'private-value', 'product'), 400, 'VALIDATION_ERROR'],
    [
      Object.assign(new Error('sensitive database details'), { code: 11000 }),
      409,
      'DUPLICATE_VALUE',
    ],
  ]) {
    const response = {
      status(value) {
        this.statusCode = value;
        return this;
      },
      json(value) {
        this.body = value;
        return this;
      },
    };
    errorHandler(error, { id: 'test', method: 'POST', originalUrl: '/test' }, response, () => {});
    assert.equal(response.statusCode, status);
    assert.equal(response.body.code, code);
    assert.doesNotMatch(JSON.stringify(response.body), /private-value|sensitive database details/);
  }
});

test('saving a published blog or open job sets its publication date', async () => {
  for (const [Model, fields] of [
    [Blog, { title: 'Blog', slug: 'blog', content: 'Content', status: 'published' }],
    [
      JobPosting,
      {
        title: 'Designer',
        slug: 'designer',
        department: 'Design',
        summary: 'Role',
        description: 'Details',
        status: 'open',
      },
    ],
  ]) {
    const insertOne = Model.collection.insertOne;
    Model.collection.insertOne = async (document) => ({
      acknowledged: true,
      insertedId: document._id,
    });
    try {
      const document = new Model(fields);
      await document.save();
      assert.ok(document.publishedAt instanceof Date);
    } finally {
      Model.collection.insertOne = insertOne;
    }
  }
});
