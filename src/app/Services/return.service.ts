import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { config } from '../config';

@Injectable({
  providedIn: 'root'
})
export class ReturnService {

  constructor(private http: HttpClient) { }

  private _refreshNeeded$ = new Subject<void>();

  get refreshNeeded$(): Observable<void> {
    return this._refreshNeeded$;
  }


  createReturn(data: any): Observable<any> {
    return this.http.post<any>(`${config.apiUrl}/Return`, data)
      .pipe(
        tap(() => {
          this._refreshNeeded$.next();
        }),
        catchError(this.handleError)
      );
  }


  getAllReturns(): Observable<any> {
    return this.http.get<any>(`${config.apiUrl}/Return`)
      .pipe(
        catchError(this.handleError)
      );
  }


  getReturn(id: string): Observable<any> {
    return this.http.get<any>(`${config.apiUrl}/Return/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }


  updateReturn(data: any): Observable<any> {
    return this.http.put<any>(`${config.apiUrl}/Return`, data)
      .pipe(
        tap(() => {
          this._refreshNeeded$.next();
        }),
        catchError(this.handleError)
      );
  }


  deleteReturn(id: string): Observable<any> {
    return this.http.delete<any>(`${config.apiUrl}/Return/${id}`)
      .pipe(
        tap(() => {
          this._refreshNeeded$.next();
        }),
        catchError(this.handleError)
      );
  }


  getGrid(params: any): Observable<any> {
    console.log('any',params)
    return this.http.get<any>(`${config.apiUrl}/Return/grid`, { params })
      .pipe(
        catchError(this.handleError)
      );
  }


  exists(businessUnit: string, returnType: string): Observable<boolean> {
    return this.http.get<boolean>(`${config.apiUrl}/Return/exists`, {
      params: { businessUnit, returnType }
    }).pipe(
      catchError(this.handleError)
    );
  }

 
  getModules(businessUnit: string): Observable<any> {
    return this.http.get<any>(`${config.apiUrl}/Return/modules`, {
      params: { businessUnit }
    }).pipe(
      catchError(this.handleError)
    );
  }

  
  getCategories(businessUnit: string): Observable<any> {
    return this.http.get<any>(`${config.apiUrl}/Return/categories`, {
      params: { businessUnit }
    }).pipe(
      catchError(this.handleError)
    );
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