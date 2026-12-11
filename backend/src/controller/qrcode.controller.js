import QRCode from '../model/qrcode.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import logger from '../utils/logger.js';
import { sendSuccess } from '../utils/response.js';

const findQRCodeForScan = async ({ productCode, productType }) => {
  const filter = { productCode: productCode.toUpperCase() };

  if (productType) {
    filter.productType = productType.toLowerCase();
  }

  return QRCode.findOne(filter);
};

export const scanQRCode = catchAsync(async (req, res, next) => {
  const { productCode, productType } = req.params;

  const qrCode = await findQRCodeForScan({ productCode, productType });

  if (!qrCode) {
    return next(new AppError('QR code not found.', 404, 'QR_CODE_NOT_FOUND'));
  }

  if (!qrCode.isValid()) {
    return next(new AppError('QR code is inactive or expired.', 410, 'QR_CODE_NOT_ACTIVE'));
  }

  if (req.body?.location) {
    logger.debug('QR code scan location received', {
      requestId: req.id,
      productCode,
      productType,
    });
  }

  const updatedQRCode = await qrCode.incrementScan({
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  sendSuccess(res, { qrCode: updatedQRCode });
});

export const redirectQRCodeScan = catchAsync(async (req, res, next) => {
  const productCode = req.params.code || req.params.productCode;
  const { productType } = req.params;
  const qrCode = await findQRCodeForScan({ productCode, productType });

  if (!qrCode) {
    return next(new AppError('QR code not found.', 404, 'QR_CODE_NOT_FOUND'));
  }

  if (!qrCode.isValid()) {
    return next(new AppError('QR code is inactive or expired.', 410, 'QR_CODE_NOT_ACTIVE'));
  }

  if (!qrCode.productPdfPath) {
    return next(new AppError('QR code PDF URL not found.', 404, 'QR_CODE_PDF_NOT_FOUND'));
  }

  await QRCode.recordScan(qrCode._id, {
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  logger.info('QR code scanned and redirected', {
    requestId: req.id,
    productCode: qrCode.productCode,
    productType: qrCode.productType,
    redirectUrl: qrCode.productPdfPath,
  });

  res.redirect(302, qrCode.productPdfPath);
});
