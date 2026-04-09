import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
   // localStorage.removeItem('token');
    if (req.url.includes('/api/login')) {
      return next.handle(req); // Don't attach headers for login
    }
    const token = localStorage.getItem('token');

    const modifiedReq = req.clone({
      setHeaders: {
        'x-api-key': 'reqres-free-v1',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });

    return next.handle(modifiedReq);
  }
}
