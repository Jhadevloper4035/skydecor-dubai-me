import mongoose from 'mongoose';
import { optionalHttpUrl, validEmail } from '../utils/schemaValidators.js';

const jobApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JobPosting',
      required: true,
    },
    jobSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: { validator: validEmail, message: 'Invalid email address.' },
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    currentCompany: {
      type: String,
      trim: true,
    },
    portfolioUrl: {
      type: String,
      trim: true,
      validate: optionalHttpUrl,
    },
    resumeUrl: {
      type: String,
      trim: true,
      validate: optionalHttpUrl,
    },
    message: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['new', 'reviewing', 'shortlisted', 'rejected', 'hired'],
      default: 'new',
    },
    notes: {
      type: String,
      trim: true,
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

jobApplicationSchema.index({ status: 1, createdAt: -1 });
jobApplicationSchema.index({ jobSlug: 1, createdAt: -1 });
jobApplicationSchema.index({ jobSlug: 1, email: 1 }, { unique: true });

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);
export default JobApplication;
