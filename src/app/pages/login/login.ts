
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  usuario = '';
  password = '';
  error = false;

  private auth = inject(AuthService);
  private router = inject(Router);

  iniciarSesion() {

    const correcto = this.auth.login(
      this.usuario,
      this.password
    );

    if (correcto) {
      this.error = false;
      this.router.navigate(['/admin']);
    } else {
      this.error = true;
    }

  }

}
