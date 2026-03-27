import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CompanyDocument = Company & Document;

@Schema({ timestamps: true })
export class Company {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true })
  industry: string;

  @Prop({ required: true })
  location: string;

  @Prop({ required: true })
  size: string; // e.g. "1-10", "11-50", "51-200"

  @Prop({ required: true })
  founded: string; // e.g. "2015"

  @Prop({ required: true })
  website: string;

  @Prop({ required: true, maxlength: 2 })
  initial: string; // e.g. "AC" for "Acme Corp" — used as avatar fallback

  @Prop({ required: true })
  color: string; // hex color e.g. "#6366f1"

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  mission: string;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: [String], default: [] })
  perks: string[];

  // The user who created this company — stored as ObjectId reference
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique:true })
  createdBy: Types.ObjectId;
}

export const CompanySchema = SchemaFactory.createForClass(Company);
