import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cosmetico {
  _id?: string;
  codigo: number;
  nome: string;
  marca: string;
  preco: number;
  quantidade: number;
  descricao?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CosmeticoService {
  private apiUrl = 'http://localhost:3000/api/produtos'; // porta do backend Node

  constructor(private http: HttpClient) { }

  listar(): Observable<Cosmetico[]> {
    return this.http.get<Cosmetico[]>(this.apiUrl);
  }

  buscarPorId(id: string): Observable<Cosmetico> {
    return this.http.get<Cosmetico>(`${this.apiUrl}/${id}`);
  }

  criar(cosmetico: Cosmetico): Observable<Cosmetico> {
    return this.http.post<Cosmetico>(this.apiUrl, cosmetico);
  }

  atualizar(id: string, cosmetico: Cosmetico): Observable<Cosmetico> {
    return this.http.put<Cosmetico>(`${this.apiUrl}/${id}`, cosmetico);
  }

  deletar(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
