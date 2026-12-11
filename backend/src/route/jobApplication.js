import { Router } from 'express';

import { createJobApplication } from '../controller/jobApplication.controller.js';
import { validate } from '../validator/index.js';
import { createJobApplicationValidator } from '../validator/jobApplication.validator.js';

const router = Router();

router.post('/', createJobApplicationValidator, validate, createJobApplication);

export default router;
