import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatError, MatFormField, MatHint, MatInput, MatLabel} from "@angular/material/input";
import {DialogRef} from '@angular/cdk/dialog';
import {Responses} from '../../../shared/models/response/responses';
import {CategoryService} from '../../../services/category/category.service';
import {CategoryRequest} from '../../../shared/models/request/app.request';
import {CdkTextareaAutosize} from '@angular/cdk/text-field';

@Component({
    selector: 'app-add.category',
    imports: [
        FormsModule,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        CdkTextareaAutosize,
        MatError,
        MatHint
    ],
    templateUrl: './add.category.html',
    styleUrl: './add.category.scss',
})
export class AddCategory implements OnInit {
    form!: FormGroup;
    private cd = inject(ChangeDetectorRef);
    private fb = inject(FormBuilder);
    private categoryService = inject(CategoryService);
    private dialogRef = inject(DialogRef, {optional: true});

    ngOnInit(): void {
        this.form = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.form.valid) {
            console.log(this.form.value);
            this.categoryService.create(this.getCategory()).subscribe({
                next: result => this.closeModal({message: result.message, data: result.data, type: 'SUCCESS'}),
                error: error => this.closeModal({message: error.message, data: 'null', type: 'ERROR'}),
                complete: () => console.log('complete')
            });
        }
    }

    protected closeModal(result?: Responses) {
        this.dialogRef?.close(result);
    }

    getCategory(): CategoryRequest {
        return {
            name: this.form.value.name,
            description: this.form.value.description
        }
    }

}
