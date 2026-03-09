import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      console.error('Task Management Error:', error);
      alert('A network or server error occurred. Please check your connection.');
      return throwError(() => error);
    })
  );
};