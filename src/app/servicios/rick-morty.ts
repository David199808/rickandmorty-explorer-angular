import { Service } from '@angular/core';
import { PersonajeApi } from '../modelos/personaje-api';
import { Personaje } from '../modelos/personaje';

@Service()
export class RickMorty {
  urlPersonajes(pagina: number, estado?: string, nombre?: string): string {
    let url = `https://rickandmortyapi.com/api/character?page=${pagina}`;
    if (estado) {
      url += `&status=${estado}`;
    }
    if (nombre) url += `&name=${encodeURIComponent(nombre)}`;
    return url;
  }

  convertir(p: PersonajeApi): Personaje {
    return {
      id: p.id,
      nombre: p.name,
      estado: p.status,
      especie: p.species,
      genero: p.gender,
      imagen: p.image,
      locacion: p.location.name,
    };
  }
}
