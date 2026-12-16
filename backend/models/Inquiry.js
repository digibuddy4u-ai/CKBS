import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    service: { type: String, trim: true },
    message: { type: String, trim: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: true }
);

export default mongoose.model('Inquiry', inquirySchema);
