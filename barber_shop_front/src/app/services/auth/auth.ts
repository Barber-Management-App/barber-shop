import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {LoginRequest, RegisterRequest} from '../../shared/models/request/app.request';
import {AuthenticationResponse} from '../../shared/models/response/responses';

const base_url = ['http://192.168.8.101:8880/api/v1/authentication/'];

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private http = inject(HttpClient);

    constructor() {
    }

    authenticate(loginRequest: LoginRequest): Observable<AuthenticationResponse> {
        return this.http
            .post<AuthenticationResponse>(base_url + 'logIn', loginRequest //, { withCredentials: true,  // Important pour les cookies ! observe: 'response'     // Pour observer la réponse complète}
            ).pipe(
                tap((data) => console.log('data: ', data)),
                catchError(this.handleError)
            );
    }

    register(registerRequest: RegisterRequest): Observable<AuthenticationResponse> {
        return this.http.post<AuthenticationResponse>(base_url + 'signUp', registerRequest).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    checkTokenValidity(token: string): Observable<boolean> {
        return this.http.get<boolean>(base_url + 'check-token-validity/' + token).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    private handleError(error: HttpErrorResponse) {
        if (error.error instanceof Error) {
            console.error('An error has occurred', error.error.message);
        } else {
            console.error(
                `Back error code: ${error.status}`,
                `Error body: ${error.error}`
            );
        }
        return throwError(() => 'Try again later please');
    }
}
