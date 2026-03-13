import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { LibrosService } from './app.service';
import { LibroDto } from './dto/librodto';

@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Get()
  findAll() { return this.librosService.getAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.librosService.getById(+id); }

  @Post()
  create(@Body() dto: LibroDto) { return this.librosService.create(dto); }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: LibroDto) { 
    return this.librosService.update(+id, dto); 
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.librosService.delete(+id); }
}