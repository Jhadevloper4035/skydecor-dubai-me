import Enquiry from '../model/enquiry.model.js';
import catchAsync from '../utils/catchAsync.js';
import { sendCreated } from '../utils/response.js';

const publicEnquiryFields = ['name', 'email', 'phone', 'subject', 'service', 'message'];

const pickFields = (body, fields) =>
  fields.reduce((payload, field) => {
    if (body[field] !== undefined) payload[field] = body[field];
    return payload;
  }, {});

export const createEnquiry = catchAsync(async (req, res) => {
  const payload = pickFields(req.body, publicEnquiryFields);
  payload.source = 'website';
  payload.ipAddress = req.ip;
  payload.userAgent = req.get('User-Agent');

  const enquiry = await Enquiry.create(payload);

  sendCreated(res, { enquiry });
});
