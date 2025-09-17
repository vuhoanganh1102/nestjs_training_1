import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:4000', // cho phép Next.js gọi
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
  app.use(json());
  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
