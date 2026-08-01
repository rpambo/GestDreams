import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SugestaoPayload {
  tipo: string;
  email: string | null;
  mensagem: string;
  aceite: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SugestaoService {

  private apiUrl = 'http://localhost:8081/v1/suggestions/email';

  constructor(private http: HttpClient) { }

  enviarFormulario(data: SugestaoPayload): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

}
