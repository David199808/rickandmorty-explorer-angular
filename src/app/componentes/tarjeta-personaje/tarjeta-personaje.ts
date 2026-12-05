import { Component, input } from '@angular/core';
import { Personaje } from '../../modelos/personaje';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-tarjeta-personaje',
  styleUrl: './tarjeta-personaje.css',
  templateUrl: './tarjeta-personaje.html',
})
export class TarjetaPersonaje {
  personaje = input.required<Personaje>();
}
