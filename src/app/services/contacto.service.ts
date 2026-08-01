import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactoPayload {
  name: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  aceite: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ContactoService {

  private apiUrl = 'http://localhost:8081/v1/contacto/email';

  constructor(private http: HttpClient) { }

  enviarFormulario(data: ContactoPayload): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

}
