import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UsuarioServiceService, Usuario } from '../usuario-service.service';

@Component({
  selector: 'app-mostrar-usuario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mostrar-usuario.component.html',
  styleUrls: ['./mostrar-usuario.component.css'],
})
export class MostrarUsuarioComponent implements OnInit {
  usuario: Usuario | null = null; // inicializado en null

  constructor(
    private route: ActivatedRoute,
    private usuarioService: UsuarioServiceService,
  ) {}

  ngOnInit(): void {
    const cedula = this.route.snapshot.paramMap.get('cedula');
    console.log('Buscando usuario con cédula:', cedula);

    if (cedula) {
      this.usuarioService.getUsuarioByCedula(cedula).subscribe({
        next: (data: Usuario) => {
          console.log('Datos recibidos del backend:', data);
          this.usuario = data; // ✅ ya se asignan todos los campos
        },
        error: (err) => {
          console.error('Error al cargar usuario', err);
        },
      });
    }
  }
}
