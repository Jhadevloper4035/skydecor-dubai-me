import mongoose from 'mongoose';
import { optionalHttpUrl } from '../utils/schemaValidators.js';

export const seoSchema = new mongoose.Schema(
  {
    metaKeywords: [{ type: String, trim: true }],
    canonicalUrl: { type: String, trim: true, validate: optionalHttpUrl },
    ogTitle: { type: String, trim: true, maxlength: 70 },
    ogDescription: { type: String, trim: true, maxlength: 170 },
    ogImage: { type: String, trim: true, validate: optionalHttpUrl },
    twitterTitle: { type: String, trim: true, maxlength: 70 },
    twitterDescription: { type: String, trim: true, maxlength: 170 },
    twitterImage: { type: String, trim: true, validate: optionalHttpUrl },
    robots: {
      type: String,
      enum: ['index,follow', 'noindex,follow', 'index,nofollow', 'noindex,nofollow'],
    },
    structuredData: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
      validate: (items) => items.every(isStructuredData),
    },
  },
  { _id: false },
);

function isStructuredData(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    !Array.isArray(item) &&
    typeof item['@type'] === 'string' &&
    item['@type'].trim().length > 0
  );
}
