import { Router } from 'express';
import { param, query } from 'express-validator';
import DesignIdea from '../model/designIdea.model.js';
import { validate } from '../validator/index.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import createSlug from '../utils/slug.js';
import { sendList, sendSuccess } from '../utils/response.js';

const router = Router();
const pagination = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validate,
];
const list = (filter) =>
  catchAsync(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 100;
    const [ideas, total] = await Promise.all([
      DesignIdea.find(filter)
        .sort({ sortOrder: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      DesignIdea.countDocuments(filter),
    ]);
    sendList(res, 'designIdeas', ideas, { page, limit, total, pages: Math.ceil(total / limit) });
  });
router.get(
  '/slug/:slug',
  param('slug').isString().trim().notEmpty().isLength({ max: 160 }),
  validate,
  catchAsync(async (req, res, next) => {
    const idea = await DesignIdea.findOne({
      slug: createSlug(req.params.slug),
      status: 'published',
    }).lean();
    if (!idea) return next(new AppError('Design idea not found.', 404, 'DESIGN_IDEA_NOT_FOUND'));
    sendSuccess(res, { designIdea: idea });
  }),
);
router.get('/', pagination, list({ status: 'published' }));

export default router;
