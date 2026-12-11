import Blog from '../model/blog.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList, sendSuccess } from '../utils/response.js';

export const getBlogs = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const { status, category, tag, isFeatured, search } = req.query;
  const filter = {};

  if (status === 'published') filter.status = status;
  if (category) filter.categories = category.toLowerCase();
  if (tag) filter.tags = tag.toLowerCase();
  if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
  if (search) {
    const re = new RegExp(search, 'i');
    filter.$or = [{ title: re }, { excerpt: re }, { content: re }];
  }

  const [blogs, total] = await Promise.all([
    Blog.findPublished(filter).skip(skip).limit(limit),
    Blog.countDocuments({ ...filter, status: 'published' }),
  ]);

  sendList(res, 'blogs', blogs, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
});

export const getBlog = catchAsync(async (req, res, next) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    return next(new AppError('Blog not found.', 404, 'BLOG_NOT_FOUND'));
  }

  sendSuccess(res, { blog });
});

export const getBlogBySlug = catchAsync(async (req, res, next) => {
  const blog = await Blog.findPublishedBySlug(req.params.slug);

  if (!blog) {
    return next(new AppError('Blog not found.', 404, 'BLOG_NOT_FOUND'));
  }

  sendSuccess(res, { blog });
});
