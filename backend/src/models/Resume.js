import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      index: true,
    },
    role: {
      type: String,
      required: true,
      maxlength: 100,
    },
    fileName: {
      type: String,
      maxlength: 255,
    },
    analysis: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

export const Resume = mongoose.model('ResumeAnalysis', resumeSchema);
