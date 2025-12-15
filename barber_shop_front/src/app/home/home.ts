import {Component, inject, OnInit} from '@angular/core';
import {AuthService} from '../services/auth/auth';
import {UserService} from '../services/user/user';
import {NgOptimizedImage} from '@angular/common';
import {Router} from '@angular/router';

@Component({
    selector: 'app-home',
    imports: [NgOptimizedImage],
    templateUrl: './home.html',
    styleUrl: './home.scss'
})
export class Home implements OnInit {
    message!: string;

    private auth = inject(AuthService);
    private user = inject(UserService);
    private router = inject(Router);

    ngOnInit(): void {
        // this.getAll();
    }

    hello() {
        this.router.navigateByUrl('profile').then(r => console.info(`navigateByUrl: ${this.router.url} state: ${r}`));
    }

    getAll() {
        this.user.getAll().subscribe({
            next: (response) => {
                console.log('response: ', response);
            },
            error: (error) => {
                console.error(error);
            }
        });
    }
}
