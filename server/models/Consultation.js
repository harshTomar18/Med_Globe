import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: 40,
    },
    subject: {
      type: String,
      trim: true,
      default: '',
      maxlength: 200,
    },
    requirements: {
      type: String,
      trim: true,
      default: '',
      maxlength: 3000,
    },
    attachmentName: {
      type: String,
      default: '',
    },
    attachmentPath: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'resolved'],
      default: 'new',
    },
  },
  {
    timestamps: true,
    collection: 'medglobe_consultations',
  }
);

export default mongoose.model('Consultation', consultationSchema);
