import {inject, Injectable} from '@angular/core';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {AppointmentRequest} from '../../shared/models/request/app.request';
import {Appointment} from '../../shared/models/app/app.models';

const base_url = ['http://192.168.8.101:8880/api/v1/appointment/'];

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {

    private http = inject(HttpClient);

    create(request: AppointmentRequest): Observable<Appointment> {
        return this.http.post<Appointment>(base_url + 'create', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getAll(): Observable<Array<Appointment>> {
        return this.http.get<Array<Appointment>>(base_url + 'get/all').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getById(id: string): Observable<Appointment> {
        return this.http.get<Appointment>(base_url + 'get/' + id).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getByCustomerId(customerId: string): Observable<Array<Appointment>> {
        return this.http.get<Array<Appointment>>(base_url + 'get/by-customer/' + customerId).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    update(id: string, request: Partial<AppointmentRequest>): Observable<Appointment> {
        return this.http.put<Appointment>(base_url + 'update/' + id, request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    cancel(id: string): Observable<Appointment> {
        return this.http.put<Appointment>(base_url + 'cancel/' + id, {}).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse | Error) {
        if (error instanceof HttpErrorResponse) {
            if (error.status === undefined || error.status === 0) {
                // Network error or CORS issue
                console.error('Network error: Unable to reach the API server. Please check:', {
                    url: base_url,
                    message: 'The server might be down or there is a CORS issue'
                });
            } else {
                console.error(
                    `Back error code: ${error.status}`,
                    `Error body: ${error.error || error.message}`
                );
            }
        } else if (error instanceof Error) {
            console.error('An error has occured', error.message);
        } else {
            console.error('Unknown error:', error);
        }
        return throwError(() => error);
    }
}

