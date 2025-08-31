import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PersonDocument = HydratedDocument<Person>;

@Schema({ _id: false })
class Address {
  @Prop({ required: true }) line1: string;
  @Prop() line2?: string;
  @Prop({ required: true }) city: string;
  @Prop({ required: true }) state: string;
  @Prop({ required: true }) country: string;
  @Prop({ required: true }) postalCode: string;
}

@Schema({ _id: false })
class Phone {
  @Prop({ required: true }) label: string;
  @Prop({ required: true }) number: string;
}

@Schema({ _id: false })
class Email {
  @Prop({ required: true }) label: string;
  @Prop({ required: true }) address: string;
}

@Schema({ timestamps: true })
export class Person {
  @Prop({ required: true, trim: true }) firstName: string;
  @Prop({ required: true, trim: true }) lastName: string;
  @Prop() jobTitle?: string;
  @Prop() company?: string;

  @Prop({ type: [{ label: String, number: String }], default: [] }) phones: Phone[];
  @Prop({ type: [{ label: String, address: String }], default: [] }) emails: Email[];
  @Prop({
    type: [
      { line1: String, line2: String, city: String, state: String, country: String, postalCode: String },
    ],
    default: [],
  }) addresses: Address[];

  @Prop({ default: false }) deleted: boolean;
  @Prop() deletedAt?: Date;
}

export const PersonSchema = SchemaFactory.createForClass(Person);

PersonSchema.index({ firstName: 'text', lastName: 'text', company: 'text' });
PersonSchema.index({ 'emails.address': 1 });
PersonSchema.index({ 'phones.number': 1 });