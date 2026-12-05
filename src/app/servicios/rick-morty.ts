import { httpResource } from '@angular/common/http';
import { computed, Service, signal } from '@angular/core';
import { PersonajeApi, RespuestaApi } from '../modelos/personaje-api';
import { Personaje } from '../modelos/personaje';

@Service()
export class RickMorty {
  pagina = signal(1);
  recurso = httpResource<RespuestaApi>(
    () => 'https://rickandmortyapi.com/api/character?page=' + this.pagina(),
  );
  personajes = computed(() => (this.recurso.value()?.results ?? []).map((p) => this.convertir(p)));

  buscar(id: number) {
    return this.personajes().find((p) => p.id === id);
  }

  siguiente() {
    this.pagina.update((actual) => actual + 1);
  }

  anterior() {
    this.pagina.update((actual) => actual - 1);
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
