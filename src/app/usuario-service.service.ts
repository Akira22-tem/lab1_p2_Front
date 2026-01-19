import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Usuario {
  idusuario?: number;
  nombreusuarios: string;
  cedulausuario: string;
  telefonousuario: string;
  direccionusuario: string;
  correousuario: string;
  fechacreacion?: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UsuarioServiceService {
  private apiurl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getUsuarioByCedula(cedula: string): Observable<Usuario> {
    return this.http.get<Usuario>(
      `${this.apiurl}/buscarUsuarioCedula/${cedula}`,
    );
  }

  crearUsuario(usuario: Usuario): Observable<any> {
    return this.http.post(`${this.apiurl}/usuario`, usuario);
  }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.apiurl}/usuarios`);
  }

  // ✏️ Actualizar usuario por ID
  actualizarUsuario(id: number, usuario: Usuario): Observable<any> {
    return this.http.put(`${this.apiurl}/usuario/${id}`, usuario);
  }
}
