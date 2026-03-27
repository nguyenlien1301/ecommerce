`instanceof`: là toán tử dùng để kiểm tra 1 obj có phải đc tạo từ 1 class (contructor) nào đó hay không.

`UnprocessableEntityException`: lã HTTP status 422 - Unprocessable Entity.
--> Server hiểu request nhưng không thể xử lí dữ liệu không hợp lệ (validation fail)

## Package

- Prisma:
  `findUnique`: Tìm ko thấy trả về null.
  `findUniqueOrThrow`: Tìm ko thấy sẽ trả về lỗi.
  `upsert`: Chưa có thì tạo mới, có rồi thì cập nhật.

- Zod:
  `strict()`: Dùng để ko có field thừa trong object, dữ liệu vẫn đc tạo.
  `nullable()`: Cho phép giá trị null, nghĩa là cho phép field ko có giá trị
- nestjs-zod:
  `createZodDto`: Dùng để biến zod schema thành DTO class để nestjs sử dụng.
  `@ZodSerializerDto()`: là decorator dùng để validate serializa dữ liệu trả về (res) bằng zod trong nestjs
  Flow: Controller return data --> ZodSerializerDto --> zod validate res --> nếu đúng trả về client --> nếu sai throw err 500
