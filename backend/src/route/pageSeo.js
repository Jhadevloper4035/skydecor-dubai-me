import { Router } from 'express';

import { getPageSeo, getPageSeoBySlug, getPageSeos } from '../controller/pageSeo.controller.js';
import { validate } from '../validator/index.js';
import {
  listPageSeosValidator,
  pageSeoIdValidator,
  pageSeoSlugValidator,
} from '../validator/pageSeo.validator.js';

const router = Router();

router.route('/').get(listPageSeosValidator, validate, getPageSeos);

router.get('/slug/:slug', pageSeoSlugValidator, validate, getPageSeoBySlug);

router.get('/:id', pageSeoIdValidator, validate, getPageSeo);

export default router;
