import {inject, Injectable, PLATFORM_ID} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {catchError, Observable, tap, throwError} from "rxjs";
import {Responses} from '../../shared/models/response/responses';
import {API_PORT, GlobalVariables} from '../../shared/global.variables';
import {isPlatformBrowser} from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class MetaDatasService {
    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);
    private isBrowser = isPlatformBrowser(this.platformId);

    private host = this.isBrowser ? window.location.hostname : undefined; // ex: 192.168.1.25 si vous ouvrez http://192.168.1.25:4200
    private protocol = this.isBrowser ? window.location.protocol : 'http:'; // http: ou https:
    private base_url = `${this.protocol}//${this.host}:${API_PORT}/api/v1/meta-data/`;

    constructor() {
    }

    getAllCountries(): Observable<Map<string, string>[]> {
        return this.http.get<Map<string, string>[]>(this.base_url + 'get/all/states', {
            responseType: "json"
        }).pipe(
            tap((response) => console.log("response", response)),
            catchError(this.handleError)
        )
    }

    getHome(): Observable<any> {
        return this.http.get('http://localhost:8080/', {responseType: "text"}).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    getRequestHeaders(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/headers').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    getClientIpAddress(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/ip').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    getServerIpAddress(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/server-ip').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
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
