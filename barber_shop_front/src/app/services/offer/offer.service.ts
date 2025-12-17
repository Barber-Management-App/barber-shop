import {inject, Injectable} from '@angular/core';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {OfferRequest} from '../../shared/models/request/app.request';
import {Offer} from '../../shared/models/app/app.models';

const base_url = ['http://192.168.8.101:8880/api/v1/offer/'];

@Injectable({
  providedIn: 'root',
})
export class OfferService {

    private http = inject(HttpClient);

    create(request: OfferRequest):Observable<Offer>{
        return this.http.post<Offer>(base_url + 'add-offer', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getAll(): Observable<Array<Offer>> {
        return this.http.get<Array<Offer>>(base_url + 'get/all').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse | Error) {
        if (error instanceof HttpErrorResponse) {
            if (error.status === undefined || error.status === 0) {
                // Network error or CORS issue
                console.error('Network error: Unable to reach the API server. Please check:', {
                    url: base_url + 'get/all',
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
