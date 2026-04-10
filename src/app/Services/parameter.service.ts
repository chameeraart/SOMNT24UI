import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, Subject, throwError } from 'rxjs';
import { config } from '../config';

@Injectable({
  providedIn: 'root'
})
export class ParameterService {

   constructor(private http: HttpClient) { }

  private _refreshNeeded$ = new Subject<void>();

  get refreshNeeded$(): Observable<void> {
    return this._refreshNeeded$;
  }

    getAllParameters(): Observable<any> {
      return this.http.get<any>(`${config.apiUrl}/Parameter`)
        .pipe(
          catchError(this.handleError)
        );
    }

getParameter(businessUnit: string, executionType: number): Observable<any> {
  return this.http.get<any>(`${config.apiUrl}/Parameter/${businessUnit}/${executionType}`)
    .pipe(
      catchError(this.handleError)
    );
}

getCategory(businessUnit: string): Observable<any> {
  return this.http.get<any>(`${config.apiUrl}/Parameter/category/${businessUnit}`)
    .pipe(catchError(this.handleError));
}

getModule(businessUnit: string): Observable<any> {
  return this.http.get<any>(`${config.apiUrl}/Parameter/module/${businessUnit}`)
    .pipe(catchError(this.handleError));
}

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => errorMessage);
  }
  

}
