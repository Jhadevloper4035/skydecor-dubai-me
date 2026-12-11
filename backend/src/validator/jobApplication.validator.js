import { body } from 'express-validator';
import { optionalHttpUrl } from '../utils/schemaValidators.js';

export const createJobApplicationValidator = [
  body('jobSlug').trim().notEmpty().withMessage('is required'),
  body('fullName').trim().notEmpty().withMessage('is required'),
  body('email').trim().isEmail().withMessage('must be a valid email'),
  body('phone').trim().notEmpty().withMessage('is required'),
  body('currentCompany').optional().trim().notEmpty().withMessage('cannot be empty'),
  body('portfolioUrl')
    .optional()
    .custom(optionalHttpUrl)
    .withMessage('must be an HTTP or HTTPS URL'),
  body('resumeUrl').optional().custom(optionalHttpUrl).withMessage('must be an HTTP or HTTPS URL'),
  body('message').optional().trim().notEmpty().withMessage('cannot be empty'),
];
