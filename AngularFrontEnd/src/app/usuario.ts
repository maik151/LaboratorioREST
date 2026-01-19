import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})

export class Usuario {

  
  url = 'http://localhost:3000/'; 

  constructor(private http: HttpClient) { }

  // 1. Buscar por Cédula (Promesa)
  getUsuarioByCedula(cedula: string) {
    return new Promise(resolve => {
      this.http.get(this.url + 'buscarUsuarioCedula/' + cedula).subscribe({
        next: (data) => resolve(data),
        error: (err) => console.log(err)
      });
    });
  }

  // 1. Obtener Todos los Usuarios (Promesa)
  getUsuarios() {
    return new Promise(resolve => {
      this.http.get(this.url + 'buscarUsuarios').subscribe({
        next: (data) => resolve(data),
        error: (err) => console.log(err)
      });
    });
  }

  // 2. Insertar Usuario (Promesa)
  saveUsuario(data: any) {
    return new Promise(resolve => {
      this.http.post(this.url + 'insertarUsuario', data).subscribe({
        next: (data) => resolve(data),
        error: (err) => console.log(err)
      });
    });
  }

  // 3. Actualizar Usuario (Promesa) - REQUISITO CLAVE
  updateUsuario(id: number, data: any) {
    return new Promise(resolve => {
      this.http.put(this.url + 'actualizarUsuario/' + id, data).subscribe({
        next: (data) => resolve(data),
        error: (err) => console.log(err)
      });
    });
  }
}