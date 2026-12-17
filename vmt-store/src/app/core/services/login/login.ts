import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

@Service()
export class LoginService {
    private http = inject(HttpClient);
    private base = 'https://jqazfuxqyzodeafmjhgx.supabase.co/auth/v1/';
    private key = 'sb_publishable_SN4UQggOtsqmkT7GHz2Ijg_xiix8zJk';
    token = signal('');

    private headersIniciarSesion() {
        return new HttpHeaders({
            apikey: this.key,
            'Content-Type': 'application/json'
        });
    }

    private headersCerrarSesion() {
        return new HttpHeaders({
            apikey: this.key,
            Authorization: 'Bearer ' + this.token().trim()
        });
    }

    iniciarSesion(email: string, password: string) {
        return this.http.post<any>(this.base + 'token?grant_type=password',
            {
                email,
                password
            },
            {
                headers: this.headersIniciarSesion(),
                transferCache: false
            }
        );
    }

    cerrarSesion() {
        return this.http.post<any>(this.base + 'logout',
            {
                headers: this.headersCerrarSesion(),
                transferCache: false
            }
        );
    }
}
