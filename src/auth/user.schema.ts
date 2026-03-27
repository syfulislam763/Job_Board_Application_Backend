import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// This type lets us use User as a Mongoose document
export type UserDocument = User & Document;

@Schema({ timestamps: true }) // adds createdAt and updatedAt automatically
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  password: string; // stored as bcrypt hash, never plain text
}

export const UserSchema = SchemaFactory.createForClass(User);
