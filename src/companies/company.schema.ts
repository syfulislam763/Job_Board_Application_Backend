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
  size: string; 

  @Prop({ required: true })
  founded: string;

  @Prop({ required: true })
  website: string;

  @Prop({ required: true, maxlength: 2 })
  initial: string; 

  @Prop({ required: true })
  color: string; 

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  mission: string;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: [String], default: [] })
  perks: string[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique:true })
  createdBy: Types.ObjectId;
}

export const CompanySchema = SchemaFactory.createForClass(Company);
