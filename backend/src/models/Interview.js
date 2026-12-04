import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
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
    overall: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    duration: {
      type: Number,
      default: 0,
      min: 0,
    },
    summary: {
      type: String,
      default: '',
      maxlength: 5000,
    },
    transcript: {
      type: String,
      default: '',
      maxlength: 100000,
    },
    factors: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

interviewSchema.index({ userId: 1, createdAt: -1 });

export const Interview = mongoose.model('Interview', interviewSchema);
