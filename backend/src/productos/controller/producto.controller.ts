import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { ProductoService } from '../service/producto.service';
import { RUTA_PRODUCTOS } from '../routes/producto.route';
import { CreateProductDto, UpdateProductDto } from '../model/producto.dto';

@Controller(RUTA_PRODUCTOS)
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  // GET /productos -> 200 OK
  @Get()
  obtenerTodos() {
    return this.productoService.obtenerTodos();
  }

  // POST /productos -> 201 Created
  @Post()
  crear(@Body() dto: CreateProductDto) {
    if (!dto.nombre || typeof dto.precio !== 'number') {
      throw new BadRequestException('El nombre y el precio son obligatorios.');
    }
    return this.productoService.crear(dto);
  }

  // PUT /productos/:id -> reemplazo total
  @Put(':id')
  async reemplazar(@Param('id') id: string, @Body() dto: CreateProductDto) {
    if (!dto.nombre || typeof dto.precio !== 'number') {
      throw new BadRequestException('El nombre y el precio son obligatorios.');
    }
    const producto = await this.productoService.actualizar(Number(id), dto);
    if (producto === null) {
      throw new NotFoundException('No existe el producto ' + id);
    }
    return producto;
  }

  // PATCH /productos/:id -> actualizacion parcial
  @Patch(':id')
  async modificar(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    const producto = await this.productoService.actualizarParcial(Number(id), dto);
    if (producto === null) {
      throw new NotFoundException('No existe el producto ' + id);
    }
    return producto;
  }

  // DELETE /productos/:id
  @Delete(':id')
  async eliminar(@Param('id') id: string) {
    const eliminado = await this.productoService.eliminar(Number(id));
    if (!eliminado) {
      throw new NotFoundException('No existe el producto ' + id);
    }
    return { mensaje: 'Producto ' + id + ' eliminado' };
  }
}
