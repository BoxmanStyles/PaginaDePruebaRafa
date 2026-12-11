import { Module } from '@nestjs/common';
import { ProductoController } from './controller/producto.controller';
import { ProductoService } from './service/producto.service';

// El modulo agrupa el controlador y el servicio del recurso (estructura por capas)
@Module({
  controllers: [ProductoController],
  providers: [ProductoService],
})
export class ProductosModule {}
