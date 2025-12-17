import {Routes} from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    }, {
        path: 'authentication',
        loadChildren: () => import('./auth/auth.routes').then((m) => m.routes),
    }, {
        path: 'admin',
        loadChildren: () => import('./admin/admin.route').then((m) => m.routes),
    }, {
        path: 'home',
        loadComponent: () => import('./home/home').then((m) => m.Home),
    }, {
        path: 'appointments',
        loadComponent: () => import('./appointments/appointments').then((m) => m.Appointments),
    }, {
        path: 'rate',
        loadComponent: () => import('./rating/rating').then((m) => m.Rating),
    }, {
        path: 'rate/:id',
        loadComponent: () => import('./rating/rating').then((m) => m.Rating),
    }, {
        path: 'not-found',
        loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound)
    }
];
