import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../core/services/login/login';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  service = inject(LoginService);
  mensaje = signal('');

  form = this.fb.nonNullable.group({
    correo: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.form.invalid) return;

    const { correo, password } = this.form.getRawValue();

    this.service.iniciarSesion(correo, password).subscribe({
      next: login => {
        //console.log(login);
        this.service.token.set(login.access_token);

        this.mensaje.set('Inicio de sesión exitoso');
        this.form.reset();
        this.router.navigateByUrl('/productos');
      },
      error: e => {
        // console.log(e);
        this.mensaje.set('Error al iniciar sesión')
      }
    });
  }
}
