import { Router } from 'express';

import { createProductEnquiry } from '../controller/productEnquiry.controller.js';
import { validate } from '../validator/index.js';
import { createProductEnquiryValidator } from '../validator/productEnquiry.validator.js';

const router = Router();

router.post('/', createProductEnquiryValidator, validate, createProductEnquiry);

export default router;
