import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true }) // timestamps: true จะเพิ่ม createdAt และ updatedAt ให้อัตโนมัติ
export class Product {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  img1: string; // เราจะเก็บเป็น URL หรือ path ของรูป

  @Prop()
  img2: string; // รูปที่ 2 (เผื่อไว้)
}

export const ProductSchema = SchemaFactory.createForClass(Product);