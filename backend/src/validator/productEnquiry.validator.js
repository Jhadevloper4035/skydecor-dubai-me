import { body } from 'express-validator';

export const createProductEnquiryValidator = [
  body('productCode').trim().notEmpty().withMessage('is required'),
  body('name').trim().notEmpty().withMessage('is required'),
  body('email').trim().isEmail().withMessage('must be a valid email'),
  body('phone').trim().notEmpty().withMessage('is required'),
  body('companyName').optional().trim().notEmpty().withMessage('cannot be empty'),
  body('quantity')
    .optional()
    .isInt({ min: 1, max: 100000 })
    .withMessage('must be between 1 and 100000'),
  body('message').optional().trim().notEmpty().withMessage('cannot be empty'),
];
