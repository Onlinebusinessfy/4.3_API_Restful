import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Personaje } from '../../models/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {

  // Recibe obligatoriamente la información de un personaje
  personaje = input.required<Personaje>();

  // Emite el ID del personaje que se desea quitar
  quitar = output<number>();

}
