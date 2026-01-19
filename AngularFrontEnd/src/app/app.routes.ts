import { Routes } from '@angular/router';
import { InsertarUsuario } from './insertar-usuario/insertar-usuario';
import { BuscarUsuario } from './buscar-usuario/buscar-usuario';
import { ListarUsuarios } from './listar-usuarios/listar-usuarios';

export const routes: Routes = [
    { path: '', redirectTo: '/insertar-usuario', pathMatch: 'full' },
    { path: 'insertar-usuario', component: InsertarUsuario },
    { path: 'buscar-usuario', component: BuscarUsuario },
    { path: 'listar-usuarios', component: ListarUsuarios } 
];