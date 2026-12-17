import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../../core/services/login/login';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private router = inject(Router);

  service = inject(LoginService);

  cerrarSesion() {
    this.service.cerrarSesion().subscribe({
      next: cierre => {
        console.log(cierre);

        this.router.navigateByUrl('/');
      },
      error: e => {
        console.log(e);
      }
    });
  }

}
