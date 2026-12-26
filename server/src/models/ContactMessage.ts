import mongoose, { Schema, type Model } from 'mongoose';

export interface IContactMessage {
  name: string;
  email: string;
  message: string;
  ipHash: string;
  deliveryStatus: 'accepted' | 'failed' | 'unconfigured';
  providerId?: string;
  createdAt: Date;
}

const contactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    ipHash: { type: String, required: true, index: true },
    deliveryStatus: {
      type: String,
      enum: ['accepted', 'failed', 'unconfigured'],
      required: true,
    },
    providerId: { type: String },
  },
  { timestamps: true },
);

export const ContactMessage: Model<IContactMessage> =
  (mongoose.models.ContactMessage as Model<IContactMessage> | undefined) ??
  mongoose.model<IContactMessage>('ContactMessage', contactMessageSchema);
