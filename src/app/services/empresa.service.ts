import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EmpresaPayload {
  name: string;
  email: string;
  telefone: string;
  empresa: string;
  cargo: string;
  funcionarios: string;
  mensagem: string;
  aceite: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {

  private apiUrl = 'http://localhost:8081/v1/enterprises/email';

  constructor(private http: HttpClient) { }

  enviarFormulario(data: EmpresaPayload): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

}
