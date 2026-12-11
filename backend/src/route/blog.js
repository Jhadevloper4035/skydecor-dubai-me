import { Router } from 'express';

import { getBlog, getBlogBySlug, getBlogs } from '../controller/blog.controller.js';
import { validate } from '../validator/index.js';
import {
  blogIdValidator,
  blogSlugValidator,
  listBlogsValidator,
} from '../validator/blog.validator.js';

const router = Router();

router.route('/').get(listBlogsValidator, validate, getBlogs);

router.get('/slug/:slug', blogSlugValidator, validate, getBlogBySlug);

router.get('/:id', blogIdValidator, validate, getBlog);

export default router;
