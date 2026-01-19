import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Usuario } from '../usuario';

@Component({
  selector: 'app-insertar-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insertar-usuario.html',
  styleUrl: './insertar-usuario.css'
})
export class InsertarUsuario {
  usuario = {
    nombre: '',
    cedula: '',
    telefono: '',
    direccion: '',
    correo: ''
  };

  constructor(private usuarioService: Usuario) {}

  async guardar() {
    try {
      console.log("Enviando...", this.usuario);
      const resp = await this.usuarioService.saveUsuario(this.usuario);
      console.log(resp);
      alert("Usuario registrado exitosamente");
      // Limpiar el formulario
      this.usuario = { nombre: '', cedula: '', telefono: '', direccion: '', correo: '' };
    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  }
}
