import { Module } from '@nestjs/common';
import { LibrosController } from './app.controller';
import { LibrosService } from './app.service';

@Module({
  imports: [],
  controllers: [LibrosController],
  providers: [LibrosService],
})
export class AppModule {}
