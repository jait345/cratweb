import mongoose, { Schema, Document } from 'mongoose';
import { ProjectData } from '@cratweb/schema';

export interface IProject extends Document, Omit<ProjectData, 'id' | 'pages'> {
  pages: Schema.Types.ObjectId[];
}

const ProjectSchema: Schema = new Schema({
  name: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  pages: [{ type: Schema.Types.ObjectId, ref: 'Page' }]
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

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
