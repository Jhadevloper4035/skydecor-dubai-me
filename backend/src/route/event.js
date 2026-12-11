import { Router } from 'express';

import { getEventBySlug, getEvents } from '../controller/event.controller.js';
import { validate } from '../validator/index.js';
import { eventSlugValidator, listEventsValidator } from '../validator/event.validator.js';

const router = Router();

router.route('/').get(listEventsValidator, validate, getEvents);

router.get('/slug/:slug', eventSlugValidator, validate, getEventBySlug);

export default router;
