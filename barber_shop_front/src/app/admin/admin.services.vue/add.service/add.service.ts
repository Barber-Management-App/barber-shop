import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatLabel, MatOption, MatSelect} from '@angular/material/select';
import {MatFormField} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {DialogRef} from '@angular/cdk/dialog';
import {Responses} from '../../../shared/models/response/responses';
import {OfferRequest} from '../../../shared/models/request/app.request';
import {OfferService} from '../../../services/offer/offer.service';
import {Category} from '../../../shared/models/app/app.models';
import {CategoryService} from '../../../services/category/category.service';

@Component({
    selector: 'app-add.service',
    imports: [
        CdkTextareaAutosize,
        FormsModule,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        MatOption,
        MatSelect
    ],
    templateUrl: './add.service.html',
    styleUrl: './add.service.scss',
})
export class AddService implements OnInit {
    form!: FormGroup;
    private cd = inject(ChangeDetectorRef);
    private fb = inject(FormBuilder);
    private offerService = inject(OfferService);
    private catService = inject(CategoryService);
    private dialogRef = inject(DialogRef, {optional: true});
    private _categories: Array<Category> = [];

    ngOnInit(): void {
        this.getCategories();
        this.form = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            categoryName: ['', Validators.required],
            description: ['', Validators.required],
            duration: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.form.valid) {
            console.log(this.form.value);
            this.offerService.create(this.getCategory()).subscribe({
                next: result => this.closeModal({message: "OK", data: result, type: 'SUCCESS'}),
                error: error => this.closeModal({message: error.message, data: 'null', type: 'ERROR'}),
                complete: () => console.log('complete')
            });
        }
    }

    protected closeModal(result?: Responses) {
        this.dialogRef?.close(result);
    }

    getCategory(): OfferRequest {
        return {
            name: this.form.value.name,
            description: this.form.value.description,
            categoryName: this.form.value.categoryName,
            duration: +this.form.value.duration
        }
    }

    getCategories(): void {
        this.catService.getAll().subscribe({
            next: result => {
                this.categories = result;
                this.cd.detectChanges();
                console.log('this.categories: ', this.categories);
            },
            error: error => console.log('error: ', error),
            complete: () => console.log('complete')
        })
    }

    get categories(): Array<Category> {
        return this._categories;
    }

    set categories(value: Array<Category>) {
        this._categories = value;
    }
}
