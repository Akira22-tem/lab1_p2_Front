import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UsuarioServiceService, Usuario } from '../usuario-service.service';

@Component({
  selector: 'app-actualizar-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './actualizar-usuarios.component.html',
  styleUrls: ['./actualizar-usuarios.component.css'],
})
export class ActualizarUsuariosComponent implements OnInit {
  usuario: Usuario | null = null;
  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private usuarioService: UsuarioServiceService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const cedula = this.route.snapshot.paramMap.get('cedula');
    if (cedula) {
      this.usuarioService.getUsuarioByCedula(cedula).subscribe({
        next: (data: Usuario) => {
          this.usuario = data;
        },
        error: (err) => {
          console.error('Error al cargar usuario', err);
          this.mensaje = 'No se pudo cargar el usuario';
        },
      });
    }
  }

  actualizarUsuario() {
    if (!this.usuario || !this.usuario.idusuario) return;

    this.usuarioService
      .actualizarUsuario(this.usuario.idusuario, this.usuario)
      .subscribe({
        next: () => (this.mensaje = 'Usuario actualizado correctamente'),
        error: (err) => {
          console.error('Error al actualizar usuario', err);
          this.mensaje = 'Error al actualizar el usuario';
        },
      });
  }
}
