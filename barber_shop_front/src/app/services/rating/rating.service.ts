import {inject, Injectable} from '@angular/core';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {RatingRequest} from '../../shared/models/request/app.request';
import {Rating} from '../../shared/models/app/app.models';

const base_url = ['http://192.168.8.101:8880/api/v1/rating/'];

@Injectable({
  providedIn: 'root',
})
export class RatingService {

    private http = inject(HttpClient);

    create(request: RatingRequest): Observable<Rating> {
        return this.http.post<Rating>(base_url + 'create', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getAll(): Observable<Array<Rating>> {
        return this.http.get<Array<Rating>>(base_url + 'get/all').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getByAppointmentId(appointmentId: string): Observable<Rating> {
        return this.http.get<Rating>(base_url + 'get/by-appointment/' + appointmentId).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getByStylistId(stylistId: string): Observable<Array<Rating>> {
        return this.http.get<Array<Rating>>(base_url + 'get/by-stylist/' + stylistId).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    update(id: string, request: Partial<RatingRequest>): Observable<Rating> {
        return this.http.put<Rating>(base_url + 'update/' + id, request).pipe(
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

