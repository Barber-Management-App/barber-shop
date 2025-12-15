import {CanActivateFn, Router} from '@angular/router';
import {inject, PLATFORM_ID} from "@angular/core";
import {isPlatformBrowser} from "@angular/common";
import {GlobalVariables} from "../../global.variables";
import {PopupService} from "../../../services/popup/popup.service";
import {LoadingComponent} from '../../../pages/loading/loading.component';
import {AuthService} from '../../../services/auth/auth';

export const loadingGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);
    const auth = inject(AuthService);
    const platformId = inject(PLATFORM_ID);
    const param = inject(GlobalVariables);
    const popupService = inject(PopupService);


    const dialogRef = popupService.showAsPopup(LoadingComponent, {
        disableClose: true, // Prevent user from closing the dialog
        //data: { loading: true, message: 'Loading...' },
    });


    // Check if we're in a browser environment before accessing localStorage
    let token = null;
    let signedId = null;
    if (isPlatformBrowser(platformId)) {
        token = localStorage.getItem('jwtToken');
        signedId = Boolean(localStorage.getItem('signedId')) || false;
    }

    if (token) {
        auth.checkTokenValidity(token).subscribe({
            next: (data: boolean) => {
                console.log(`data-res: `, data);
                setTimeout(() => {
                    dialogRef.close();
                }, 30000);
                return true;
            },
            error: (err: Error) => {
                console.log("error err", err);
                setTimeout(() => {
                    dialogRef.close();
                    router.navigateByUrl("auth").then(r => console.info(`navigateByUrl: `, router.url, ` state: `, r));
                }, 3000);
            }
        });
    } else {
        setTimeout(() => {
            dialogRef.close();
            router.navigateByUrl("auth").then(r => console.info(`navigateByUrl: `, router.url, ` state: `, r));
        }, 30000);
    }
    return true;
}
