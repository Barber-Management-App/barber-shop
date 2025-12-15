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

    private handleError(error: HttpErrorResponse) {
        if (error.error instanceof Error) {
            console.error('An error has occured', error.error.message);
        } else {
            console.error(
                `Back error code: ${error.status}`,
                `Error body: ${error.error}`
            );
        }
        return throwError(() => 'Try again later please');
    }
}
