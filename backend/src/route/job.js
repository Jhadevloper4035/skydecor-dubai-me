import { Router } from 'express';

import { getJobBySlug, getJobs } from '../controller/job.controller.js';
import { validate } from '../validator/index.js';
import { jobSlugValidator, listJobsValidator } from '../validator/job.validator.js';

const router = Router();

router.route('/').get(listJobsValidator, validate, getJobs);

router.get('/slug/:slug', jobSlugValidator, validate, getJobBySlug);

export default router;
