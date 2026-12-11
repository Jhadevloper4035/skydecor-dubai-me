import { Router } from 'express';

import { redirectQRCodeScan, scanQRCode } from '../controller/qrcode.controller.js';
import { validate } from '../validator/index.js';
import { scanQRCodeRedirectValidator, scanQRCodeValidator } from '../validator/qrcode.validator.js';

const router = Router();

router.get('/scan/:code', scanQRCodeRedirectValidator, validate, redirectQRCodeScan);
router.post('/scan/:productType/:productCode', scanQRCodeValidator, validate, scanQRCode);

export default router;
