import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export interface SwaggerOptions {
  title?: string;
  description?: string;
  version?: string;
  path?: string;
}

/** Shared Swagger setup. Add module-specific decorators without changing this helper. */
export function setupSwagger(
  app: INestApplication,
  options: SwaggerOptions = {},
) {
  const config = new DocumentBuilder()
    .setTitle(options.title ?? 'RestaurantOS API')
    .setDescription(options.description ?? 'RestaurantOS backend API')
    .setVersion(options.version ?? '1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter the JWT returned by /auth/login.',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(options.path ?? 'docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  return document;
}
