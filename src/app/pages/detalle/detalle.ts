import { Component, input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { Personaje } from '../../models/personaje.interface';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle implements OnInit {

  // Recibe el ID desde la URL
  id = input.required<string>();

  // Servicio para consultar la API
  private api = inject(ApiService);

  // Variables reactivas
  personaje = signal<Personaje | null>(null);
  cargando = signal(true);
  error = signal(false);

  ngOnInit() {

    console.log('ID recibido:', this.id());

    // Consultar el personaje por su ID
    this.api.getById(Number(this.id())).subscribe({

      next: (data) => {

        console.log('Personaje recibido:', data);

        this.personaje.set(data);
        this.cargando.set(false);
        this.error.set(false);

      },

      error: (err) => {

        console.error('Error al obtener personaje:', err);

        this.error.set(true);
        this.cargando.set(false);

      }

    });
  }
}
