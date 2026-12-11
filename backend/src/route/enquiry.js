import { Router } from 'express';

import { createEnquiry } from '../controller/enquiry.controller.js';
import { validate } from '../validator/index.js';
import { createEnquiryValidator } from '../validator/enquiry.validator.js';

const router = Router();

router.post('/', createEnquiryValidator, validate, createEnquiry);

export default router;
