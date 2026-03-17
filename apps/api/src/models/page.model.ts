import mongoose, { Schema, Document } from 'mongoose';
import { PageData } from '@cratweb/schema';

export interface IPage extends Document, Omit<PageData, 'id'> {
  // Mongoose will add _id, but we can map id to _id or keep both
}

const PageSchema: Schema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, index: true },
  root: { type: Object, required: true },
  theme: { type: Object, required: true },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true }
}, {
  timestamps: true,
  toJSON: {
    transform: (doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

export const Page = mongoose.model<IPage>('Page', PageSchema);
