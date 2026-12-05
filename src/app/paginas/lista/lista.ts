import { Component, computed, inject, input } from '@angular/core';
import { RickMorty } from '../../servicios/rick-morty';
import { TarjetaPersonaje } from '../../componentes/tarjeta-personaje/tarjeta-personaje';
import { Router, RouterLink } from '@angular/router';
import { httpResource } from '@angular/common/http';
import { RespuestaApi } from '../../modelos/personaje-api';

@Component({
  imports: [TarjetaPersonaje, RouterLink],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  api = inject(RickMorty);
  router = inject(Router);

  // Llegan de la URL (?pagina=2&estado=alive) gracias a withComponentInputBinding
  estado = input<string>();
  pagina = input<string>();

  // La URL trae texto; si no hay página, es la 1
  numeroPagina = computed(() => Number(this.pagina() ?? 1));

  // El recurso vive AQUÍ y usa el método del servicio
  recurso = httpResource<RespuestaApi>(() =>
    this.api.urlPersonajes(this.numeroPagina(), this.estado()),
  );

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
