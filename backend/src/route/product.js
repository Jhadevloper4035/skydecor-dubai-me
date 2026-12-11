import { Router } from 'express';

import {
  getProduct,
  getProductAutocomplete,
  getProductFilterOptions,
  getProducts,
} from '../controller/product.controller.js';
import { validate } from '../validator/index.js';
import {
  autocompleteProductsValidator,
  listProductsValidator,
  productFilterOptionsValidator,
  productLookupValidator,
} from '../validator/product.validator.js';

const router = Router();

router.get('/', listProductsValidator, validate, getProducts);

router.get('/filters', productFilterOptionsValidator, validate, getProductFilterOptions);
router.get('/autocomplete', autocompleteProductsValidator, validate, getProductAutocomplete);
router.get('/lookup/:slugOrId', productLookupValidator, validate, getProduct);

export default router;
