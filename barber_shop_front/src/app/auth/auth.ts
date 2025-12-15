import {Component, inject, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {GlobalVariables} from '../shared/global.variables';

@Component({
    selector: 'app-auth',
    imports: [RouterOutlet],
    templateUrl: './auth.html',
    styleUrl: './auth.scss'
})
export class Auth implements OnInit {
    currentUrl!: string;
    private globalVariables = inject(GlobalVariables);
    mode: boolean = !this.globalVariables.signedId;

    ngOnInit(): void {
        console.log(`mode: `, this.mode);
    }
}
