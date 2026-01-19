import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UsuarioServiceService, Usuario } from '../usuario-service.service';

@Component({
  selector: 'app-listar-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-usuarios.component.html',
})
export class ListarUsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];

  constructor(
    private usuarioService: UsuarioServiceService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data: Usuario[]) => {
        this.usuarios = data;
        console.log('Usuarios cargados:', this.usuarios);
      },
      error: (err: any) => console.error(err),
    });
  }

  verUsuario(cedula: string): void {
    this.router.navigate(['/mostrar-usuario', cedula]);
  }

  tiempoTranscurrido(fecha: string | undefined): string {
    if (!fecha) return 'Fecha no disponible';

    const ahora = new Date().getTime();
    const creada = new Date(fecha).getTime();
    const diff = Math.floor((ahora - creada) / 1000);

    if (diff < 60) return `hace ${diff} segundos`;
    if (diff < 3600) return `hace ${Math.floor(diff / 60)} minutos`;
    if (diff < 86400) return `hace ${Math.floor(diff / 3600)} horas`;
    return `hace ${Math.floor(diff / 86400)} días`;
  }
}
