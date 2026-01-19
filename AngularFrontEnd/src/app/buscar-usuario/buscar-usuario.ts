import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Usuario } from '../usuario';

@Component({
  selector: 'app-buscar-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './buscar-usuario.html',
  styleUrl: './buscar-usuario.css'
})
export class BuscarUsuario {
  cedulaBusqueda: string = '';
  usuarioEncontrado: any = null;

  constructor(private usuarioService: Usuario) {}

  // Función para BUSCAR
  async buscar() {
    try {
      
      const resp: any = await this.usuarioService.getUsuarioByCedula(this.cedulaBusqueda);
      if(resp && resp.length > 0) {
        this.usuarioEncontrado = resp[0];
      } else {
        alert("Usuario no encontrado");
        this.usuarioEncontrado = null;
      }
    } catch (error) {
      console.log(error);
    }
  }

  // Función para ACTUALIZAR
  async actualizar() {
    if(!this.usuarioEncontrado) return;

    try {
      
      const id = this.usuarioEncontrado.idusuario; 
      const dataToSend = {
        nombre: this.usuarioEncontrado.nombreusuario,
        telefono: this.usuarioEncontrado.telefonousuario,
        direccion: this.usuarioEncontrado.direccionusuario,
        correo: this.usuarioEncontrado.correousuario
      };

      const resp = await this.usuarioService.updateUsuario(id, dataToSend);
      console.log(resp);
      alert("¡Usuario Actualizado Correctamente!");
    } catch (error) {
      console.log(error);
      alert("Error al actualizar");
    }
  }
}
