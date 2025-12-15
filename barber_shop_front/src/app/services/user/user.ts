import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {catchError, Observable, tap, throwError} from 'rxjs';

const base_url = ['http://192.168.8.101:8880/api/v1/user/'];

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private http = inject(HttpClient);

    constructor() {
    }

    getAll(): Observable<any> {
        return this.http.get(base_url + 'get/all').pipe(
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
