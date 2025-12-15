import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {RegisterStylistRequest} from '../../shared/models/request/app.request';
import {Stylist} from '../../shared/models/metier/user.interface';

const base_url = ['http://192.168.8.101:8880/api/v1/user/'];

@Injectable({
  providedIn: 'root',
})
export class StylistService {

    private http = inject(HttpClient);

    create(request: RegisterStylistRequest):Observable<Stylist>{
        return this.http.post<Stylist>(base_url + 'addStylist', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getAll(): Observable<Array<Stylist>> {
        return this.http.get<Array<Stylist>>(base_url + 'get/all').pipe(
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
