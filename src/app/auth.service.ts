import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
}) //providing DI of this component in root.

//
export class AuthService {

  constructor(private http: HttpClient) { }

  login(credentials:{ email: string, password: string }){
    return this.http.post<any>('https://reqres.in/api/login', credentials).pipe(
      tap(res=>localStorage.setItem('token',res.token))
    );
  }

  isAuthenticated():boolean{
    return !!localStorage.getItem('token');
  }
  logout(){
    localStorage.removeItem('token');
  }
}
