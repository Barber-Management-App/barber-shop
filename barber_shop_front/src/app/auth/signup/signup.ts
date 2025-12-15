import {AfterViewInit, Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, ValidatorFn, Validators} from '@angular/forms';
import {AuthService} from '../../services/auth/auth';
import {GlobalVariables} from '../../shared/global.variables';
import {Router} from '@angular/router';
import {RegisterRequest} from '../../shared/models/request/app.request';
import {NgOptimizedImage} from '@angular/common';

@Component({
    selector: 'app-signup',
    imports: [ReactiveFormsModule, NgOptimizedImage],
    templateUrl: './signup.html',
    styleUrl: './signup.scss'
})
export class Signup implements OnInit, AfterViewInit {
    registerForm!: FormGroup;

    private globalVariables = inject(GlobalVariables);
    private auth = inject(AuthService);

    private fb = inject(FormBuilder);
    private router = inject(Router);

    ngOnInit(): void {
        this.registerForm = this.fb.group({
            firstName: ['', Validators.required],
            lastName: ['', [Validators.required, this.forbiddenNameValidator(/admin/)]],
            phone: ['', [Validators.required, Validators.pattern('^\\+?([\\s\\-\\(\\)]*[0-9]){8,15}$')]], //'[0-9]{10}'
            gender: ['', Validators.required],
            email: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\\.[a-zA-Z0-9-.]+$')]],
            password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20), this.forbiddenNameValidator(/password/), Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*]).+$")]],
            confirmedPassword: ['', [Validators.required]]
        }, {
            validator: this.passwordMatchValidator
        });

        this.registerForm.get('password')?.valueChanges.subscribe(
            value => console.log('value: ' + value, 'errors: ', this.registerForm.get('password')?.errors),
        )
    }

    ngAfterViewInit(): void {
    }

    submit() {
        console.log(this.registerForm.value);
        if (this.registerForm.valid) {
            this.auth.register(this.buildRegisterData()).subscribe({
                next: (response) => {
                    console.log('response: ', response);
                    // const token = response.token;
                    // localStorage.setItem('jwtToken', token);

                    this.router.navigateByUrl('auth').then(r => console.info(`navigateByUrl: ${this.router.url} state: ${r}`));
                },
                error: (error) => {
                    console.error('error: ', error);
                },
            });
        }
    }

    buildRegisterData(): RegisterRequest {
        return {
            firstName: this.registerForm.value.firstName,
            lastName: this.registerForm.value.lastName,
            phoneNumber: this.registerForm.value.phone,
            email: this.registerForm.value.email,
            password: this.registerForm.value.password,
            gender: this.registerForm.value.gender
        };
    }

    passwordMatchValidator(formGroup: FormGroup) {
        const password = formGroup.get('password')?.value;
        const confirmedPassword = formGroup.get('confirmedPassword')?.value;

        if (!password || password != confirmedPassword) {
            formGroup
                .get('confirmedPassword')
                ?.setErrors({'passwordMismatch': true});
        } else {
            formGroup.get('confirmedPassword')?.setErrors(null);
        }
    }

    forbiddenNameValidator(regex: RegExp): ValidatorFn {
        return (control): { [key: string]: any } | null => {
            const pattern = regex.test(control.value);
            if (pattern) {
                return {'forbiddenName': {value: control.value}};
            }
            return null;
        }
    }

    signIn() {
        this.globalVariables.loginInStatus = true;
        this.router.navigateByUrl('authentication/signin').then(r => console.info(`navigateByUrl: ${this.router.url} state: ${r}`));
    }

}

interface State {
    key: string;
    value: string;
}
