import { Router } from 'express';
import { query } from 'express-validator';

import HomeSlide from '../model/homeSlide.model.js';
import { validate } from '../validator/index.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList } from '../utils/response.js';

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
    const [slides, total] = await Promise.all([
      HomeSlide.find(filter)
        .sort({ sortOrder: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      HomeSlide.countDocuments(filter),
    ]);
    sendList(res, 'slides', slides, { page, limit, total, pages: Math.ceil(total / limit) });
  });

router.get('/', pagination, list({ isActive: true }));

export default router;
