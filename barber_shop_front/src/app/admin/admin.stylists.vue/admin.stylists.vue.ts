import {AfterContentInit, ChangeDetectorRef, Component, inject, OnDestroy, OnInit} from '@angular/core';
import {DialogRef} from '@angular/cdk/dialog';
import {Subject} from 'rxjs';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {UUID} from 'node:crypto';
import {MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatFormField} from '@angular/material/form-field';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {PopupService} from '../../services/popup/popup.service';
import {Responses} from '../../shared/models/response/responses';
import {StylistService} from '../../services/stylist/stylist.service';
import {StylistDetails} from './stylist.details/stylist.details';
import {StylistRegistration} from './stylist.registration/stylist.registration';
import {Popup} from '../../core/components/popup/popup';
import {Stylist} from '../../shared/models/metier/user.interface';
import {Offer} from '../../shared/models/app/app.models';

@Component({
    selector: 'app-admin.stylists.vue',
    imports: [
        ReactiveFormsModule,
        MatFormField,
        MatInput,
        MatLabel,
        MatSelect,
        MatOption,
        MatIconButton,
        MatIcon
    ],
    templateUrl: './admin.stylists.vue.html',
    styleUrl: './admin.stylists.vue.scss',
})
export class AdminStylistsVue implements OnInit, AfterContentInit, OnDestroy {

    searchForm!: FormGroup;
    private filterQuery: Array<string> = ['', '', ''];

    private cd = inject(ChangeDetectorRef);

    private stylistService = inject(StylistService);
    private popup = inject(PopupService);
    private destroy$ = new Subject<void>();
    private dialogRef: DialogRef | null = null;
    private modal!: Responses;

    constructor(private fb: FormBuilder) {
        this.searchForm = this.fb.group({
            genre: ['', Validators.nullValidator],
            name: ['', Validators.nullValidator],
            services: ['', Validators.nullValidator]
        });

        this.filterName?.valueChanges.subscribe(value => {
            console.log('name: ', value);
            if (value)
                this.filterQuery[0] = value;
            else
                this.filterQuery[0] = '';
            console.log('filterQuery[0]: ', this.filterQuery[0]);
        });

        this.filterGenre?.valueChanges.subscribe(value => {
            console.log('genre: ', value);
            if (value)
                this.filterQuery[1] = value;
            else
                this.filterQuery[1] = '';
            console.log('filterQuery[1]: ', this.filterQuery[1]);
        });
        this.filterServices?.valueChanges.subscribe(value => {
            console.log('services: ', value);
            if (value)
                this.filterQuery[2] = value.toString();
            else
                this.filterQuery[2] = '';
            console.log('filterQuery[2]: ', this.filterQuery[2]);
        });
    }

    private _stylists: Array<Stylist> = [];

    get stylists(): Array<Stylist> {
        return this._stylists;
    }

    set stylists(value: Array<Stylist>) {
        this._stylists = value;
    }

    private _filteredStylists: Array<Stylist> = [];

    get filteredStylists(): Array<Stylist> {
        return this.stylists.filter(stylist =>
            (
                (this.filterQuery[0] !== '' ? stylist.firstName.toLowerCase().lastIndexOf(this.filterQuery[0].toLowerCase()) >= 0 : true) ||
                (this.filterQuery[0] !== '' ? stylist.lastName.toLowerCase().lastIndexOf(this.filterQuery[0].toLowerCase()) >= 0 : true)
            ) &&
            (this.filterQuery[1] !== '' ? stylist.specialities.map(sp => sp.name).lastIndexOf(this.filterQuery[1]) >= 0 : true) &&
            (this.filterQuery[2] !== '' ? stylist.specialities.map(sp => sp.name).lastIndexOf(this.filterQuery[1]) >= 0 : true)
        );
    }

    set filteredStylists(value: Array<Stylist>) {
        this._filteredStylists = value;
    }

    get filterName() {
        return this.searchForm.get('name');
    }

    get filterGenre() {
        return this.searchForm.get('genre');
    }

    get filterServices() {
        return this.searchForm.get('services');
    }

    get specialities(): Array<Offer> {
        let services: Array<Offer> = []
        this.stylists.forEach(stylist => stylist.specialities.forEach(sp => services.push(sp)));

        return services;//.map(service => service.nom);
    }

    ngOnInit(): void {
        this.getAllStylists();
        // this.getAllClasses();
        // this.stylists.forEach(s => this.classes.push(s.classe))
    }

    ngAfterContentInit(): void {
        console.log('ngAfterViewInit');
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();

    }

    getAllStylists(): void {
        this.stylistService.getAll().subscribe({
            next: (response) => {
                if (response?.length > 0)
                    this.stylists = response;
                else
                    this.stylists = [];

                this.filteredStylists = this.stylists;
                this.cd.detectChanges(); // FORCE CHANGE DETECTION
                console.info('response: ', response);
            },
            error: error => console.error(error)
        });
        this.filterName?.setValue(null);
        this.filterGenre?.setValue(null);
        this.filterServices?.setValue(null);
    }

    newStylist(): void {
        this.dialogRef = this.popup.showAsPopup(StylistRegistration, {
            disableClose: false, // Prevent user from closing the dialog
            //data: { loading: true, message: 'Loading...' },
        });

        // Subscribe to the afterClosed event
        this.dialogRef.closed.subscribe({
            next: (result) => {
                console.log(`[result]: `, result)
                if (result) {
                    console.log(`[StylistRegistration::dialogRef] -> result: `, result)

                    this.modal = <Responses>result;
                    if (this.modal.type == 'SUCCESS') {
                        this.getAllStylists();
                        this.openModal("Stylist's registration successful.");
                    } else if (this.modal.type == 'ERROR') {
                        this.openModal(this.modal.message);
                    }
                }
            },
            error: (error) => console.error('Error:', error),
            complete: () => {
                console.log('Dialog closed');
                this.dialogRef = null;
            }
        });
    }

    getStylistDetails(id: UUID): void {
        this.dialogRef = this.popup.showAsPopup(StylistDetails, {
            disableClose: false, // Prevent user from closing the dialog
            data: {currentId: id},
        });

        this.dialogRef.closed.subscribe({
            next: (result) => this.getAllStylists(),
            error: (error) => console.error('error: ', error),
            complete: () => console.log('complete')
        })

    }

    openModal(m: string) {
        this.popup.showAsPopup(Popup, {
            data: {
                message: m
            }
        })
    }

    getStylistSpecialities(specialities: Array<Offer>): string {
        return specialities.map(sp => sp.name).join(", ")
    }

    clearFilter(name: string) {
    }
}
