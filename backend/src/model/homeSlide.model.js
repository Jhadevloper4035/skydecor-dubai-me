import mongoose from 'mongoose';
import { imageUrl } from '../utils/pageBanner.js';

const homeSlideSchema = new mongoose.Schema(
  {
    imgSrc: { type: String, required: true, trim: true, validate: imageUrl },
    tabletImgSrc: {
      type: String,
      trim: true,
      default: '',
      validate: (value) => value === '' || imageUrl(value),
    },
    mobileImgSrc: {
      type: String,
      trim: true,
      default: '',
      validate: (value) => value === '' || imageUrl(value),
    },
    alt: { type: String, required: true, trim: true, maxlength: 200 },
    subheading: { type: String, trim: true, maxlength: 200, default: '' },
    heading: { type: String, trim: true, maxlength: 300, default: '' },
    btnText: { type: String, trim: true, maxlength: 100, default: '' },
    sortOrder: { type: Number, default: 0, min: 0, max: 1000000, validate: Number.isInteger },
    isActive: { type: Boolean, default: true },
    seedKey: { type: String, unique: true, sparse: true, select: false },
  },
  { timestamps: true },
);

homeSlideSchema.index({ isActive: 1, sortOrder: 1 });
export default mongoose.model('HomeSlide', homeSlideSchema);
