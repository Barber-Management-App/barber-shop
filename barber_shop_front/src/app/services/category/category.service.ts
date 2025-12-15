import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {Category} from '../../shared/models/app/app.models';
import {CategoryRequest} from '../../shared/models/request/app.request';

const base_url = ['http://192.168.8.101:8880/api/v1/category/'];

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

    private http = inject(HttpClient);

    create(request: CategoryRequest):Observable<any>{
        return this.http.post(base_url + 'add-category', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    getAll(): Observable<Array<Category>> {
        return this.http.get<Array<Category>>(base_url + 'get/all').pipe(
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
