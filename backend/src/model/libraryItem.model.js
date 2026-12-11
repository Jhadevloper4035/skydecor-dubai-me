import mongoose from 'mongoose';
import { imageUrl } from '../utils/pageBanner.js';
import { httpUrl } from '../utils/schemaValidators.js';

const libraryItemSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ['catalog', 'certificate'], required: true },
    key: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    categoryLabel: { type: String, required: true, trim: true },
    categoryOrder: { type: Number, default: 0, min: 0, validate: Number.isInteger },
    image: { type: String, required: true, validate: imageUrl },
    pdf: {
      type: String,
      required: true,
      validate: (value) =>
        httpUrl(value) ||
        (/^\/catalogs\/(?!\/)[a-zA-Z0-9._/-]+\.pdf$/i.test(value) &&
          !value.split('/').includes('..')),
    },
    description: { type: String, default: '' },
    fileName: { type: String, default: '' },
    sortOrder: { type: Number, default: 0, min: 0, validate: Number.isInteger },
  },
  { timestamps: true },
);

libraryItemSchema.index({ kind: 1, sortOrder: 1 });

export default mongoose.model('LibraryItem', libraryItemSchema);
