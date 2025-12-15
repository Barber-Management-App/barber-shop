import {Component, inject, OnInit} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {OverlayModule} from '@angular/cdk/overlay';
import {GlobalVariables} from '../shared/global.variables';

@Component({
    selector: 'app-admin',
    imports: [OverlayModule, RouterOutlet, MatIconModule],
    templateUrl: './admin.html',
    styleUrl: './admin.scss',
})
export class Admin  implements OnInit {
    protected title = 'SCHOOL MANAGEMENT SYSTEM';

    protected username!: string;
    protected options = [
        {label: 'Dashboard', route: 'dashboard', icon: 'dashboard', desc: "Activities global vues"},
        {label: 'Stylists', route: 'stylists', icon: 'content_cut', desc: "Stylists management"},
        {label: 'Services', route: 'services', icon: 'design_services', desc: "Services management"},
        // {label: 'Error', route: 'error', icon: 'error', desc: ''}
    ]
    private router = inject(Router);
    private global = inject(GlobalVariables);
    private _currentTitle!: string;
    private _currentSubtitleTitle!: string;

    ngOnInit(): void {
        this.username = this.global.userName;
        this.selectOption(this.options[0])
    }

    get currentTitle(): string {
        return this._currentTitle;
    }

    set currentTitle(value: string) {
        this._currentTitle = value;
    }

    get currentSubtitleTitle(): string {
        return this._currentSubtitleTitle;
    }

    set currentSubtitleTitle(value: string) {
        this._currentSubtitleTitle = value;
    }

    back() {
        this.router.navigateByUrl('/').then(r => console.info('navigateByUrl: ', this.router.url, ' -> state: ', r));
    }

    selectOption(option: { label: string; desc: string; route: string; icon: string }) {
        this.currentTitle = option.label;
        this.currentSubtitleTitle = option.desc;
        this.router.navigate([`/admin/${option.route}`]).then(r => console.info('navigateByUrl: ', this.router.url, ' -> state: ', r));
    }

    protected route = (route: string): boolean => {
        return this.router.url === route;
    }

}
