import mongoose from 'mongoose';
import { imageUrl } from '../utils/pageBanner.js';
import createSlug from '../utils/slug.js';
import { seoSchema } from './seoFields.js';

const galleryImageSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true, validate: imageUrl },
    alt: { type: String, required: true, trim: true, maxlength: 200 },
  },
  { _id: false },
);

const designIdeaSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      set: createSlug,
    },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    image: { type: String, required: true, trim: true, validate: imageUrl },
    imageAlt: { type: String, required: true, trim: true, maxlength: 200 },
    intro: { type: String, required: true, trim: true, maxlength: 2000 },
    gallery: { type: [galleryImageSchema], default: [] },
    metaTitle: { type: String, trim: true, maxlength: 70 },
    metaDescription: { type: String, trim: true, maxlength: 170 },
    seo: { type: seoSchema, default: () => ({}) },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    sortOrder: { type: Number, min: 0, max: 1000000, default: 0, validate: Number.isInteger },
  },
  { timestamps: true },
);

designIdeaSchema.index({ status: 1, sortOrder: 1 });
export default mongoose.model('DesignIdea', designIdeaSchema);
