import { Component, computed, inject, input, effect, linkedSignal } from '@angular/core';
import { RickMorty } from '../../servicios/rick-morty';
import { TarjetaPersonaje } from '../../componentes/tarjeta-personaje/tarjeta-personaje';
import { Router, RouterLink } from '@angular/router';
import { RespuestaApi } from '../../modelos/personaje-api';
import { FormField, form } from '@angular/forms/signals';
import { HttpErrorResponse, httpResource } from '@angular/common/http';

@Component({
  imports: [TarjetaPersonaje, RouterLink, FormField],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  api = inject(RickMorty);
  router = inject(Router);
  nombre = input<string>();

  // Llegan de la URL (?pagina=2&estado=alive) gracias a withComponentInputBinding
  estado = input<string>();
  pagina = input<string>();

  // El modelo nace de la URL, y si la URL cambia, se actualiza
  modelo = linkedSignal(() => ({ nombre: this.nombre() ?? '' }));
  buscador = form(this.modelo);

  // La URL trae texto; si no hay página, es la 1
  numeroPagina = computed(() => Number(this.pagina() ?? 1));

  // El recurso vive AQUÍ y usa el método del servicio
  recurso = httpResource<RespuestaApi>(() =>
    this.api.urlPersonajes(this.numeroPagina(), this.estado(), this.nombre()),
  );

  sinResultados = computed(() => {
    const e = this.recurso.error();
    return e instanceof HttpErrorResponse && e.status === 404;
  });

  constructor() {
    // Cuando el usuario escribe, el texto pasa a la URL
    effect(() => {
      const texto = this.modelo().nombre;
      if (texto === (this.nombre() ?? '')) return; // ya está en la URL, no navegues
      this.router.navigate([], {
        queryParams: { nombre: texto || null, pagina: null },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    });
  }

  // La lista ya convertida
  personajes = computed(() =>
    (this.recurso.value()?.results ?? []).map((p) => this.api.convertir(p)),
  );

  // ¿Hay página anterior o siguiente? `info` lo dice
  hayAnterior = computed(() => !!this.recurso.value()?.info.prev);
  haySiguiente = computed(() => !!this.recurso.value()?.info.next);

  // Botones de estado: valor para la API, texto para el usuario
  estados = [
    { valor: 'alive', texto: 'vivo' },
    { valor: 'dead', texto: 'Muerto' },
    { valor: 'unknown', texto: 'Desconocido' },
  ];

  irAPagina(numero: number) {
    this.router.navigate([], {
      queryParams: { pagina: numero },
      queryParamsHandling: 'merge',
    });
  }
}
