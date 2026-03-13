import { Injectable, NotFoundException } from '@nestjs/common';
import { Libro } from './model/libro';
import { LibroDto } from './dto/librodto';

@Injectable()
export class LibrosService {
  private libros: Libro[] = []; // Almacenamiento en memoria 

  getAll() { return this.libros; }

  getById(id: number) {
    const libro = this.libros.find(l => l.id === id);
    if (!libro) throw new NotFoundException(`Libro con ID ${id} no encontrado`);
    return libro;
  }

  create(dto: LibroDto) {
    const nuevo: Libro = { id: this.libros.length + 1, ...dto };
    this.libros.push(nuevo);
    return nuevo;
  }

  update(id: number, dto: LibroDto) {
    const index = this.libros.findIndex(l => l.id === id);
    if (index === -1) throw new NotFoundException('ID no existe');
    this.libros[index] = { id, ...dto };
    return this.libros[index];
  }

  delete(id: number) {
    const index = this.libros.findIndex(l => l.id === id);
    if (index === -1) throw new NotFoundException('ID no existe');
    this.libros.splice(index, 1);
  }
}