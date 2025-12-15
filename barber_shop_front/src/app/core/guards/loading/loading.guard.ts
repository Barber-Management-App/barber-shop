import {CanActivateFn, Router} from '@angular/router';
import {inject, PLATFORM_ID} from "@angular/core";
import {isPlatformBrowser} from "@angular/common";
import {GlobalVariables} from "../../../shared/global.variables";
import {PopupService} from "../../../services/popup/popup.service";
import {LoadingComponent} from '../../../pages/loading/loading.component';
import {AuthService} from '../../../services/auth/auth';
import {MetaDatasService} from '../../../services/meta/meta-datas.service';

export const loadingGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);
    const auth = inject(AuthService);
    const platformId = inject(PLATFORM_ID);
    const param = inject(GlobalVariables);
    const meta = inject(MetaDatasService);
    const popupService = inject(PopupService);

    const getIpAddress = () => {
        meta.getServerIpAddress().subscribe({
            next: (response) => {
                localStorage.setItem('serverIp', response.data as string);
                param.serverIpAddr = response.data as string;
            },
            error: (error) => {
                console.error('error: ', error);
                // param.serverIpAddr = 'localhost';
            },
            complete: () => {
                console.log('complete');
            }
        });
    }

    const dialogRef = popupService.showAsPopup(LoadingComponent, {
        disableClose: true, // Prevent user from closing the dialog
        //data: { loading: true, message: 'Loading...' },
    });


    // Check if we're in a browser environment before accessing localStorage
    let token = null;
    let signedId = null;
    if (isPlatformBrowser(platformId)) {
        param.serverIpAddr = localStorage.getItem('serverIp');
        token = localStorage.getItem('jwtToken');
        signedId = Boolean(localStorage.getItem('signedId')) || false;
    }

    if (token) {
        debugger;
        console.log("debug");
        auth.checkTokenValidity(token).subscribe({
            next: (data: boolean) => {
                console.log(`data-res: `, data);
                getIpAddress();
                dialogRef.close();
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
        }, 3000);
    }
    return true;
}
