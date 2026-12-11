import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import type { Producto } from '../model/producto.model';
import type { CreateProductDto, UpdateProductDto } from '../model/producto.dto';

@Injectable()
export class ProductoService {
  // Inyeccion de dependencias: Nest entrega el DatabaseService por el constructor
  constructor(private readonly db: DatabaseService) {}

  async obtenerTodos(): Promise<Producto[]> {
    const resultado = await this.db.query<Producto>(
      'SELECT id, nombre, precio FROM productos ORDER BY id',
    );
    return resultado.rows;
  }

  async crear(dto: CreateProductDto): Promise<Producto> {
    const resultado = await this.db.query<Producto>(
      'INSERT INTO productos (nombre, precio) VALUES ($1, $2) RETURNING id, nombre, precio',
      [dto.nombre, dto.precio],
    );
    return resultado.rows[0];
  }

  async actualizar(id: number, dto: CreateProductDto): Promise<Producto | null> {
    const resultado = await this.db.query<Producto>(
      'UPDATE productos SET nombre = $1, precio = $2 WHERE id = $3 RETURNING id, nombre, precio',
      [dto.nombre, dto.precio, id],
    );
    return resultado.rows[0] ?? null;
  }

  async actualizarParcial(id: number, dto: UpdateProductDto): Promise<Producto | null> {
    const resultado = await this.db.query<Producto>(
      `UPDATE productos
          SET nombre = COALESCE($1, nombre),
              precio = COALESCE($2, precio)
        WHERE id = $3
        RETURNING id, nombre, precio`,
      [dto.nombre ?? null, dto.precio ?? null, id],
    );
    return resultado.rows[0] ?? null;
  }

  async eliminar(id: number): Promise<boolean> {
    const resultado = await this.db.query<Producto>(
      'DELETE FROM productos WHERE id = $1',
      [id],
    );
    return (resultado.rowCount ?? 0) > 0;
  }
}
