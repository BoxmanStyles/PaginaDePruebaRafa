import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';

// @Global: el DatabaseService queda disponible para toda la app
@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
