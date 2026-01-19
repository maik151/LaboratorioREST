import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../usuario';

@Component({
  selector: 'app-listar-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-usuarios.html',
  styleUrl: './listar-usuarios.css'
})

export class ListarUsuarios {
  listaUsuarios: any = [];

  constructor(private usuarioService: Usuario) {}
  ngOnInit(): void {
    this.cargarUsuarios();
  }

  async cargarUsuarios() {
    try {
      const resp = await this.usuarioService.getUsuarios();
      this.listaUsuarios = resp;
    } catch (error) {
      console.log(error);
    }
  }
}
