import { Routes } from '@angular/router';
import { BuscarUsuarioComponent } from './buscar-usuario/buscar-usuario.component';
import { InsertarUsuarioComponent } from './insertar-usuario/insertar-usuario.component';
import { ListarUsuariosComponent } from './listar-usuarios/listar-usuarios.component';
import { MostrarUsuarioComponent } from './mostrar-usuario/mostrar-usuario.component';
import { ActualizarUsuariosComponent } from './actualizar-usuarios/actualizar-usuarios.component';

export const routes: Routes = [
  {
    path: 'buscarUsuario',
    component: BuscarUsuarioComponent,
    pathMatch: 'full',
  },
  { path: 'insertar-usuario', component: InsertarUsuarioComponent },
  { path: 'listar-usuarios', component: ListarUsuariosComponent },
  { path: 'mostrar-usuario/:cedula', component: MostrarUsuarioComponent },
  {
    path: 'actualizar-usuario/:cedula',
    component: ActualizarUsuariosComponent,
  },
];
