import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { config } from '../config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  private _refreshNeeded$ = new Subject<void>();

  get refreshNeeded$() {
    return this._refreshNeeded$;
  }

  login(loginDto: any): Observable<any> {
    return this.http.post<any>(`${config.apiUrl}/Auth/Login`, loginDto)
      .pipe(
        map(response => {
          if (response) {
            console.log(response);
            // store only response directly (better)
            localStorage.setItem('currentUser', JSON.stringify(response));
          }
          return response;
        })
      );
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }

  getToken(): string | null {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return currentUser?.jwt || null;
  }

  getUsername(): string | null {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return currentUser?.username || null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}