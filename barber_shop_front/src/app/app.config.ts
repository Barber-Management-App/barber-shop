import {
    ApplicationConfig,
    importProvidersFrom,
    LOCALE_ID,
    provideBrowserGlobalErrorListeners,
    provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import localeFr from '@angular/common/locales/fr';
import {routes} from './app.routes';
import {BrowserModule, provideClientHydration, withEventReplay} from '@angular/platform-browser';
import {provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi} from '@angular/common/http';
import {BrowserAnimationsModule, provideNoopAnimations} from '@angular/platform-browser/animations';
import {provideToastr, ToastrModule} from 'ngx-toastr';
import {NgxSpinnerModule} from 'ngx-spinner';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {spinnerInterceptor} from './services/interceptors/spinner/spinner.interceptor';
import {authInterceptor} from './services/interceptors/auth/auth.interceptor';
import {GlobalVariables} from './shared/global.variables';
import {registerLocaleData} from '@angular/common';

// Register locale data before bootstrap (in your main.ts or similar)
registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideZoneChangeDetection({eventCoalescing: true}),
        provideRouter(routes), provideClientHydration(withEventReplay()),

        provideHttpClient(withInterceptorsFromDi(), withFetch()),
        /*{
            provide: HTTP_INTERCEPTORS,
            useClass: HttpSpinnerInterceptor,
            multi: true
         }*/
        importProvidersFrom(
            BrowserModule,
            BrowserAnimationsModule,
            ToastrModule.forRoot({
                timeOut: 5000,
                positionClass: 'toast-top-left',
                preventDuplicates: true
            }),
            NgxSpinnerModule.forRoot({type: 'ball-scale-multiple'})
        ),
        importProvidersFrom(GlobalVariables),
        provideHttpClient(withInterceptors([spinnerInterceptor, authInterceptor])),
        provideNoopAnimations(), provideAnimationsAsync(), provideToastr(),

        {
            provide: LOCALE_ID,
            useValue: 'fr-FR'
        }
    ]
};
