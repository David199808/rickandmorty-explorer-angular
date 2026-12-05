import { Component, inject } from '@angular/core';
import { RickMorty } from '../../servicios/rick-morty';
import { TarjetaPersonaje } from '../../componentes/tarjeta-personaje/tarjeta-personaje';
import { Router } from '@angular/router';

@Component({
  imports: [TarjetaPersonaje],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  api = inject(RickMorty);
  router = inject(Router);
}
