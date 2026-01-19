import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario, UsuarioServiceService } from '../usuario-service.service';

@Component({
  selector: 'app-buscar-usuario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './buscar-usuario.component.html',
  styleUrl: './buscar-usuario.component.css',
})
export class BuscarUsuarioComponent {
  cedulaBusqueda = '';
  cedula = '';
  nombre = '';
  telefono = '';
  direccion = '';
  correo = '';

  constructor(private usuarioService: UsuarioServiceService) {}

  getUsuarioByCedula(): void {
    console.log('Buscando:', this.cedulaBusqueda);

    // 👇 CORREGIDO: getUsuarioByCedula (no getUserByCedula)
    this.usuarioService.getUsuarioByCedula(this.cedulaBusqueda).subscribe({
      next: (data: Usuario) => {
        console.log('RESPUESTA BACKEND:', data);

        this.cedula = data.cedulausuario;
        this.nombre = data.nombreusuarios;
        this.telefono = data.telefonousuario;
        this.direccion = data.direccionusuario;
        this.correo = data.correousuario;
      },
      error: (err: any) => {
        console.error('ERROR HTTP:', err);
        alert('Usuario no encontrado');
        this.limpiarFormulario();
      },
    });
  }

  crearUsuario(): void {
    const nuevoUsuario = {
      nombreusuarios: this.nombre,
      cedulausuario: this.cedula,
      telefonousuario: this.telefono,
      direccionusuario: this.direccion,
      correousuario: this.correo,
    };

    this.usuarioService.crearUsuario(nuevoUsuario).subscribe({
      next: () => {
        alert('Usuario creado correctamente');
        this.limpiarFormulario();
      },
      error: () => {
        alert('Error al crear usuario');
      },
    });
  }

  limpiarFormulario(): void {
    this.cedula = '';
    this.nombre = '';
    this.telefono = '';
    this.direccion = '';
    this.correo = '';
  }
}
