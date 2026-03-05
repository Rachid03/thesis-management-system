import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Thesis } from '../thesis/thesis';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThesisService {

  private apiUrl = 'http://localhost:8080/api/theses';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Thesis[]> {
    return this.http.get<Thesis[]>(this.apiUrl);
  }

  create(data: any): Observable<Thesis> {
    return this.http.post<Thesis>(this.apiUrl, data);
  }

  update(id: number, data: any): Observable<Thesis> {
    return this.http.put<Thesis>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }


  getThesisById(id: number) {
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}

}