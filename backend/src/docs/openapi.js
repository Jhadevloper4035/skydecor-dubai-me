const objectId = {
  type: 'string',
  example: '6635f2f95a8e5e2d8a4d7b11',
};

const dateTime = {
  type: 'string',
  format: 'date-time',
  example: '2026-05-08T05:12:27.575Z',
};

const success = {
  type: 'string',
  example: 'success',
};

const pagination = {
  type: 'object',
  properties: {
    page: { type: 'integer', example: 1 },
    limit: { type: 'integer', example: 20 },
    total: { type: 'integer', example: 266 },
    pages: { type: 'integer', example: 14 },
  },
};

const errorResponse = {
  type: 'object',
  properties: {
    status: { type: 'string', example: 'fail' },
    message: { type: 'string', example: 'Validation failed.' },
    code: { type: 'string', example: 'VALIDATION_ERROR' },
    requestId: { type: 'string' },
  },
};

const ok = (description = 'Successful response') => ({
  description,
});

const created = (description = 'Created successfully') => ({
  description,
});

const validationError = {
  description: 'Validation error',
  content: {
    'application/json': {
      schema: errorResponse,
    },
  },
};

const notFound = {
  description: 'Resource not found',
  content: {
    'application/json': {
      schema: errorResponse,
    },
  },
};

const gone = {
  description: 'Resource is inactive or expired',
  content: {
    'application/json': {
      schema: errorResponse,
    },
  },
};

const jsonBody = (schemaRef, required = true) => ({
  required,
  content: {
    'application/json': {
      schema: {
        $ref: `#/components/schemas/${schemaRef}`,
      },
    },
  },
});

const idParam = {
  name: 'id',
  in: 'path',
  required: true,
  schema: objectId,
};

const slugParam = {
  name: 'slug',
  in: 'path',
  required: true,
  schema: { type: 'string', example: 'dubai-interior-design' },
};

const pageLimitParams = [
  {
    name: 'page',
    in: 'query',
    schema: { type: 'integer', minimum: 1, default: 1 },
  },
  {
    name: 'limit',
    in: 'query',
    schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
  },
];

const enumQuery = (name, values) => ({
  name,
  in: 'query',
  schema: { type: 'string', enum: values },
});

const textQuery = (name, example) => ({
  name,
  in: 'query',
  schema: { type: 'string', example },
});

const boolQuery = (name) => ({
  name,
  in: 'query',
  schema: { type: 'boolean' },
});

const listResponse = (collectionName, schemaName) => ({
  type: 'object',
  properties: {
    status: success,
    results: { type: 'integer', example: 1 },
    pagination,
    data: {
      type: 'object',
      properties: {
        [collectionName]: {
          type: 'array',
          items: { $ref: `#/components/schemas/${schemaName}` },
        },
      },
    },
    requestId: { type: 'string' },
  },
});

const itemResponse = (name, schemaName) => ({
  type: 'object',
  properties: {
    status: success,
    data: {
      type: 'object',
      properties: {
        [name]: { $ref: `#/components/schemas/${schemaName}` },
      },
    },
    requestId: { type: 'string' },
  },
});

const crudPath = ({
  tag,
  collectionName,
  itemName,
  schemaName,
  createSchema,
  listParameters = pageLimitParams,
  publicList = true,
  publicCreate = false,
  publicItem = false,
}) => {
  const collection = {};
  const item = {};

  if (publicList) {
    collection.get = {
      tags: [tag],
      summary: `List ${collectionName}`,
      parameters: listParameters,
      responses: {
        200: {
          description: `${collectionName} list`,
          content: {
            'application/json': {
              schema: listResponse(collectionName, schemaName),
            },
          },
        },
        400: validationError,
      },
    };
  }

  if (publicCreate) {
    collection.post = {
      tags: [tag],
      summary: `Submit ${itemName}`,
      requestBody: jsonBody(createSchema),
      responses: {
        201: {
          ...created(`${itemName} submitted`),
          content: {
            'application/json': {
              schema: itemResponse(itemName, schemaName),
            },
          },
        },
        400: validationError,
      },
    };
  }

  if (publicItem) {
    item.get = {
      tags: [tag],
      summary: `Get ${itemName} by id`,
      parameters: [idParam],
      responses: {
        200: {
          ...ok(`${itemName} details`),
          content: {
            'application/json': {
              schema: itemResponse(itemName, schemaName),
            },
          },
        },
        404: notFound,
      },
    };
  }

  return { collection, item };
};

const withSlugLookup = (tag, itemName, schemaName) => ({
  get: {
    tags: [tag],
    summary: `Get ${itemName} by slug`,
    parameters: [slugParam],
    responses: {
      200: {
        ...ok(`${itemName} details`),
        content: {
          'application/json': {
            schema: itemResponse(itemName, schemaName),
          },
        },
      },
      404: notFound,
    },
  },
});

const blogCrud = crudPath({
  tag: 'Blogs',
  collectionName: 'blogs',
  itemName: 'blog',
  schemaName: 'Blog',
  publicItem: true,
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['draft', 'published', 'archived']),
    textQuery('category', 'design'),
    textQuery('tag', 'dubai'),
    boolQuery('isFeatured'),
    textQuery('search', 'interior'),
  ],
});

const eventCrud = crudPath({
  tag: 'Events',
  collectionName: 'events',
  itemName: 'event',
  schemaName: 'Event',
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['draft', 'upcoming', 'ongoing', 'completed', 'cancelled']),
    boolQuery('isFeatured'),
    textQuery('search', 'expo'),
  ],
});

const jobCrud = crudPath({
  tag: 'Jobs',
  collectionName: 'jobs',
  itemName: 'job',
  schemaName: 'Job',
  listParameters: [
    ...pageLimitParams,
    textQuery('department', 'sales'),
    enumQuery('employmentType', ['full-time', 'part-time', 'contract', 'internship']),
    boolQuery('isFeatured'),
    textQuery('search', 'designer'),
  ],
});

const pageSeoCrud = crudPath({
  tag: 'Page SEO',
  collectionName: 'pageSeos',
  itemName: 'pageSeo',
  schemaName: 'PageSeo',
  publicItem: true,
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['active', 'inactive']),
    textQuery('search', 'home'),
  ],
});

const productEnquiryCrud = crudPath({
  tag: 'Product Enquiries',
  collectionName: 'productEnquiries',
  itemName: 'productEnquiry',
  schemaName: 'ProductEnquiry',
  createSchema: 'ProductEnquiryCreate',
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['new', 'contacted', 'quoted', 'closed', 'cancelled']),
    textQuery('productCode', 'sdl-10102-fsr'),
    textQuery('email', 'customer@example.com'),
    textQuery('search', 'sdl'),
  ],
  publicList: false,
  publicCreate: true,
});

const enquiryCrud = crudPath({
  tag: 'Enquiries',
  collectionName: 'enquiries',
  itemName: 'enquiry',
  schemaName: 'Enquiry',
  createSchema: 'EnquiryCreate',
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['new', 'contacted', 'in_progress', 'closed', 'cancelled']),
    textQuery('service', 'interior-design'),
    textQuery('email', 'customer@example.com'),
    textQuery('search', 'villa'),
  ],
  publicList: false,
  publicCreate: true,
});

const jobApplicationCrud = crudPath({
  tag: 'Job Applications',
  collectionName: 'applications',
  itemName: 'application',
  schemaName: 'JobApplication',
  createSchema: 'JobApplicationCreate',
  listParameters: [
    ...pageLimitParams,
    enumQuery('status', ['new', 'reviewing', 'shortlisted', 'rejected', 'hired']),
    textQuery('jobSlug', 'sales-executive'),
    textQuery('email', 'candidate@example.com'),
    textQuery('search', 'candidate'),
  ],
  publicList: false,
  publicCreate: true,
});

const productCrud = crudPath({
  tag: 'Products',
  collectionName: 'products',
  itemName: 'product',
  schemaName: 'Product',
  listParameters: [
    ...pageLimitParams,
    textQuery('query', 'frosty white'),
    textQuery('productType', 'decorative-hpl'),
    textQuery('category', 'design-master'),
    textQuery('subCategory', 'solid-textured'),
    textQuery('texture', 'flute silk raso'),
    textQuery('textureCode', 'FSR'),
    textQuery('size', '4ft*8ft'),
    textQuery('thickness', '0.8mm'),
    textQuery('width', '1220mm'),
    textQuery('productCode', 'sdl-10102-fsr'),
    enumQuery('status', ['active', 'inactive']),
    boolQuery('isActive'),
    enumQuery('sortBy', ['createdAt', 'productName', 'productCode', 'category', 'productType']),
    enumQuery('sortOrder', ['asc', 'desc']),
  ],
});

const aliasPaths = (base, paths) =>
  Object.fromEntries(
    Object.entries(paths).map(([path, value]) => [path.replace('{base}', base), value]),
  );

const resourcePaths = (base, crud, extra = {}) => {
  const paths = { '/api/v1/{base}': crud.collection, ...extra };
  if (Object.keys(crud.item).length) paths['/api/v1/{base}/{id}'] = crud.item;
  return aliasPaths(base, paths);
};

const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'SkyDecor Dubai API',
    version: '1.0.0',
    description: 'Public website data and enquiry endpoints, QR scan routes, and health checks.',
  },
  servers: [
    {
      url: 'http://localhost:8000',
      description: 'Local development server',
    },
    {
      url: '/',
      description: 'Current host',
    },
  ],
  tags: [
    { name: 'Health' },
    { name: 'Blogs' },
    { name: 'Events' },
    { name: 'Jobs' },
    { name: 'Job Applications' },
    { name: 'Page SEO' },
    { name: 'Products' },
    { name: 'Product Enquiries' },
    { name: 'Enquiries' },
    { name: 'QR Codes' },
    { name: 'Scan' },
  ],
  paths: {
    '/api/v1/design-ideas': {
      get: { tags: ['Design Ideas'], summary: 'List published design ideas', parameters: pageLimitParams, responses: { 200: ok(), 400: validationError } },
    },
    '/api/v1/design-ideas/slug/{slug}': {
      get: { tags: ['Design Ideas'], summary: 'Get a published design idea', parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: ok(), 404: notFound } },
    },
    '/api/v1/home-slides': {
      get: { tags: ['Home Slides'], summary: 'List active homepage slides', parameters: pageLimitParams, responses: { 200: ok(), 400: validationError } },
    },
    '/api/v1/catalogs': {
      get: { tags: ['Catalogues'], summary: 'List catalogues', parameters: pageLimitParams, responses: { 200: ok(), 400: validationError } },
    },
    '/api/v1/certificates': {
      get: { tags: ['Certificates'], summary: 'List certificates', parameters: pageLimitParams, responses: { 200: ok(), 400: validationError } },
    },
    '/api/v1/page-banners/lookup': {
      get: {
        tags: ['Page Banners'],
        summary: 'Get the banner for a page path',
        parameters: [{ name: 'path', in: 'query', required: true, schema: { type: 'string', example: '/about-us' } }],
        responses: { 200: ok('Banner or null'), 400: validationError },
      },
    },
    '/api-docs': {
      get: {
        tags: ['Health'],
        summary: 'Open Swagger UI',
        responses: {
          200: {
            description: 'Swagger UI HTML page',
            content: {
              'text/html': {
                schema: { type: 'string' },
              },
            },
          },
        },
      },
    },
    '/api-docs.json': {
      get: {
        tags: ['Health'],
        summary: 'Get raw OpenAPI document',
        responses: {
          200: {
            description: 'OpenAPI document',
            content: {
              'application/json': {
                schema: { type: 'object' },
              },
            },
          },
        },
      },
    },
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Liveness check',
        responses: {
          200: {
            ...ok('Process is alive'),
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: success,
                    data: {
                      type: 'object',
                      properties: {
                        health: { type: 'string', example: 'ok' },
                      },
                    },
                    requestId: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/ready': {
      get: {
        tags: ['Health'],
        summary: 'Readiness check',
        responses: {
          200: {
            ...ok('Database is connected'),
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: success,
                    data: {
                      type: 'object',
                      properties: {
                        db: { type: 'string', example: 'connected' },
                      },
                    },
                    requestId: { type: 'string' },
                  },
                },
              },
            },
          },
          503: {
            ...ok('Database is disconnected'),
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'error' },
                    data: {
                      type: 'object',
                      properties: {
                        db: { type: 'string', example: 'disconnected' },
                      },
                    },
                    requestId: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    ...resourcePaths('blogs', blogCrud, {
      '/api/v1/{base}/slug/{slug}': withSlugLookup('Blogs', 'blog', 'Blog'),
    }),
    ...resourcePaths('events', eventCrud, {
      '/api/v1/{base}/slug/{slug}': withSlugLookup('Events', 'event', 'Event'),
    }),
    ...resourcePaths('jobs', jobCrud, {
      '/api/v1/{base}/slug/{slug}': withSlugLookup('Jobs', 'job', 'Job'),
    }),
    ...resourcePaths('job-applications', jobApplicationCrud),
    ...resourcePaths('page-seos', pageSeoCrud, {
      '/api/v1/{base}/slug/{slug}': withSlugLookup('Page SEO', 'pageSeo', 'PageSeo'),
    }),
    ...resourcePaths('page-seo', pageSeoCrud, {
      '/api/v1/{base}/slug/{slug}': withSlugLookup('Page SEO', 'pageSeo', 'PageSeo'),
    }),
    ...resourcePaths('product-enquiries', productEnquiryCrud),
    ...resourcePaths('product-enquiry', productEnquiryCrud),
    ...resourcePaths('enquiries', enquiryCrud),
    ...resourcePaths('enquiry', enquiryCrud),
    ...resourcePaths('products', productCrud, {
      '/api/v1/{base}/filters': {
        get: {
          tags: ['Products'],
          summary: 'Get product filter options',
          parameters: [
            textQuery('productType', 'decorative-hpl'),
            textQuery('category', 'design-master'),
            textQuery('subCategory', 'solid-textured'),
            textQuery('texture', 'flute silk raso'),
          ],
          responses: {
            200: ok('Filter options'),
          },
        },
      },
      '/api/v1/{base}/autocomplete': {
        get: {
          tags: ['Products'],
          summary: 'Get product autocomplete suggestions',
          parameters: [
            {
              name: 'query',
              in: 'query',
              required: true,
              schema: { type: 'string', minLength: 2, example: 'sdl' },
            },
            {
              name: 'limit',
              in: 'query',
              schema: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
            },
          ],
          responses: {
            200: ok('Autocomplete suggestions'),
            400: validationError,
          },
        },
      },
      '/api/v1/{base}/lookup/{slugOrId}': {
        get: {
          tags: ['Products'],
          summary: 'Get product by MongoDB id or product code slug',
          parameters: [
            {
              name: 'slugOrId',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'sdl-10102-fsr' },
            },
          ],
          responses: {
            200: {
              ...ok('Product details'),
              content: {
                'application/json': {
                  schema: itemResponse('product', 'Product'),
                },
              },
            },
            404: notFound,
          },
        },
      },
    }),
    ...resourcePaths('product', productCrud, {
      '/api/v1/{base}/filters': {
        get: {
          tags: ['Products'],
          summary: 'Get product filter options',
          responses: { 200: ok('Filter options') },
        },
      },
      '/api/v1/{base}/autocomplete': {
        get: {
          tags: ['Products'],
          summary: 'Get product autocomplete suggestions',
          parameters: [textQuery('query', 'sdl')],
          responses: { 200: ok('Autocomplete suggestions'), 400: validationError },
        },
      },
      '/api/v1/{base}/lookup/{slugOrId}': {
        get: {
          tags: ['Products'],
          summary: 'Get product by MongoDB id or product code slug',
          parameters: [
            {
              name: 'slugOrId',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'sdl-10102-fsr' },
            },
          ],
          responses: { 200: ok('Product details'), 404: notFound },
        },
      },
    }),
    ...aliasPaths('qrcodes', {
      '/api/v1/{base}/scan/{code}': {
        get: {
          tags: ['QR Codes', 'Scan'],
          summary: 'Scan QR code and redirect to product PDF',
          parameters: [
            {
              name: 'code',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'SDL-10102-FSR' },
            },
          ],
          responses: {
            302: { description: 'Redirects to the QR code product PDF URL' },
            404: notFound,
            410: gone,
          },
        },
      },
      '/api/v1/{base}/scan/{productType}/{productCode}': {
        post: {
          tags: ['QR Codes', 'Scan'],
          summary: 'Record QR code scan',
          parameters: [
            {
              name: 'productType',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'design-master' },
            },
            {
              name: 'productCode',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'SDL-10102-FSR' },
            },
          ],
          requestBody: jsonBody('QRCodeScanRequest', false),
          responses: {
            200: {
              ...ok('Scan recorded'),
              content: {
                'application/json': {
                  schema: itemResponse('qrCode', 'QRCode'),
                },
              },
            },
            404: notFound,
            410: gone,
          },
        },
      },
    }),
    ...aliasPaths('qrcode', {
      '/api/v1/{base}/scan/{code}': {
        get: {
          tags: ['QR Codes', 'Scan'],
          summary: 'Scan QR code and redirect to product PDF',
          parameters: [
            {
              name: 'code',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'SDL-10102-FSR' },
            },
          ],
          responses: { 302: { description: 'Redirects to PDF' }, 404: notFound, 410: gone },
        },
      },
      '/api/v1/{base}/scan/{productType}/{productCode}': {
        post: {
          tags: ['QR Codes', 'Scan'],
          summary: 'Record QR code scan',
          parameters: [
            {
              name: 'productType',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'design-master' },
            },
            {
              name: 'productCode',
              in: 'path',
              required: true,
              schema: { type: 'string', example: 'SDL-10102-FSR' },
            },
          ],
          responses: { 200: ok('Scan recorded'), 404: notFound, 410: gone },
        },
      },
    }),
    '/scan/qr-code/{productType}/{productCode}': {
      get: {
        tags: ['Scan'],
        summary: 'Scan QR code and redirect to product PDF',
        parameters: [
          {
            name: 'productType',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'design-master' },
          },
          {
            name: 'productCode',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'SDL-10102-FSR' },
          },
        ],
        responses: {
          302: { description: 'Redirects to the product PDF URL' },
          404: notFound,
          410: gone,
        },
      },
    },
    '/scan/{code}': {
      get: {
        tags: ['Scan'],
        summary: 'Scan QR code by code and redirect to product PDF',
        parameters: [
          {
            name: 'code',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'SDL-10102-FSR' },
          },
        ],
        responses: {
          302: { description: 'Redirects to the product PDF URL' },
          404: notFound,
          410: gone,
        },
      },
    },
  },
  components: {
    schemas: {
      Error: errorResponse,
      BlogFaq: {
        type: 'object',
        required: ['question', 'answer'],
        properties: { question: { type: 'string' }, answer: { type: 'string' } },
      },
      BlogSeo: {
        type: 'object',
        properties: {
          metaKeywords: { type: 'array', items: { type: 'string' } },
          canonicalUrl: { type: 'string', format: 'uri' },
          ogTitle: { type: 'string', maxLength: 70 },
          ogDescription: { type: 'string', maxLength: 170 },
          ogImage: { type: 'string', format: 'uri' },
          twitterTitle: { type: 'string', maxLength: 70 },
          twitterDescription: { type: 'string', maxLength: 170 },
          twitterImage: { type: 'string', format: 'uri' },
          robots: { type: 'string', enum: ['index,follow', 'noindex,follow', 'index,nofollow', 'noindex,nofollow'] },
          structuredData: {
            type: 'array',
            description: 'Multiple JSON-LD objects, such as BlogPosting, BreadcrumbList and FAQPage.',
            items: { type: 'object', required: ['@type'], additionalProperties: true, properties: { '@type': { type: 'string' } } },
          },
        },
      },
      Blog: {
        type: 'object',
        properties: {
          _id: objectId,
          title: { type: 'string', example: 'Interior Design Ideas in Dubai' },
          slug: { type: 'string', example: 'interior-design-ideas-dubai' },
          excerpt: { type: 'string' },
          content: { type: 'string', description: 'React Quill HTML content.' },
          coverImage: { type: 'string', format: 'uri' },
          authorName: { type: 'string', example: 'SkyDecor Dubai' },
          categories: { type: 'array', items: { type: 'string' } },
          tags: { type: 'array', items: { type: 'string' } },
          metaTitle: { type: 'string' },
          metaDescription: { type: 'string' },
          seo: { $ref: '#/components/schemas/BlogSeo' },
          faqs: { type: 'array', items: { $ref: '#/components/schemas/BlogFaq' } },
          status: { type: 'string', enum: ['draft', 'published', 'archived'] },
          isFeatured: { type: 'boolean' },
          publishedAt: dateTime,
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      Event: {
        type: 'object',
        properties: {
          _id: objectId,
          title: { type: 'string' },
          slug: { type: 'string' },
          shortDescription: { type: 'string' },
          description: { type: 'string' },
          highlights: { type: 'array', items: { type: 'string' } },
          startDate: dateTime,
          endDate: dateTime,
          location: { $ref: '#/components/schemas/EventLocation' },
          coverImage: { type: 'string', description: 'HTTPS image URL or local /images/ path.' },
          images: { type: 'array', items: { type: 'string' }, description: 'Gallery image URLs or local /images/ paths.' },
          registrationUrl: { type: 'string', format: 'uri' },
          metaTitle: { type: 'string' },
          metaDescription: { type: 'string' },
          seo: { $ref: '#/components/schemas/BlogSeo' },
          status: {
            type: 'string',
            enum: ['draft', 'upcoming', 'ongoing', 'completed', 'cancelled'],
          },
          isFeatured: { type: 'boolean' },
          hasEnded: { type: 'boolean' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      EventLocation: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          address: { type: 'string' },
          city: { type: 'string', example: 'Dubai' },
          country: { type: 'string', example: 'UAE' },
        },
      },
      Job: {
        type: 'object',
        properties: {
          _id: objectId,
          title: { type: 'string', example: 'Sales Executive' },
          slug: { type: 'string', example: 'sales-executive' },
          department: { type: 'string', example: 'Sales' },
          location: { type: 'string', example: 'Dubai, UAE' },
          employmentType: {
            type: 'string',
            enum: ['full-time', 'part-time', 'contract', 'internship'],
          },
          experienceLevel: { type: 'string', example: '2+ years' },
          summary: { type: 'string' },
          description: { type: 'string' },
          responsibilities: { type: 'array', items: { type: 'string' } },
          requirements: { type: 'array', items: { type: 'string' } },
          benefits: { type: 'array', items: { type: 'string' } },
          status: { type: 'string', enum: ['draft', 'open', 'closed'] },
          isFeatured: { type: 'boolean' },
          publishedAt: dateTime,
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      JobApplication: {
        type: 'object',
        properties: {
          _id: objectId,
          job: objectId,
          jobSlug: { type: 'string', example: 'sales-executive' },
          jobTitle: { type: 'string', example: 'Sales Executive' },
          fullName: { type: 'string', example: 'Candidate Name' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          currentCompany: { type: 'string' },
          portfolioUrl: { type: 'string', format: 'uri' },
          resumeUrl: { type: 'string', format: 'uri' },
          message: { type: 'string' },
          status: {
            type: 'string',
            enum: ['new', 'reviewing', 'shortlisted', 'rejected', 'hired'],
          },
          notes: { type: 'string' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      JobApplicationCreate: {
        type: 'object',
        required: ['jobSlug', 'fullName', 'email', 'phone'],
        properties: {
          jobSlug: { type: 'string', example: 'sales-executive' },
          fullName: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          currentCompany: { type: 'string' },
          portfolioUrl: { type: 'string', format: 'uri' },
          resumeUrl: { type: 'string', format: 'uri' },
          message: { type: 'string' },
        },
      },
      PageSeo: {
        type: 'object',
        properties: {
          _id: objectId,
          pageName: { type: 'string' },
          pageSlug: { type: 'string' },
          metaTitle: { type: 'string' },
          metaDescription: { type: 'string' },
          metaKeywords: { type: 'array', items: { type: 'string' } },
          canonicalUrl: { type: 'string', format: 'uri' },
          ogTitle: { type: 'string' },
          ogDescription: { type: 'string' },
          ogImage: { type: 'string', format: 'uri' },
          twitterTitle: { type: 'string' },
          twitterDescription: { type: 'string' },
          twitterImage: { type: 'string', format: 'uri' },
          robots: {
            type: 'string',
            enum: ['index,follow', 'noindex,follow', 'index,nofollow', 'noindex,nofollow'],
          },
          status: { type: 'string', enum: ['active', 'inactive'] },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      Product: {
        type: 'object',
        properties: {
          _id: objectId,
          id: { type: 'integer', example: 1 },
          productCode: { type: 'string', example: 'sdl-10102-fsr' },
          productCodeSlug: { type: 'string', example: 'sdl-10102-fsr' },
          productType: { type: 'string', example: 'decorative-hpl' },
          productTypeSlug: { type: 'string', example: 'decorative-hpl' },
          productName: { type: 'string', example: 'sdl-10102' },
          designName: { type: 'string', example: 'frosty white' },
          category: { type: 'string', example: 'design-master' },
          categorySlug: { type: 'string', example: 'design-master' },
          subCategory: { type: 'string', example: 'solid-textured' },
          subCategorySlug: { type: 'string', example: 'solid-textured' },
          textureCode: { type: 'string', example: 'FSR' },
          texture: { type: 'string', example: 'flute silk raso' },
          textureSlug: { type: 'string', example: 'flute-silk-raso' },
          size: { type: 'string', example: '4ft*8ft' },
          thickness: { type: 'string', example: '0.8mm' },
          width: { type: 'string', example: '1220mm' },
          image: { type: 'array', items: { type: 'string', format: 'uri' } },
          images: { type: 'array', items: { type: 'string', format: 'uri' } },
          pdfUrlPath: { type: 'string', format: 'uri' },
          isActive: { type: 'boolean', example: true },
          status: { type: 'string', enum: ['active', 'inactive'], example: 'active' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      Enquiry: {
        type: 'object',
        properties: {
          _id: objectId,
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          subject: { type: 'string' },
          service: { type: 'string' },
          message: { type: 'string' },
          source: { type: 'string', enum: ['website', 'whatsapp', 'phone', 'email', 'admin'] },
          status: {
            type: 'string',
            enum: ['new', 'contacted', 'in_progress', 'closed', 'cancelled'],
          },
          assignedTo: { type: 'string' },
          notes: { type: 'string' },
          ipAddress: { type: 'string' },
          userAgent: { type: 'string' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      EnquiryCreate: {
        type: 'object',
        required: ['name', 'email', 'phone', 'message'],
        properties: {
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          subject: { type: 'string' },
          service: { type: 'string' },
          message: { type: 'string' },
        },
      },
      ProductEnquiry: {
        type: 'object',
        properties: {
          _id: objectId,
          product: objectId,
          productCode: { type: 'string' },
          productName: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          companyName: { type: 'string' },
          quantity: { type: 'integer', minimum: 1 },
          message: { type: 'string' },
          source: { type: 'string', enum: ['website', 'whatsapp', 'phone', 'email', 'admin'] },
          status: { type: 'string', enum: ['new', 'contacted', 'quoted', 'closed', 'cancelled'] },
          assignedTo: { type: 'string' },
          notes: { type: 'string' },
          ipAddress: { type: 'string' },
          userAgent: { type: 'string' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      ProductEnquiryCreate: {
        type: 'object',
        required: ['productCode', 'name', 'email', 'phone'],
        properties: {
          productCode: { type: 'string', example: 'sdl-10102-fsr' },
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          companyName: { type: 'string' },
          quantity: { type: 'integer', minimum: 1, default: 1 },
          message: { type: 'string' },
        },
      },
      QRCode: {
        type: 'object',
        properties: {
          _id: objectId,
          id: { type: 'integer', example: 1 },
          productCode: { type: 'string', example: 'SDL-10102-FSR' },
          productName: { type: 'string', example: 'sdl-10102' },
          category: { type: 'string', example: 'solid' },
          subcategory: { type: 'string', example: 'solid-textured' },
          productType: { type: 'string', example: 'design-master' },
          qrCodeImage: { type: 'string', format: 'uri' },
          linkInQrCode: { type: 'string', format: 'uri' },
          productPdfPath: { type: 'string', format: 'uri' },
          productImageUrl: { type: 'string', format: 'uri' },
          scanCount: { type: 'integer', example: 3 },
          lastScannedAt: dateTime,
          scanHistory: {
            type: 'array',
            items: { $ref: '#/components/schemas/QRCodeScanHistory' },
          },
          status: { type: 'string', enum: ['active', 'inactive', 'expired'] },
          expiryDate: dateTime,
          generatedBy: { type: 'string', example: 'system' },
          isExpired: { type: 'boolean' },
          fullProductName: { type: 'string' },
          createdAt: dateTime,
          updatedAt: dateTime,
        },
      },
      QRCodeScanHistory: {
        type: 'object',
        properties: {
          scannedAt: dateTime,
          ipAddress: { type: 'string' },
          userAgent: { type: 'string' },
        },
      },
      QRCodeScanRequest: {
        type: 'object',
        properties: {
          location: { type: 'string', example: 'Dubai showroom' },
        },
      },
    },
  },
};

export default openApiDocument;
