import { Component, computed, inject, input } from '@angular/core';
import { RickMorty } from '../../servicios/rick-morty';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { PersonajeApi } from '../../modelos/personaje-api';
import { Personaje } from '../../modelos/personaje';

@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  api = inject(RickMorty);
  id = input.required<string>();
  recurso = httpResource<PersonajeApi>(
    () => 'https://rickandmortyapi.com/api/character/' + this.id(),
  );

  noExiste = computed(() => {
    const e = this.recurso.error();
    return e instanceof HttpErrorResponse && e.status === 404;
  });

  personaje = computed(() => {
    const p = this.recurso.value();
    if (!p) return undefined;
    return this.api.convertir(p);
  });
}
