import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put, // เพิ่ม Put สำหรับ Update
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products') // URL หลักคือ /products
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post() // POST /products
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get() // GET /products
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id') // GET /products/12345
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Put(':id') // PUT /products/12345 (ใช้ Put แทน Patch สำหรับการอัปเดตทั้งตัว)
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id') // DELETE /products/12345
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}