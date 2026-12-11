// Criterio 1: DTO que tipa estrictamente los datos que llegan en el body
export class CreateProductDto {
  nombre!: string;
  precio!: number;
}
