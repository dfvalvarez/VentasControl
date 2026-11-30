import { NestFactory, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';
import { ConfigKey } from './config/config.key';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:4200', 'http://127.0.0.1:4200'],
  });

  // Validaciones globales (class-validator), igual a la clase 7
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // Swagger, igual a la clase 8
  const config = new DocumentBuilder()
    .setTitle('VentasControl API')
    .setDescription('Sistema web de gestion de ventas e inventario')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const configService = app.get(ConfigService);
  const port = configService.get(ConfigKey.PORT) || 3000;

  await app.listen(port);
  console.log(`Servidor corriendo en http://localhost:${port}`);
  console.log(`Documentacion Swagger en http://localhost:${port}/docs`);
}
bootstrap();


