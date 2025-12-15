import {Routes} from '@angular/router';
import {Auth} from './auth';

export const routes: Routes = [
    {
        path: '',
        component: Auth,
        children: [
            {
                path: 'signin',
                loadComponent: () =>
                    import('./signin/signin').then((m) => m.Signin),
            }, {
                path: 'signup',
                loadComponent: () =>
                    import('./signup/signup').then((m) => m.Signup),
            }, {
                path: '',
                redirectTo: '/authentication/signin',
                pathMatch: 'full',
            },
        ],
    }, {
        path: '**',
        redirectTo: '/authentication',
        pathMatch: 'full',
    },
];
