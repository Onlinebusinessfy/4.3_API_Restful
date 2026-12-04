
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  templateUrl: './admin.html'
})
export class Admin {

  hayCambios = false;
  contenido = '';
  error = false;

  guardarCambios() {

    if (!this.contenido.trim()) {
      this.error = true;
      return;
    }

    this.error = false;
    this.hayCambios = false;

  }

}
