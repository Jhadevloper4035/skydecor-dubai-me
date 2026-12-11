import { body } from 'express-validator';

export const createEnquiryValidator = [
  body('name').trim().notEmpty().withMessage('is required'),
  body('email').trim().isEmail().withMessage('must be a valid email'),
  body('phone').trim().notEmpty().withMessage('is required'),
  body('subject').optional().trim().notEmpty().withMessage('cannot be empty'),
  body('service').optional().trim().notEmpty().withMessage('cannot be empty'),
  body('message').trim().notEmpty().withMessage('is required'),
];
