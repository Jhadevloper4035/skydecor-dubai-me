import mongoose from 'mongoose';

import createSlug from '../utils/slug.js';
import { imageUrl } from '../utils/pageBanner.js';
import { seoSchema } from './seoFields.js';
import { optionalHttpUrl } from '../utils/schemaValidators.js';

const eventSchema = new mongoose.Schema(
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
    shortDescription: {
      type: String,
      trim: true,
      maxlength: 300,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    highlights: [
      {
        type: String,
        trim: true,
      },
    ],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    location: {
      name: {
        type: String,
        trim: true,
      },
      address: {
        type: String,
        trim: true,
      },
      city: {
        type: String,
        default: 'Dubai',
        trim: true,
      },
      country: {
        type: String,
        default: 'UAE',
        trim: true,
      },
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
      validate: (value) => value === '' || imageUrl(value),
    },
    images: [
      {
        type: String,
        trim: true,
        validate: imageUrl,
      },
    ],
    registrationUrl: {
      type: String,
      trim: true,
      validate: optionalHttpUrl,
    },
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
    status: {
      type: String,
      enum: ['draft', 'upcoming', 'ongoing', 'completed', 'cancelled'],
      default: 'draft',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  },
);

eventSchema.pre('validate', function validateDateOrder() {
  if (this.startDate && this.endDate && this.endDate < this.startDate) {
    this.invalidate('endDate', 'End date must not be before start date.');
  }
});

eventSchema.index({ slug: 1, status: 1 });
eventSchema.index({ status: 1, startDate: 1 });

eventSchema.virtual('hasEnded').get(function () {
  const compareDate = this.endDate || this.startDate;
  return compareDate ? new Date() > compareDate : false;
});

eventSchema.statics.findPublicEvents = function (filter = {}) {
  const requestedStatus = filter.status;
  return this.find({
    ...filter,
    status: requestedStatus || { $in: ['upcoming', 'ongoing', 'completed'] },
  }).sort({ startDate: 1 });
};

eventSchema.statics.findPublicBySlug = function (slug) {
  return this.findOne({
    slug: createSlug(slug),
    status: { $in: ['upcoming', 'ongoing', 'completed'] },
  });
};

const Event = mongoose.model('Event', eventSchema);
export default Event;
