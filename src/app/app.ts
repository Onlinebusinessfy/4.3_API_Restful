
import { Component, inject, TemplateRef, ViewChild } from '@angular/core';

import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  Router
} from '@angular/router';

import {
  NgbCollapse,
  NgbDropdownModule,
  NgbModal
} from '@ng-bootstrap/ng-bootstrap';

import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    NgbCollapse,
    NgbDropdownModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  auth = inject(AuthService);
  router = inject(Router);
  private modalService = inject(NgbModal);

  // Control del menú responsive del navbar
  menuCerrado = true;

  // Control del menú lateral
  menuLateralAbierto = false;

  // Referencia a la ventana modal
  @ViewChild('modalCerrar') modalCerrar!: TemplateRef<unknown>;

  // Cerrar sesión
  cerrarSesion() {
    this.auth.logout();
    this.menuCerrado = true;
    this.menuLateralAbierto = false;
    this.router.navigate(['/inicio']);
  }

  // Abrir confirmación de cierre de sesión
  abrirConfirmacion() {
    const modalRef = this.modalService.open(this.modalCerrar, {
      centered: true,
      backdrop: 'static',
      keyboard: false,
      windowClass: 'modal-confirmacion'
    });

    modalRef.result.then(
      (resultado) => {
        if (resultado === 'confirmar') {
          this.cerrarSesion();
        }
      },
      () => {
        // Se cierra la ventana sin cerrar la sesión.
      }
    );
  }

  // Abrir menú lateral
  abrirMenuLateral() {
    this.menuLateralAbierto = true;
  }

  // Cerrar menú lateral
  cerrarMenuLateral() {
    this.menuLateralAbierto = false;
  }
}
