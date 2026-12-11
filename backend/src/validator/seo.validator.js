import { body } from 'express-validator';
import { optionalHttpUrl } from '../utils/schemaValidators.js';

export const seoValidators = [
  body('seo').optional().isObject({ strict: true }).withMessage('must be an object'),
  body('seo.metaKeywords').optional().isArray().withMessage('must be an array'),
  body('seo.metaKeywords.*').isString().bail().trim().notEmpty().withMessage('cannot be empty'),
  ...['canonicalUrl', 'ogImage', 'twitterImage'].map((field) =>
    body(`seo.${field}`)
      .optional()
      .custom(optionalHttpUrl)
      .withMessage('must be an HTTP or HTTPS URL'),
  ),
  ...['ogTitle', 'twitterTitle'].map((field) =>
    body(`seo.${field}`).optional().isString().bail().trim().isLength({ max: 70 }),
  ),
  ...['ogDescription', 'twitterDescription'].map((field) =>
    body(`seo.${field}`).optional().isString().bail().trim().isLength({ max: 170 }),
  ),
  body('seo.robots')
    .optional()
    .isIn(['index,follow', 'noindex,follow', 'index,nofollow', 'noindex,nofollow']),
  body('seo.structuredData').optional().isArray().withMessage('must be an array'),
  body('seo.structuredData.*').isObject({ strict: true }).withMessage('must be a JSON-LD object'),
  body('seo.structuredData.*.@type').isString().bail().trim().notEmpty().withMessage('is required'),
];
