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
  type: string; 

  @Prop({ required: true })
  salary: string; 

  @Prop({ required: true })
  category: string; 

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

  @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
  company: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const JobSchema = SchemaFactory.createForClass(Job);

JobSchema.index({ title: 'text', description: 'text' });
JobSchema.index({ location: 1 });
