import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../services/auth/auth';
import {Router} from '@angular/router';
import {GlobalVariables} from '../../shared/global.variables';
import {NgOptimizedImage} from '@angular/common';

@Component({
    selector: 'app-signin',
    imports: [ReactiveFormsModule, NgOptimizedImage],
    templateUrl: './signin.html',
    styleUrl: './signin.scss'
})
export class Signin implements OnInit {
    signinForm!: FormGroup;

    private globalVariables = inject(GlobalVariables);
    private auth = inject(AuthService);
    private fb = inject(FormBuilder);
    private router = inject(Router);

    ngOnInit(): void {
        this.signinForm = this.fb.group({
            email: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\\.[a-zA-Z0-9-.]+$')]],
            password: ['', Validators.required]
        });
    }

    submit() {
        console.log(this.signinForm.value);
        if (this.signinForm.valid) {
            this.auth.authenticate(this.signinForm.value).subscribe({
                next: (response) => {
                    console.log('response: ', response);
                    const token = response.token;
                    localStorage.setItem('jwtToken', token);
                    localStorage.setItem('signedId', JSON.stringify(true));
                    this.router.navigateByUrl('home').then(r => console.info(`navigateByUrl: ${this.router.url} state: ${r}`));
                },
                error: (error) => {
                    console.error('error: ', error);
                }
            });
        }
    }

    signup() {
        this.globalVariables.loginInStatus = false;
        this.router.navigateByUrl('authentication/signup').then(r => console.info(`navigateByUrl: ${this.router.url} state: ${r}`));
    }
}
