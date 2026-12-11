import JobPosting from '../model/jobPosting.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList, sendSuccess } from '../utils/response.js';

export const getJobs = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const { department, employmentType, isFeatured, search } = req.query;
  const filter = {};

  if (department) filter.department = new RegExp(department, 'i');
  if (employmentType) filter.employmentType = employmentType;
  if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
  if (search) {
    const re = new RegExp(search, 'i');
    filter.$or = [{ title: re }, { department: re }, { summary: re }, { description: re }];
  }

  const [jobs, total] = await Promise.all([
    JobPosting.findPublic(filter).skip(skip).limit(limit),
    JobPosting.countDocuments({ ...filter, status: 'open' }),
  ]);

  sendList(res, 'jobs', jobs, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
});

export const getJobBySlug = catchAsync(async (req, res, next) => {
  const job = await JobPosting.findPublicBySlug(req.params.slug);

  if (!job) {
    return next(new AppError('Job not found.', 404, 'JOB_NOT_FOUND'));
  }

  sendSuccess(res, { job });
});
