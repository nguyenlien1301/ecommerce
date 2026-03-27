import { UnprocessableEntityException, ValidationError, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      // whitelist: true, // tự động loại bỏ các field mà không đc khai báo decorator trong DTO
      forbidNonWhitelisted: true, // Nếu có field ko dc khai báo decorator trong DTO mà client truyền lên thì sẽ báo lỗi.
      transform: true, // Tự động chuyển đổi dữ liệu sang kiểu đc khai báo trong DTO
      transformOptions: {
        enableImplicitConversion: true, // truyển dữ liệu nhầm định
      },
      exceptionFactory: (validationErrors: ValidationError[]) => {
        return new UnprocessableEntityException(
          validationErrors.map((error) => {
            return {
              field: error.property,
              error: Object.values(error.constraints ?? {}).join(', '),
            };
          }),
        );
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
