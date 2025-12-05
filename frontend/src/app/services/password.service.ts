import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Password } from '../models/password.model';

@Injectable({
  providedIn: 'root'
})
export class PasswordService {
  private apiUrl = 'http://localhost:3000/api/passwords';

  constructor(private http: HttpClient) { }

  getPasswords(): Observable<Password[]> {
    return this.http.get<Password[]>(this.apiUrl);
  }

  addPassword(password: Password): Observable<Password> {
    return this.http.post<Password>(this.apiUrl, password);
  }

  updatePassword(id: string, password: Password): Observable<Password> {
    return this.http.put<Password>(`${this.apiUrl}/${id}`, password);
  }

  deletePassword(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
