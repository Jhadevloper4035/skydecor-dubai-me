import { Router } from 'express';
import { query } from 'express-validator';

import LibraryItem from '../model/libraryItem.model.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList } from '../utils/response.js';
import { validate } from '../validator/index.js';

const router = Router();
const pagination = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validate,
];

const listItems = (kind, collection) =>
  catchAsync(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 100;
    const [items, total] = await Promise.all([
      LibraryItem.find({ kind })
        .sort({ sortOrder: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      LibraryItem.countDocuments({ kind }),
    ]);
    sendList(res, collection, items, { page, limit, total, pages: Math.ceil(total / limit) });
  });

router.get('/catalogs', pagination, listItems('catalog', 'catalogs'));
router.get('/certificates', pagination, listItems('certificate', 'certificates'));

export default router;
