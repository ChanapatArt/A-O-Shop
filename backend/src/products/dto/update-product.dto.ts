import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType หมายความว่า field ทั้งหมดใน CreateProductDto ไม่จำเป็นต้องส่งมาทั้งหมด (optional)
export class UpdateProductDto extends PartialType(CreateProductDto) {}