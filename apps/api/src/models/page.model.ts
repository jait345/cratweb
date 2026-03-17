import mongoose, { Schema, Document } from 'mongoose';
import { PageData } from '@cratweb/schema';

export interface IPage extends Document, Omit<PageData, 'id'> {
  projectId?: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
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
    transform: (doc, ret: any) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

export const Page = mongoose.model<IPage>('Page', PageSchema);
