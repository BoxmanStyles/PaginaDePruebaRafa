import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import type { QueryResult, QueryResultRow } from 'pg';

// Servicio de acceso a Neon Postgres. Mantiene un pool de conexiones.
// La cadena de conexion se lee de DATABASE_URL (archivo .env, no versionado).
@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  query<T extends QueryResultRow>(
    texto: string,
    parametros?: unknown[],
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(texto, parametros);
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
