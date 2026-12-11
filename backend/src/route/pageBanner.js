import { Router } from 'express';
import { query } from 'express-validator';

import PageBanner from '../model/pageBanner.model.js';
import { validate } from '../validator/index.js';
import catchAsync from '../utils/catchAsync.js';
import { sendSuccess } from '../utils/response.js';
import { normalizePath, pagePath } from '../utils/pageBanner.js';

const router = Router();

router.get(
  '/lookup',
  query('path').custom(pagePath).withMessage('must be an inner page path'),
  validate,
  catchAsync(async (req, res) => {
    const banner = await PageBanner.findOne({ path: normalizePath(req.query.path) })
      .select('path desktop tablet mobile breadcrumbs')
      .lean();
    sendSuccess(res, { banner });
  }),
);

export default router;
