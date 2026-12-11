import JobApplication from '../model/jobApplication.model.js';
import JobPosting from '../model/jobPosting.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendCreated } from '../utils/response.js';

const applicationFields = [
  'fullName',
  'email',
  'phone',
  'currentCompany',
  'portfolioUrl',
  'resumeUrl',
  'message',
];

const pickFields = (body, fields) =>
  fields.reduce((payload, field) => {
    if (body[field] !== undefined && body[field] !== '') payload[field] = body[field];
    return payload;
  }, {});

export const createJobApplication = catchAsync(async (req, res, next) => {
  const job = await JobPosting.findPublicBySlug(req.body.jobSlug);

  if (!job) {
    return next(new AppError('Job not found or no longer open.', 404, 'JOB_NOT_FOUND'));
  }

  const payload = {
    ...pickFields(req.body, applicationFields),
    job: job._id,
    jobSlug: job.slug,
    jobTitle: job.title,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  };

  try {
    const application = await JobApplication.create(payload);
    sendCreated(res, { application });
  } catch (err) {
    if (err?.code === 11000) {
      return next(
        new AppError(
          'You have already applied for this job with this email.',
          409,
          'JOB_APPLICATION_EXISTS',
        ),
      );
    }

    throw err;
  }
});
