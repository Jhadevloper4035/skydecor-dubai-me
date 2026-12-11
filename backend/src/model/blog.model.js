import mongoose from 'mongoose';

import createSlug from '../utils/slug.js';
import { seoSchema } from './seoFields.js';
import { optionalHttpUrl } from '../utils/schemaValidators.js';

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      set: createSlug,
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: 300,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    coverImage: {
      type: String,
      trim: true,
      validate: optionalHttpUrl,
    },
    authorName: {
      type: String,
      default: 'SkyDecor Dubai',
      trim: true,
    },
    categories: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    metaTitle: {
      type: String,
      trim: true,
      maxlength: 70,
    },
    metaDescription: {
      type: String,
      trim: true,
      maxlength: 170,
    },
    seo: { type: seoSchema, default: () => ({}) },
    faqs: { type: [faqSchema], default: [] },
    sections: {
      type: [
        new mongoose.Schema(
          {
            heading: { type: String, required: true, trim: true },
            paragraphs: [{ type: String, required: true, trim: true }],
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

blogSchema.index({ slug: 1, status: 1 });
blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ categories: 1, status: 1 });

blogSchema.pre('save', function setPublishedAt() {
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

blogSchema.statics.findPublished = function (filter = {}) {
  return this.find({ ...filter, status: 'published' }).sort({ publishedAt: -1 });
};

blogSchema.statics.findPublishedBySlug = function (slug) {
  return this.findOne({
    slug: createSlug(slug),
    status: 'published',
  });
};

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;
