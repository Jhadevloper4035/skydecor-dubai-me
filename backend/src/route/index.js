import { Router } from 'express';

import blogRouter from './blog.js';
import designIdeaRouter from './designIdea.js';
import enquiryRouter from './enquiry.js';
import eventRouter from './event.js';
import jobApplicationRouter from './jobApplication.js';
import jobRouter from './job.js';
import homeSlideRouter from './homeSlide.js';
import libraryRouter from './library.js';
import pageSeoRouter from './pageSeo.js';
import pageBannerRouter from './pageBanner.js';
import productEnquiryRouter from './productEnquiry.js';
import productRouter from './product.js';
import qrCodeRouter from './qrcode.js';

const router = Router();

router.use('/', libraryRouter);

router.use('/blogs', blogRouter);
router.use('/design-ideas', designIdeaRouter);
router.use('/events', eventRouter);
router.use('/jobs', jobRouter);
router.use('/home-slides', homeSlideRouter);
router.use('/job-applications', jobApplicationRouter);
router.use('/page-seos', pageSeoRouter);
router.use('/page-seo', pageSeoRouter);
router.use('/page-banners', pageBannerRouter);
router.use('/product-enquiries', productEnquiryRouter);
router.use('/product-enquiry', productEnquiryRouter);
router.use('/products', productRouter);
router.use('/product', productRouter);
router.use('/enquiries', enquiryRouter);
router.use('/enquiry', enquiryRouter);
router.use('/qrcodes', qrCodeRouter);
router.use('/qrcode', qrCodeRouter);
export default router;
