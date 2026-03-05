import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {

    return this.http.get<User[]>(this.apiUrl);

  }

  createUser(payload: Omit<User, 'id'>): Observable<User> {
  return this.http.post<User>(this.apiUrl, payload);
}


updateUser(id: number, payload: any) {
  return this.http.put(`${this.apiUrl}/${id}`, payload);
}

deleteUser(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

}