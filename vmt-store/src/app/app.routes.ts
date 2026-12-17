import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { Productos } from './features/productos/productos';
import { Layout } from './layout/layout';
import { Clientes } from './features/clientes/clientes';
import { Vendedores } from './features/vendedores/vendedores';
import { Categorias } from './features/categorias/categorias';

export const routes: Routes = [
    { path: '', component: Login },
    {
        path: '', component: Layout,
        children: [
            { path: 'productos', component: Productos },
            { path: 'clientes', component: Clientes },
            { path: 'vendedores', component: Vendedores },
            { path: 'categorias', component: Categorias }
        ]
    }
];
