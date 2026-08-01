import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ReclamacaoPayload {
  area: string;
  outro: string | null;
  email: string | null;
  mensagem: string;
  aceite: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ReclamacaoService {

  private apiUrl = 'http://localhost:8081/v1/complaints/email';

  constructor(private http: HttpClient) { }

  enviarFormulario(data: ReclamacaoPayload): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

}
