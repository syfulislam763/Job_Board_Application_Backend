import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobDocument = Job & Document;

@Schema({ timestamps: true })
export class Job {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true })
  location: string;

  @Prop({ required: true })
  type: string; // e.g. "Full-time", "Part-time", "Contract", "Remote"

  @Prop({ required: true })
  salary: string; // e.g. "$80,000 - $100,000"

  @Prop({ required: true })
  category: string; // e.g. "Engineering", "Design", "Marketing"

  @Prop({ required: true })
  description: string;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ default: false })
  featured: boolean;

  @Prop({
    type: String,
    enum: ['active', 'draft', 'closed'],
    default: 'active',
  })
  status: string;

  // Which company this job belongs to
  @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
  company: Types.ObjectId;

  // Who created this job (the logged-in user)
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const JobSchema = SchemaFactory.createForClass(Job);

// Add text index for search on title and description fields
JobSchema.index({ title: 'text', description: 'text' });
// Add index on location for fast filtering
JobSchema.index({ location: 1 });
