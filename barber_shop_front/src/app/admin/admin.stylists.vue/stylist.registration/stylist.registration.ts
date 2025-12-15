import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatLabel, MatOption, MatSelect} from '@angular/material/select';
import {MatFormField} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {DialogRef} from '@angular/cdk/dialog';
import {StylistService} from '../../../services/stylist/stylist.service';
import {Responses} from '../../../shared/models/response/responses';
import {RegisterStylistRequest} from '../../../shared/models/request/app.request';
import {OfferService} from '../../../services/offer/offer.service';
import {Offer} from '../../../shared/models/app/app.models';

@Component({
    selector: 'app-stylist.registration',
    imports: [
        ReactiveFormsModule,
        MatFormField,
        MatSelect,
        MatOption,
        MatLabel,
        MatInput
    ],
    templateUrl: './stylist.registration.html',
    styleUrl: './stylist.registration.scss',
})
export class StylistRegistration implements OnInit {
    form: FormGroup;
    private cd = inject(ChangeDetectorRef);
    private stylistService = inject(StylistService);
    private offerService = inject(OfferService);
    private dialogRef = inject(DialogRef, {optional: true});

    constructor(private fb: FormBuilder) {
        this.form = this.fb.group({
            firstName: ['', Validators.required],
            lastName: ['', Validators.required],
            password: ['', Validators.required],
            phoneNumber: ['', [Validators.required, Validators.pattern('^\\+?([\\s\\-\\(\\)]*[0-9]){8,15}$')]], //'[0-9]{10}'
            email: ['', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\\.[a-zA-Z0-9-.]+$')]],
            specialities: ['', [Validators.required]]
        });

        this.form.get('specialities')?.valueChanges.subscribe(value => {
            if (value.length > 1 && value.includes('Aucun'))
                value.pop('Aucun');
            // this.cd.detectChanges();

            console.log('value:', value);
            console.log('value:', this.getStylist());
        });
    }

    private _offers: Offer[] = [];

    get offers(): Offer[] {
        return this._offers;
    }

    set offers(value: Offer[]) {
        this._offers = value;
    }

    ngOnInit(): void {
        this.getAllOffers();
        // throw new Error("Method not implemented.");
    }

    onSubmit() {
        if (this.form.valid) {
            console.log(this.form.value);
            this.stylistService.create(this.getStylist()).subscribe({
                next: result => this.closeModal({message: "OK", data: result, type: 'SUCCESS'}),
                error: error => this.closeModal({message: error.message, data: 'null', type: 'ERROR'}),
                complete: () => console.log('complete')
            });
        }
    }

    getAllOffers(): void {
        this.offerService.getAll().subscribe({
            next: (response) => {
                this._offers = response;
                this.cd.detectChanges();
                console.info('response: ', response);
            },
            error: error => console.error(error)
        });
    }

    protected closeModal(result?: Responses) {
        this.dialogRef?.close(result);
    }

    getStylist(): RegisterStylistRequest {
        return {
            email: this.form.value.email,
            firstName: this.form.value.firstName,
            lastName: this.form.value.lastName,
            password: this.form.value.password,
            phoneNumber: this.form.value.phoneNumber,
            specialitiesNames: this.form.value.specialities
        }
    }

}
