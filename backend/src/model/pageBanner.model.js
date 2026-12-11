import mongoose from 'mongoose';
import { breadcrumbHref, imageUrl, normalizePath, pagePath } from '../utils/pageBanner.js';

const breadcrumbSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 120 },
    href: { type: String, default: '', validate: (value) => value === '' || breadcrumbHref(value) },
  },
  { _id: false },
);

const pageBannerSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      set: normalizePath,
      validate: pagePath,
    },
    desktop: { type: String, required: true, trim: true, validate: imageUrl },
    tablet: {
      type: String,
      default: '',
      trim: true,
      validate: (value) => value === '' || imageUrl(value),
    },
    mobile: {
      type: String,
      default: '',
      trim: true,
      validate: (value) => value === '' || imageUrl(value),
    },
    breadcrumbs: {
      type: [breadcrumbSchema],
      default: [],
      validate: (items) => items.length <= 12,
    },
  },
  { timestamps: true },
);

export default mongoose.model('PageBanner', pageBannerSchema);
