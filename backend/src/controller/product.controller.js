import mongoose from 'mongoose';

import Product from '../model/product.model.js';
import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import { sendList, sendSuccess } from '../utils/response.js';
import createSlug from '../utils/slug.js';

const findProductBySlugOrId = (slugOrId) => {
  if (mongoose.Types.ObjectId.isValid(slugOrId)) {
    return Product.findById(slugOrId);
  }

  return Product.findOne({
    $or: [{ productCodeSlug: createSlug(slugOrId) }, { productCode: slugOrId.toLowerCase() }],
  });
};

export const getProducts = catchAsync(async (req, res) => {
  const searchParams = {
    ...req.query,
    isActive: req.query.isActive === undefined ? true : req.query.isActive === 'true',
  };

  const { products, pagination } = await Product.searchProducts(searchParams);

  sendList(res, 'products', products, pagination);
});

export const getProduct = catchAsync(async (req, res, next) => {
  const product = await findProductBySlugOrId(req.params.slugOrId);

  if (!product) {
    return next(new AppError('Product not found.', 404, 'PRODUCT_NOT_FOUND'));
  }

  sendSuccess(res, { product });
});

export const getProductFilterOptions = catchAsync(async (req, res) => {
  const options = await Product.getFilterOptions(req.query);

  sendSuccess(res, { options });
});

export const getProductAutocomplete = catchAsync(async (req, res) => {
  const suggestions = await Product.getAutocompleteSuggestions(req.query.query, req.query.limit);

  sendSuccess(res, { suggestions }, 200, { results: suggestions.length });
});
