import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Criterio 2: habilita CORS para que el cliente React (otro puerto)
  // pueda hacer solicitudes a esta API sin ser bloqueado por el navegador.
  app.enableCors();

  await app.listen(3000);
}
bootstrap();
