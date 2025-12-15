import {Routes} from '@angular/router';
import {Admin} from './admin';

export const routes: Routes = [
    {
        path: '',
        component: Admin,
        children: [
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./admin.dashboard/admin.dashboard').then((m) => m.AdminDashboard),
            }, {
                path: 'stylists',
                loadComponent: () =>
                    import('./admin.stylists.vue/admin.stylists.vue').then((m) => m.AdminStylistsVue),
            }, {
                path: 'services',
                loadComponent: () =>
                    import('./admin.services.vue/admin.services.vue').then((m) => m.AdminServicesVue),
            }, {
                path: '',
                redirectTo: '/admin/dashboard',
                pathMatch: 'full',
            },
        ],
    }, {
        path: '**',
        redirectTo: '/admin',
        pathMatch: 'full',
    },
];
