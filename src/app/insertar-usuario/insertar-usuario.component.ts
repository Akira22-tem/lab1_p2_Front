import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioServiceService } from '../usuario-service.service';

@Component({
  selector: 'app-insertar-usuario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './insertar-usuario.component.html',
  styleUrl: './insertar-usuario.component.css',
})
export class InsertarUsuarioComponent {
  public nombre: string = '';
  public cedula: string = '';
  public telefono: string = '';
  public direccion: string = '';
  public correo: string = '';

  constructor(private usuarioService: UsuarioServiceService) {}

  guardarUsuario(): void {
    const nuevoUsuario = {
      nombreusuarios: this.nombre,
      cedulausuario: this.cedula,
      telefonousuario: this.telefono,
      direccionusuario: this.direccion,
      correousuario: this.correo,
    };

    console.log('ENVIANDO:', nuevoUsuario);

    this.usuarioService.crearUsuario(nuevoUsuario).subscribe({
      next: (res) => {
        console.log('RESPUESTA BACKEND:', res);
        alert('Usuario creado correctamente');
        this.limpiarFormulario();
      },
      error: (err) => {
        console.error('ERROR BACKEND:', err);
        alert('Error al crear usuario');
      },
    });
  }

  limpiarFormulario() {
    this.nombre = '';
    this.cedula = '';
    this.telefono = '';
    this.direccion = '';
    this.correo = '';
  }
}
