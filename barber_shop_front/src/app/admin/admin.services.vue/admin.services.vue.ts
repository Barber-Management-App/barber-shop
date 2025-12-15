import {AfterContentInit, ChangeDetectorRef, Component, inject, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import { MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {MatOption, MatSelect} from "@angular/material/select";
import {PopupService} from '../../services/popup/popup.service';
import {Subject} from 'rxjs';
import {DialogRef} from '@angular/cdk/dialog';
import {Responses} from '../../shared/models/response/responses';
import {Category, Offer} from '../../shared/models/app/app.models';
import {UUID} from 'node:crypto';
import {Popup} from '../../core/components/popup/popup';
import {OfferService} from '../../services/offer/offer.service';
import {AddService} from './add.service/add.service';
import {ServiceDetails} from './service.details/service.details';
import {CategoryService} from '../../services/category/category.service';
import {AddCategory} from './add.category/add.category';

@Component({
    selector: 'app-admin.services.vue',
    imports: [
        FormsModule,
        MatFormField,
        MatIcon,
        MatIconButton,
        MatInput,
        MatLabel,
        MatOption,
        MatSelect,
        ReactiveFormsModule
    ],
    templateUrl: './admin.services.vue.html',
    styleUrl: './admin.services.vue.scss',
})
export class AdminServicesVue implements OnInit, AfterContentInit, OnDestroy {

    searchForm!: FormGroup;
    private filterQuery: Array<string> = ['', '', ''];

    private cd = inject(ChangeDetectorRef);

    private offerService = inject(OfferService);
    private categoryService = inject(CategoryService);
    private popup = inject(PopupService);
    private destroy$ = new Subject<void>();
    private dialogRef: DialogRef | null = null;
    private modal!: Responses;
    protected view: boolean = true;

    constructor(private fb: FormBuilder) {
        this.searchForm = this.fb.group({
            name: ['', Validators.nullValidator],
            categories: ['', Validators.nullValidator],
            view: [true, Validators.nullValidator]
        });

        this.filterName?.valueChanges.subscribe(value => {
            console.log('name: ', value);
            if (value)
                this.filterQuery[0] = value;
            else
                this.filterQuery[0] = '';
            console.log('filterQuery[0]: ', this.filterQuery[0]);
        });

        this.filterCategories?.valueChanges.subscribe(value => {
            console.log('services: ', value);
            if (value)
                this.filterQuery[2] = value.toString();
            else
                this.filterQuery[2] = '';
            console.log('filterQuery[2]: ', this.filterQuery[2]);
        });
        this.tableView?.valueChanges.subscribe(value => {
            console.log('view: ', value);
            console.log('S', this.services)
            console.log('C', this.filteredCategories)
            this.view = value;
        });
    }

    private _services: Array<Offer> = [];
    protected _categories: Array<Category> = [];

    get services(): Array<Offer> {
        return this._services;
    }

    set services(value: Array<Offer>) {
        this._services = value;
    }

    set categories(value: Array<Category>) {
        this._categories = value;
    }

    private _filteredServices: Array<Offer> = [];
    private _filteredCategories: Array<Category> = [];

    get filteredServices(): Array<Offer> {
        return this._services.filter(service =>
                (this.filterQuery[0] !== '' ? service.name.toLowerCase().lastIndexOf(this.filterQuery[0].toLowerCase()) >= 0 : true) &&
                (this.filterQuery[2] !== '' ? this.categories.filter(cat => this.filterQuery[1].lastIndexOf(cat.name) >= 0).filter(cat => cat.offers.lastIndexOf(service) >= 0) : true)
                // (this.filterQuery[2] !== '' ? this.categories.filter(cat => this.filterQuery[1].lastIndexOf(cat.name) >= 0).map(cat => cat.name).lastIndexOf(service.name) >= 0 : true)
        );
    }

    set filteredServices(value: Array<Offer>) {
        this._filteredServices = value;
    }

    get filteredCategories(): Array<Category> {
        return this._categories.filter(cat => (this.filterQuery[0] !== '' && this.filterQuery[0] !== undefined && this.filterQuery[0] !== null) ? cat.name.toLowerCase().lastIndexOf(this.filterQuery[0].toLowerCase()) >= 0 : true);
    }

    set filteredCategories(value: Array<Category>) {
        this._filteredCategories = value;
    }

    get filterName() {
        return this.searchForm.get('name');
    }

    get filterCategories() {
        return this.searchForm.get('categories');
    }

    get tableView() {
        return this.searchForm.get('view');
    }

    ngOnInit(): void {
        this.getAllServices();
        this.getAllCategories();
    }

    ngAfterContentInit(): void {
        console.log('ngAfterViewInit');
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();

    }

    getAllServices(): void {
        this.offerService.getAll().subscribe({
            next: (response) => {
                if (response.length > 0)
                    this.services = response;
                else
                    this.services = [];

                this.filteredServices = this.services;
                this.cd.detectChanges(); // FORCE CHANGE DETECTION
                console.info('getAllServices: ', response);
            },
            error: error => console.error(error)
        });
        this.filterName?.setValue(null);
        this.filterCategories?.setValue(null);
    }

    getAllCategories(): void {
        this.categoryService.getAll().subscribe({
            next: (response) => {
                if (response.length > 0)
                    this.categories = response;
                else
                    this.categories = [];

                this.filteredCategories = response;
                this.cd.detectChanges(); // FORCE CHANGE DETECTION
                console.info('getAllCategories: ', response);
            },
            error: error => console.error(error)
        });
        this.filterName?.setValue(null);
        this.filterCategories?.setValue(null);
    }

    newService(): void {
        this.dialogRef = this.popup.showAsPopup(AddService, {
            disableClose: false, // Prevent user from closing the dialog
            //data: { loading: true, message: 'Loading...' },
        });

        // Subscribe to the afterClosed event
        this.dialogRef.closed.subscribe({
            next: (result) => {
                console.log(`[result]: `, result)
                if (result) {
                    console.log(`[ServiceRegistration::dialogRef] -> result: `, result)

                    this.modal = <Responses>result;
                    if (this.modal.type == 'SUCCESS') {
                        this.getAllServices();
                        this.openModal("Service's registration successful.");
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

    newCategory(): void {
        this.dialogRef = this.popup.showAsPopup(AddCategory, {
            disableClose: false, // Prevent user from closing the dialog
            //data: { loading: true, message: 'Loading...' },
        });

        // Subscribe to the afterClosed event
        this.dialogRef.closed.subscribe({
            next: (result) => {
                console.log(`[result]: `, result)
                if (result) {
                    console.log(`[ServiceRegistration::dialogRef] -> result: `, result)

                    this.modal = <Responses>result;
                    if (this.modal.type == 'SUCCESS') {
                        this.getAllCategories();
                        this.openModal("Service's registration successful.");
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

    getServiceDetails(id: UUID): void {
        this.dialogRef = this.popup.showAsPopup(ServiceDetails, {
            disableClose: false, // Prevent user from closing the dialog
            data: {currentId: id},
        });

        this.dialogRef.closed.subscribe({
            next: (result) => this.getAllServices(),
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

    get categories(): Array<Category> {
        return this._categories;
    }

    clearFilter(name: string) {
    }

    protected toggleView() {
        this.view = !this.view
    }
}
