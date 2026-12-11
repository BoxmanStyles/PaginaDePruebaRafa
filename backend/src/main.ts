import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Criterio 2: habilita CORS para que el cliente React (otro origen)
  // pueda hacer solicitudes a esta API sin ser bloqueado por el navegador.
  app.enableCors();

  // En local usa el 3000; en la nube (Render) usa el puerto de process.env.PORT.
  const puerto = process.env.PORT ?? 3000;
  await app.listen(puerto, '0.0.0.0');
}
bootstrap();
