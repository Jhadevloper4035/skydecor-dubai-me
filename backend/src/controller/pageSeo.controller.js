import PageSeo from '../model/pageSeo.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList, sendSuccess } from '../utils/response.js';
import createSlug from '../utils/slug.js';

export const getPageSeos = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const { status, search } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (search) {
    const re = new RegExp(search, 'i');
    filter.$or = [{ pageName: re }, { pageSlug: re }, { metaTitle: re }];
  }

  const [pageSeos, total] = await Promise.all([
    PageSeo.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    PageSeo.countDocuments(filter),
  ]);

  sendList(res, 'pageSeos', pageSeos, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
});

export const getPageSeo = catchAsync(async (req, res, next) => {
  const pageSeo = await PageSeo.findById(req.params.id);

  if (!pageSeo) {
    return next(new AppError('Page SEO not found.', 404, 'PAGE_SEO_NOT_FOUND'));
  }

  sendSuccess(res, { pageSeo });
});

export const getPageSeoBySlug = catchAsync(async (req, res, next) => {
  const pageSeo = await PageSeo.findOne({ pageSlug: createSlug(req.params.slug) });

  if (!pageSeo) {
    return next(new AppError('Page SEO not found.', 404, 'PAGE_SEO_NOT_FOUND'));
  }

  sendSuccess(res, { pageSeo });
});
