import Event from '../model/events.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList, sendSuccess } from '../utils/response.js';

export const getEvents = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const { status, isFeatured, search } = req.query;
  const filter = {};

  if (status && ['upcoming', 'ongoing', 'completed'].includes(status)) {
    filter.status = status;
  }
  if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
  if (search) {
    const re = new RegExp(search, 'i');
    filter.$or = [{ title: re }, { shortDescription: re }, { description: re }];
  }

  const [events, total] = await Promise.all([
    Event.findPublicEvents(filter).sort({ startDate: -1, createdAt: -1 }).skip(skip).limit(limit),
    Event.countDocuments({
      ...filter,
      status: filter.status || { $in: ['upcoming', 'ongoing', 'completed'] },
    }),
  ]);

  sendList(res, 'events', events, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
});

export const getEventBySlug = catchAsync(async (req, res, next) => {
  const event = await Event.findPublicBySlug(req.params.slug);

  if (!event) {
    return next(new AppError('Event not found.', 404, 'EVENT_NOT_FOUND'));
  }

  sendSuccess(res, { event });
});
