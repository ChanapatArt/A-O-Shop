// เราจะใช้ข้อมูลจาก Schema ของเราเป็นหลัก
// Nest CLI อาจจะสร้าง class ว่างๆ มาให้
// เราสามารถเพิ่ม Validation ทีหลังได้ แต่ตอนนี้เอาแบบง่ายก่อน
export class CreateProductDto {
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly img1: string;
  readonly img2: string;
}